#!/usr/bin/env bash
# SPDX-License-Identifier: GPL-3.0-or-later
set -euo pipefail
build=$1
out=$2
mkdir -p "$out"
tools="${ANDROID_HOME:?Set the Android SDK root}/build-tools/36.0.0"
apk="$build/gradle/app/build/outputs/apk/release/app-release.apk"
"$tools/apksigner" verify --verbose --print-certs "$apk"
"$tools/aapt2" dump badging "$apk" >"$out"/badging.txt
grep -F "package: name='us.universalgaming.ugnblender'" "$out"/badging.txt
grep -F "native-code: 'arm64-v8a'" "$out"/badging.txt
unzip -tq "$apk"
grep -F "application-label:'UGN Model Engine'" "$out/badging.txt"
unzip -p "$apk" assets/UGN-Licensing/third-party/license.md > "$build/dependency-license.md"
test -s "$build/dependency-license.md"
for notice in UGN-LICENSING.md THIRD-PARTY-NOTICES.md AUTHORS COPYING GPL-license.txt GPL3-license.txt; do
    unzip -p "$apk" "assets/UGN-Licensing/$notice" > "$build/$notice"
    test -s "$build/$notice"
done
unzip -p "$apk" lib/arm64-v8a/libblender.so >"$build"/check.so
readelf -h "$build"/check.so | grep -F AArch64
readelf -d "$build/check.so" | grep -F 'Shared library: [libc++_shared.so]'
unzip -p "$apk" lib/arm64-v8a/libc++_shared.so >"$build/check-runtime.so"
readelf -h "$build/check-runtime.so" | grep -F AArch64
readelf --dyn-syms --wide "$build/check-runtime.so" |
  awk '$7 != "UND" && $8 == "_ZNSt6__ndk113__hash_memoryEPKvm" {found=1} END {exit !found}'
verified="$out/UGN-Model-Engine-Preview-1-Android-arm64.apk"
cp "$apk" "$verified"
apk="$verified"
(cd "$out" && sha256sum UGN-Model-Engine-Preview-1-Android-arm64.apk > SHA256SUMS)
if [[ -n "${ANDROID_SERIAL:-}" ]]; then
  adb install -r "$apk"
  id=us.universalgaming.ugnblender
  adb shell am start -W -n "$id/org.blender.blender.BlenderActivity"
  sleep 20
  adb shell pidof "$id"
  adb exec-out screencap -p >"$out"/launch.png
  adb shell input keyevent KEYCODE_HOME
  adb shell am start -W -n "$id/org.blender.blender.BlenderActivity"
  sleep 5
  adb shell pidof "$id"
fi
