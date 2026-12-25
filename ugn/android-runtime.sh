#!/usr/bin/env bash
# SPDX-License-Identifier: GPL-3.0-or-later
# Keep r28c as the compiler. Extract only the shared runtime used by SDL and Python.
set -euo pipefail
dest="${1:?Pass the CMake build directory}/ugn-runtime"
mkdir -p "$dest"
archive="${UGN_RUNTIME_ARCHIVE:-$dest/android-ndk-r30-beta1-linux.zip}"
if [[ ! -f "$archive" ]]; then
  curl --fail --location --retry 3 https://dl.google.com/android/repository/android-ndk-r30-beta1-linux.zip -o "$archive.part"
  mv "$archive.part" "$archive"
fi
echo "d90fefe472186aa999942a76cb595537548aafdb449494ecd2cf455c9b3f95a5  $archive" | sha256sum -c -
runtime="$dest/libc++_shared.so"
unzip -p "$archive" 'android-ndk-r30-beta1/toolchains/llvm/prebuilt/linux-x86_64/sysroot/usr/lib/aarch64-linux-android/libc++_shared.so' > "$runtime.part"
echo "62c39a431086f75659f304937f9eb17ae2c23f7696113a8ac4022a83ece21d79  $runtime.part" | sha256sum -c -
mv "$runtime.part" "$runtime"
