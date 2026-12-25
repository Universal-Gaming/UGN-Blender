# Android ARM64

Use Linux x86-64 with Git LFS, GCC/G++, Python 3, JDK 21, CMake 3.31.6, Ninja 1.13.2, unzip and binutils. Install SDK platform 36, build-tools 36.0.0, platform-tools and NDK r28c (28.2.13676358). Set ANDROID_HOME to that SDK. Have only this NDK installed there or ensure the nested CMake probes select the same version. The wrapper selects Gradle 9.4.1 and AGP 9.2.0. The pinned ARM64 libraries supply Python 3.13.13. The source selects API 29 minimum, target 36, arm64-v8a and Vulkan.

From a fresh development checkout with no upstream, build or out directories run

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
JOBS=4 bash ugn/android.sh
```

The script fetches both host and target libraries, sets BLENDER_TARGET_ANDROID, passes the upstream NDK wrapper, builds install and then gradle_assemble. Run the following to resume a configured tree with the same environment.

```bash
export BLENDER_TARGET_ANDROID=ON CMAKE_BUILD_PARALLEL_LEVEL=4
cmake --build build --target install
cmake --build build --target gradle_assemble
```

The Gradle project alone cannot build the editor. The stage target populates it with libblender.so and assets. Upstream release signing uses the build user's debug keystore for testing. Keep it outside the repository and caches. Use the same protected key to test upgrades. Never distribute this as a production signature. The script validates the signature, application ID and ARM64 ELF and optionally installs to the explicitly selected ANDROID_SERIAL.

For CI provision an isolated ephemeral Linux X64 runner with label ugn-android, 16 CPU threads, 64 GiB RAM and 120 GiB free SSD as a planning budget. Set UGN_ANDROID_ENABLED=true to enable native development pushes and dispatch. Local work used four CPUs and 16 GiB RAM. A hosted six-hour window is unlikely to cover a cold build at the rate observed here.

After a successful incremental gradle_assemble run, use bash ugn/check-apk.sh build out to revalidate and copy the signed result. Preserve the source revision manifest with that output.

Pass an explicit install prefix even on retry. An earlier failed configure cached /usr/local. Confirm the generated platform_android_stage.cmake command references the build/bin/5.3 runtime and SDK/ndk/28.2.13676358. Staging calculates sdk.dir from two parent directories of the NDK path. A standalone NDK outside the SDK can configure but generate an invalid local.properties.

The ARM64 dependency bundle includes SPIR-V headers only. The preparation script appends the architecture-independent Vulkan 1.4.341 headers from the pinned Linux x64 dependency checkout to the Android include search path. NDK r28c supplies older header revision 275. Keep the NDK sysroot and Android loader for linking. No Linux libraries are linked into the app by this change.

The ARM64 bundle's SDL and Python ELF notes identify Android NDK r30-beta1 (14904198). Prebuilt shaderc references a libc++ symbol absent from r28c. Keep r28c as compiler and sysroot for this revision. Before configuring, run `bash ugn/android-runtime.sh build` from the repository root (already included in ugn/android.sh). This uses curl, unzip and sha256sum to verify Google's r30-beta1 archive and extract only the ARM64 shared runtime. Alternatively set UGN_RUNTIME_ARCHIVE to that local ZIP. The linker and Gradle staging use the same file. Preserve the runtime's applicable LLVM notices and corresponding source in any distribution. Verify compatibility on device.
