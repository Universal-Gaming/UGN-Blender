#!/usr/bin/env bash
# SPDX-License-Identifier: GPL-3.0-or-later
set -euo pipefail
mkdir -p out
exec > >(tee out/android.log) 2>&1
: "${ANDROID_HOME:?Set ANDROID_HOME to the SDK root}"
tools="$ANDROID_HOME/build-tools/36.0.0"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
export BLENDER_TARGET_ANDROID=ON CMAKE_BUILD_PARALLEL_LEVEL="${JOBS:-4}"
python3 ugn/checkout.py android upstream
git rev-parse HEAD >out/UGN-REVISION.txt
git -C upstream rev-parse HEAD >>out/UGN-REVISION.txt
git -C upstream submodule status >>out/UGN-REVISION.txt
cmake -S upstream -B build -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DANDROID_ABI=arm64-v8a -DANDROID_NDK_ROOT="$ANDROID_HOME/ndk/28.2.13676358" \
  -DTEST_PYTHON_EXE="$(command -v python3)" \
  -DCMAKE_TOOLCHAIN_FILE="$PWD/upstream/build_files/cmake/platform/platform_android_toolchain.cmake"
cmake --build build --target install
cmake --build build --target gradle_assemble
apk=out/UGN-Blender-Preview-1-Android-arm64.apk
cp build/gradle/app/build/outputs/apk/release/app-release.apk "$apk"
"$tools/apksigner" verify --verbose --print-certs "$apk"
"$tools/aapt" dump badging "$apk" >out/badging.txt
grep -F "package: name='us.universalgaming.ugnblender'" out/badging.txt
grep -F "native-code: 'arm64-v8a'" out/badging.txt
unzip -tq "$apk"
unzip -p "$apk" lib/arm64-v8a/libblender.so >build/check.so
readelf -h build/check.so | grep -F AArch64
(cd out && sha256sum *.apk > SHA256SUMS)
if [[ -n "${ANDROID_SERIAL:-}" ]]; then
  adb install -r "$apk"
  id=us.universalgaming.ugnblender
  adb shell am start -W -n "$id/org.blender.blender.BlenderActivity"
  sleep 20
  adb shell pidof "$id"
  adb exec-out screencap -p >out/launch.png
  adb shell input keyevent KEYCODE_HOME
  adb shell am start -W -n "$id/org.blender.blender.BlenderActivity"
  sleep 5
  adb shell pidof "$id"
fi
