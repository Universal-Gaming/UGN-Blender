# SPDX-License-Identifier: GPL-3.0-or-later
"""Stage the UGN licensing notice alongside the actual upstream license texts."""
from pathlib import Path
import shutil
import sys

project = Path(__file__).resolve().parent.parent


def stage(upstream, destination):
    folder = destination / 'UGN-Licensing'
    folder.mkdir(parents=True, exist_ok=True)
    # Android stages the versioned data folder separately from the install license tree.
    shutil.copytree(upstream / 'release/license', folder / 'third-party', dirs_exist_ok=True)
    for source in (project / 'UGN-LICENSING.md', project / 'THIRD-PARTY-NOTICES.md',
                   upstream / 'AUTHORS', upstream / 'COPYING',
                   upstream / 'doc/license/GPL-license.txt',
                   upstream / 'doc/license/GPL3-license.txt'):
        shutil.copyfile(source, folder / source.name)


if __name__ == '__main__':
    stage(Path(sys.argv[1]), Path(sys.argv[2]))
