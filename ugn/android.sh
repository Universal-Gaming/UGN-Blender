#!/usr/bin/env bash
# SPDX-License-Identifier: GPL-3.0-or-later
set -euo pipefail
mkdir -p out
exec > >(tee out/android.log) 2>&1
: "${ANDROID_HOME:?Set ANDROID_HOME to the SDK root}"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
export BLENDER_TARGET_ANDROID=ON CMAKE_BUILD_PARALLEL_LEVEL="${JOBS:-4}"
python3 ugn/checkout.py android upstream
git rev-parse HEAD >out/UGN-REVISION.txt
git -C upstream rev-parse HEAD >>out/UGN-REVISION.txt
git -C upstream submodule status >>out/UGN-REVISION.txt
python3 ugn/notices.py upstream upstream/release/android/app/src/main/assets
bash ugn/android-runtime.sh build
sha256sum build/ugn-runtime/libc++_shared.so >>out/UGN-REVISION.txt
cmake -S upstream -B build -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DCMAKE_INSTALL_PREFIX="$PWD/build/bin" -DANDROID_ABI=arm64-v8a -DANDROID_NDK_ROOT="$ANDROID_HOME/ndk/28.2.13676358" \
  -DTEST_PYTHON_EXE="$(command -v python3)" \
  -DCMAKE_TOOLCHAIN_FILE="$PWD/upstream/build_files/cmake/platform/platform_android_toolchain.cmake"
cmake --build build --target install
cmake --build build --target gradle_assemble
bash ugn/check-apk.sh build out
