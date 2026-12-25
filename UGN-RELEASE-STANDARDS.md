# UGN Blender — Preview 1 release gates

Development only; no release approval implied.

- Preserve upstream GPL notices and corresponding source; resolve trademark clearance before public distribution.
- Original UGN Studios icon, splash, purple/cyan theme and About credits; retain upstream attribution.
- Pin upstream revisions and dependencies; keep desktop and Android patches reviewable.
- Windows x64: native executable and installer; verify launch, mesh editing, save/reopen, render and export.
- Android ARM64: establish supported upstream Android baseline first; native APK, touch controls, foldable layout, save/reopen, GPU capability checks. Document unsupported features.
- CI must compile real native applications, upload artifacts and SHA-256 checksums; no placeholder binaries.
- Record build logs, smoke-test results and known issues. Hardware tests on Windows and Android remain required before stable release.
- Preview artifacts may be offered for user testing only after successful build and packaging; never claim UGN Studios approval without user acceptance.
