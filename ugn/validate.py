# SPDX-License-Identifier: GPL-3.0-or-later
from pathlib import Path
import ast
import struct
import xml.etree.ElementTree as ET
from prepare import ART

for file in [*Path('ugn').rglob('*.py'), Path('scripts/startup/bl_operators/wm.py'),
             Path('scripts/startup/bl_ui/space_topbar.py')]:
    ast.parse(file.read_text(encoding='utf8'), filename=str(file))
for file in [*ART.glob('*.svg'), *ART.glob('*.xml')]:
    ET.parse(file)
for file in ART.glob('*.png'):
    assert file.read_bytes().startswith(b'\x89PNG\r\n\x1a\n'), file
assert (ART/'splash.png').read_bytes() == Path('release/datafiles/splash.png').read_bytes()
ico = (ART/'app.ico').read_bytes()
assert struct.unpack('<HHH', ico[:6]) == (0,1,10)
assert {ico[i] or 256 for i in range(6,166,16)} >= {16,32,48,64,128,256}
theme = ET.parse('scripts/presets/interface_theme/UGN_Cosmic.xml')
assert theme.find('.//ThemeView3D').get('object_active') == '#52ecff'
assert len(theme.findall('.//ThemeWidgetColors')) >= 20
assert len(theme.findall('.//ThemeSpaceGeneric')) == 17
print('Python syntax, vector and raster resources, theme and icon checks passed')
