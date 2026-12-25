# SPDX-License-Identifier: GPL-3.0-or-later
"""Fetch exact release inputs. Use a fresh work directory for each run."""
import os
import subprocess
import sys
from pathlib import Path
from prepare import PINS, prepare

platform, directory = sys.argv[1:]
root = Path(directory).resolve()
root.mkdir()


def git(*args, cwd=root):
    subprocess.run(['git', *args], cwd=cwd, check=True,
                   env=dict(os.environ, GIT_LFS_SKIP_SMUDGE='1'))


git('init')
git('remote', 'add', 'origin', 'https://projects.blender.org/blender/blender.git')
git('lfs', 'install', '--local')
git('fetch', '--depth=1', 'origin', PINS[platform])
git('checkout', '--detach', 'FETCH_HEAD')
git('lfs', 'pull', '-I', 'release/**,scripts/**,assets/**,source/**,intern/**,extern/**,locale/**')
for name in (['windows_x64'] if platform == 'windows' else ['linux_x64', 'android_arm64']):
    lib = 'lib/' + name
    git('submodule', 'update', '--init', '--checkout', '--depth', '1', lib)
    git('lfs', 'install', '--local', cwd=root/lib)
    git('lfs', 'pull', cwd=root/lib)
    git('rev-parse', 'HEAD', cwd=root/lib)
if (root/'release/datafiles/startup.blend').stat().st_size < 1024:
    raise RuntimeError('Missing startup.blend LFS object')
prepare(platform, root)
