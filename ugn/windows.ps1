# SPDX-License-Identifier: GPL-3.0-or-later
# Requires PowerShell 7.4+
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
New-Item -ItemType Directory -Force out | Out-Null
Start-Transcript -Path out/windows.log
try {
    python -X utf8 ugn/checkout.py windows upstream
    cmake -S upstream -B build -G 'Visual Studio 17 2022' -A x64 -C upstream/build_files/cmake/config/blender_release.cmake "-DCMAKE_INSTALL_PREFIX=$PWD/install"
    cmake --build build --config Release --target INSTALL --parallel 4
    if ((Get-Item install/blender.exe).VersionInfo.ProductName -ne 'UGN Model Engine Preview 1') {
        throw 'Unexpected executable metadata'
    }
    Copy-Item THIRD-PARTY-NOTICES.md,upstream/COPYING,upstream/AUTHORS install
    python -X utf8 ugn/notices.py upstream install
    git rev-parse HEAD > install/UGN-REVISION.txt
    git -C upstream rev-parse HEAD >> install/UGN-REVISION.txt
    git -C upstream submodule status >> install/UGN-REVISION.txt
    Copy-Item install/UGN-REVISION.txt out
    ./install/blender.exe -b --factory-startup --python-exit-code 1 -P ugn/smoke.py -- out --ugn
    if ($env:UGN_INTERACTIVE_TEST -eq '1') {
        $ui = Start-Process ./install/blender.exe -ArgumentList '--factory-startup --python-exit-code 1 -P ugn/ui_smoke.py -- out' -PassThru
        if (-not $ui.WaitForExit(120000)) {
            $ui.Kill()
            throw 'Editor failed to close within two minutes'
        }
        if ($ui.ExitCode -ne 0 -or !(Test-Path out/interface.ok)) {
            throw 'Interactive viewport test failed'
        }
    }
    Copy-Item upstream/lib/windows_x64/deps.md out/windows-dependencies.txt
    Get-ChildItem install -Recurse -File | ForEach-Object {
        [IO.Path]::GetRelativePath((Resolve-Path install).Path, $_.FullName)
    } | Set-Content out/installed-files.txt
    iscc ugn/setup.iss
    New-Item -ItemType Directory install/portable | Out-Null
    7z a -tzip out/UGN-Model-Engine-Preview-1-Windows-x64-Portable.zip ./install/*
    Get-FileHash out/*.zip,out/*.exe -Algorithm SHA256 | ForEach-Object {
        "$($_.Hash)  $(Split-Path $_.Path -Leaf)"
    } | Set-Content out/SHA256SUMS
} finally {
    Stop-Transcript
}
