# Preview 1 engineering status

**UGN Model Engine Preview 1 is in private testing.**

Both targets use UGN revision 461c99e2b1f4ac1a1eb69c8b68147a3ed80f74bf. [Windows build and package results](https://github.com/Universal-Gaming/UGN-Blender/actions/runs/51790585784) passed native compilation, background mesh, material, project, OBJ export and Cycles tests. The retrieved installer matches the CI checksum and revision. Interactive Windows installation and GPU testing remain open.

Windows installer SHA-256 is `cb29df81caee6dce79010aec293ff19593c5fcd221ce9524ad30a9d049f5c3b0`.
The locally rebuilt Android package has the UGN Model Engine label, retains the prior test certificate and passed v2 signature, ZIP, ABI, license asset and ELF checks. The 43 staged ARM64 libraries passed dependency and 16 KiB load alignment checks. A phone test of this new build is still needed.

Android APK SHA-256 is `06880bfaae7080e0c9df52bb8d3eefd027bbe58096cf09eb95cf52f8c9568b2f`.

## Earlier testing

The earlier UGN Blender artifacts below are private. The owner opened Android Quick Setup. Windows installer testing, cross-device project transfer, dependency source review and public release approval remain open. The original GitHub URL and Android application ID are retained for compatibility.

| Target | Evidence | Open gates |
| --- | --- | --- |
| Windows x64 | Prepared upstream 5.3.1 locally. [Hosted inventory](https://github.com/Universal-Gaming/UGN-Blender/actions/runs/51718591449) found VS 2022 and available disk. [First native job](https://github.com/Universal-Gaming/UGN-Blender/actions/runs/51718728153) for 16a53bed stopped at menu patch parsing after dependency checkout. Replaced the patch with edits tested on LF and CRLF on both pinned trees. [Retry for ee5a7696](https://github.com/Universal-Gaming/UGN-Blender/actions/runs/51719900567) built blender.exe, passed the background smoke script and packaged the installer and portable ZIP. [Private rebuild](https://github.com/Universal-Gaming/UGN-Blender/actions/runs/51773389001) at 57e8d4f9 passed background tests and produced a checksum-verified installer. | GPU review, interactive and installation checks on Windows 10/11 |
| Android ARM64 | Revision 6a9fec11 linked and installed the editor and assembled a test-signed APK. Static package checks passed. The owner screenshot shows Quick Setup over the viewport on an Android phone. | Vulkan diagnostics, gestures, lifecycle, save/reopen and device compatibility |
| Shared | [Source checks](https://github.com/Universal-Gaming/UGN-Blender/actions/runs/51718728141) passed. C++ factory color test passed against all three headers. | Visual review and real cross-platform project transfer |

The Linux 4.3.2 Blender installation passed the separate smoke script after disabling test denoising because the installed build lacks OpenImageDenoise. It saved and reopened the edited cube, exported OBJ and rendered a 64 × 64 Cycles CPU image. This exercises the harness only.

Android setup required an SDK-visible NDK directory for nested CMake probes, Linux host libraries and TEST_PYTHON_EXE. The Gradle help task succeeded through the configured proxy. The installed runtime lacked the javac executable. A standalone JDK then failed to resolve AAPT2 with its default trust store. Using the full Corretto 21 JDK with the managed Java trust store resolved it. All seven tasks for :app:compileReleaseJavaWithJavac succeeded.

See [known issues](KNOWN-ISSUES.md), [build inputs](UPSTREAM.md) and [test gates](TESTING.md). Read the actual native job results and compiler logs before treating a revision as usable.

NDK r28c Clang rejected the dependent allocate_array call in kdtree.cc at line 134 on the Android pin. The Android preparation step now backports the upstream 5087d6fa template qualification. The isolated Ninja target compiled successfully and produced an AArch64 object. Full installation and APK checks remain open.

The Windows log records Blender 5.3.1 at 6dba84d904e6, a successful edited mesh/material BLEND round trip, OBJ export and CPU Cycles test, Inno Setup compilation and a 330,074,677-byte portable archive. The public runner lacked the CUDA and HIP compilers, ocloc, OptiX and DLSS. No GPU kernel or graphics-driver validation is implied. The artifact list for run 51719900567 contains only windows-diagnostics. Do not use its ZIP digest as an application checksum. Use a private Windows build workspace for owner testing before public clearance.

The Android retry reached GHOST_ContextVK.cc but NDK r28c headers lacked dynamic rendering local read and KHR line rasterization declarations. The preparation step now adds pinned Vulkan 1.4.341 headers. The isolated Vulkan context, Volk and allocator build succeeded. Device support remains unverified.

The Vulkan retry passed GHOST and stopped in paint_image_3d.cc. NDK r28c libc++ lacks std::atomic_ref. The Android preparation step now uses Blender's existing sequentially consistent uint32 load/store helpers for the undo tile mask. The isolated translation unit compiled as AArch64. Test multithreaded texture painting across tile boundaries and undo/redo on device before acceptance.

Android completed the native Release link and install after selecting the ARM64 libc++ shared runtime matching the pinned prebuilt dependencies. The original r28c runtime lacked std::__ndk1::__hash_memory. The installed libblender.so is AArch64 for Android API 29. Gradle assembleRelease succeeded. SDK 36 apksigner verified the debug certificate and v2 signature. AAPT2 confirmed us.universalgaming.ugnblender, API 29 minimum, API 36 target and arm64-v8a. ZIP integrity and 16 KiB alignment checks passed. All 43 packaged native libraries and the UGN theme matched staging. The staged libraries had no missing direct dependencies against the bundled files and Android 29 system library list, no undersized LOAD segment alignment and no unmatched strong __ndk1 imports. Runtime compatibility remains untested. ADB listed no connected device.

Internal test APK SHA-256 is `81a9213eb39f4d61fb6b2ea4ec811ce502293563fd7e18d52d931e9fba68343b`. This identifies this build only. Its source revision is 6a9fec1125b8897cbda1bf4e90c33ca4a5d909c5. The subsequent validation script change uses AAPT2 after legacy aapt failed to locate its host libc++. The APK was unchanged.
