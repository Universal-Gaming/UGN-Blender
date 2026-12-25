# Windows x64

Use a clean development checkout in a short path, PowerShell 7.4+, Git with LFS, Python 3.12, CMake 3.31.6, VS 2022 17.14 with Desktop development with C++, MSVC v143 and Windows SDK. Put Inno Setup 6 ISCC and 7-Zip on PATH. Use the release preset's GPU SDKs for accelerated Cycles kernels. See build_files/cmake/config/blender_release.cmake and lib/windows_x64/deps.md at the pinned revisions. Audit CUDA, OptiX, HIP, HIP RT, oneAPI and DLSS detection before accepting any build. The exact working GPU toolkit combination is unverified.

Run from the repository root in a fresh checkout without upstream, build, install or out directories.

```powershell
pwsh -NoProfile -File ugn/windows.ps1
```

The script runs the following native steps after preparing sources.

```powershell
cmake -S upstream -B build -G "Visual Studio 17 2022" -A x64 -C upstream/build_files/cmake/config/blender_release.cmake "-DCMAKE_INSTALL_PREFIX=$PWD/install"
cmake --build build --config Release --target INSTALL --parallel 4
```

It checks metadata, runs the factory smoke script, compiles a per-user installer and creates a ZIP with a portable settings directory. Inspect out/windows.log and SHA256SUMS. The installer has optional desktop and Open With entries and leaves the default .blend handler alone. Test uninstall and reinstall under a disposable Windows profile.

[Hosted inventory](https://github.com/Universal-Gaming/UGN-Blender/actions/runs/51718591449) located VS 17.14.37930.15, CMake 3.31.6, Git 2.56.1.2, Python, ISCC and about 220 GiB free on D. nvcc, hipcc and icx were absent from PATH. Dispatch Preview windows from development/ugn-rebrand or include [build windows] in a development push for a hosted attempt. To switch to dedicated builds on each push set UGN_WINDOWS_ENABLED=true with an isolated ephemeral x64 runner labeled ugn-windows. Provision 16 CPU threads, 64 GiB RAM and 150 GiB free SSD as a build budget, separate from user hardware requirements.
