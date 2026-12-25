# SPDX-License-Identifier: GPL-3.0-or-later
"""Check generated C++ against the selected revision's actual DNA definitions."""
from pathlib import Path
import subprocess
import sys
import tempfile

root = Path(sys.argv[1] if len(sys.argv) > 1 else '.').resolve()
source = (root / 'source/blender/blenkernel/intern/blendfile.cc').read_text()
start = source.index('    const auto ugn_color')
end = source.index('    BLI_addtail(&userdef->themes', start)
with tempfile.TemporaryDirectory() as tmp:
    exe = Path(tmp) / 'check'
    cpp = '''#include <cstdint>
#include "DNA_theme_types.h"
using namespace blender;
using uchar = unsigned char;
int main() {
    bTheme theme{};
    bTheme *btheme = &theme;
''' + source[start:end] + '''
    return !(theme.space_view3d.active[1] == 236 &&
             theme.space_view3d.select[0] == 178 &&
             theme.tui.wcol_regular.inner_sel[2] == 182);
}
'''
    subprocess.run(['c++', '-std=c++20', '-x', 'c++', '-I', root / 'source/blender/makesdna',
                    '-o', exe, '-'], input=cpp, text=True, check=True)
    subprocess.run([exe], check=True)
