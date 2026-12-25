# UGN Model Engine — Preview 1 release gates

Development only; no release approval implied.

- Preserve upstream GPL notices and corresponding source; resolve trademark clearance before public distribution.
- Original UGN Studios icon, splash, purple/cyan theme and About credits; retain upstream attribution.
- Pin upstream revisions and dependencies; keep desktop and Android patches reviewable.
- Windows x64: native executable and installer; verify launch, mesh editing, save/reopen, render and export.
- Android ARM64: establish supported upstream Android baseline first; native APK, touch controls, foldable layout, save/reopen, GPU capability checks. Document unsupported features.
- CI must compile real native applications, upload artifacts and SHA-256 checksums; no placeholder binaries.
- Record build logs, smoke-test results and known issues. Hardware tests on Windows and Android remain required before stable release.
- Preview artifacts may be offered for user testing only after successful build and packaging; never claim UGN Studios approval without user acceptance.

## Preview controls

The development branch is public. Leave UGN_DISTRIBUTION_CLEARED unset until the owner has cleared branding, the corresponding source package and public artifact access. Until then the hosted jobs retain diagnostics only. For private testing use a controlled local machine and retain its out directory. Keep signing keys off runners shared with untrusted code.

The candidate verification workflow compares both successful native run IDs to the selected revision, validates SHA-256 files and requires the three target names. It has read-only permissions. Public prerelease creation is a separate decision after all gates, including physical-device acceptance. Do not treat a skipped job or a successful inventory job as compilation.

[GitHub's standard runner specifications](https://docs.github.com/en/actions/reference/runners/github-hosted-runners) list four CPUs, 16 GB RAM and 14 GB storage for public x64 jobs. Actual disk varies. [Actions limits](https://docs.github.com/en/actions/reference/limits) include six hours per hosted job and plan-dependent artifact storage (500 MB on Free). Check available storage before enabling uploads. Preserve source manifests and test evidence independently of five-day CI retention.

An explicitly requested owner installer transfer uses both `[build windows]` and `[owner installer]` on a development push. Only the encrypted installer may accompany diagnostics before public clearance. Use a fresh owner transfer certificate, keep its private key entirely outside Git and CI, and verify the decrypted installer against that run's SHA256SUMS before enabling private download. The encrypted transfer expires after one day. Never put the decrypted build on Pages.
