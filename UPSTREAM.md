# Preview 1 upstream audit

The five development commits from 15b4824c through d12b29d1 added window titles, release gates, the menu, About credits and links. Their base matches upstream main at 5087d6fa7c838975ab2b2cad161d607fe94ca187 (5.4 alpha). The original revision is preserved as upstream-blender-5087d6fa. Main now also serves the website. That checkout lacks the Android toolchain and Gradle project. The earlier About change removed artwork and the quick setup menu still assumed Blender Dark.

| Input | Pinned revision |
| --- | --- |
| Windows, upstream v5.3.1 release | 6dba84d904e6d8ed72ba6c96396bd0417bf821b5 |
| lib/windows_x64 | 4d0478217fd7f53e785cdbac95de8f726f35cd55 |
| Android development, 5.3 alpha | 2ca6aa7b2800179e5e80ceff261168b274265e7a |
| lib/android_arm64 | a4f5559683c16104daa796943aad34fddf156385 |
| lib/linux_x64 for host tools | ecbd06cf6d2a4aa6b00a61ffb479fc81b17aba08 |

5.3.1 was the latest release tag observed on [upstream](https://projects.blender.org/blender/blender). Confirm tags again when updating. Windows uses the upstream full Release preset and desktop OpenGL/Vulkan support. Android uses SDL and Vulkan. Its experimental ABI and native dependency set differ from desktop. Even the older window-title diff failed to apply directly across revisions.

The build scripts fetch a detached checkout by SHA and fetch Git LFS objects from upstream. They use gitlinks, never a moving library branch. The resulting source is the pinned checkout plus the UGN revision's ugn/prepare.py transformations, menu edits, artwork, credits, theme and Android navigation code. Other mainline changes in this repository do not automatically enter Preview builds. Add future shared edits to that preparation step and test both fresh trees. Record both SHAs when filing bugs.

See the [Windows handbook](https://developer.blender.org/docs/handbook/building_blender/windows/). A standalone official Android handbook page could not be verified. The authoritative instructions used here are in the [Android branch](https://projects.blender.org/blender/blender/src/commit/2ca6aa7b2800179e5e80ceff261168b274265e7a), especially GNUmakefile, build_files/cmake/host_tools.cmake, platform_android_{toolchain,gradle,stage}.cmake under build_files/cmake/platform, release/android and source/creator/creator_android.cc.

### Recover library sources for Preview 1

Extract the matching platform source archive. Its dependency-sources.json records Git LFS revisions and file hashes. From this development checkout with Python 3.11+, Git and Git LFS installed, run

```sh
git clone --no-checkout https://projects.blender.org/blender/lib-source.git lib-source
python3 ugn/fetch-sources.py lib-source /path/to/dependency-sources.json --save packages
```

Keep the full history. Some Android dependencies require earlier commits. Retain the verified archives for distribution alongside the prepared source and licenses. The manifest alone does not supply those files. When creating a kit with ugn/source-kit.py, pass --revision with the UGN commit from the build and use the exact prepared tree and dependency inventory from that build.
