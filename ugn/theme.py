# SPDX-License-Identifier: GPL-3.0-or-later
"""Generate matching factory colors and a selectable, partial RNA preset."""
import xml.etree.ElementTree as ET


def apply(root):
    preset = root / 'scripts/presets/interface_theme'
    schema = ET.parse(preset / 'Blender_Light.xml').find('Theme')
    doc = ET.Element('bpy')
    theme = ET.SubElement(doc, 'Theme')
    lines = []

    def color(node, attr, field, rgb):
        node.set(attr, '#' + rgb)
        values = ', '.join(str(x) for x in bytes.fromhex(rgb))
        lines.append(f'    ugn_color(btheme->{field}, {values});')

    ui = ET.SubElement(ET.SubElement(theme, 'user_interface'), 'ThemeUserInterface')
    for attr, value in dict(panel_header='202945ff', panel_back='192039ff',
                            panel_active='633dbaff').items():
        color(ui, attr, 'tui.' + attr, value)
    for widget in schema.find('user_interface')[0]:
        key = widget.tag
        if not key.startswith('wcol_') or key == 'wcol_state':
            continue
        node = ET.SubElement(ET.SubElement(ui, key), 'ThemeWidgetColors')
        fill = '2d3858ff'
        if key in ('wcol_text', 'wcol_menu_back', 'wcol_tooltip', 'wcol_scroll', 'wcol_box'):
            fill = '10162cff'
        if key not in ('wcol_menu_item', 'wcol_list_item', 'wcol_pulldown', 'wcol_toolbar_item'):
            color(node, 'inner', f'tui.{key}.inner', fill)
        color(node, 'inner_sel', f'tui.{key}.inner_sel', '623db6ff')
        if key in ('wcol_scroll', 'wcol_progress'):
            color(node, 'item', f'tui.{key}.item', '8292bcff' if key == 'wcol_scroll' else '6750cfff')

    for name, suffix in zip(
            'properties view_3d file_browser graph_editor info dopesheet_editor nla_editor sequence_editor image_editor text_editor outliner node_editor preferences console clip_editor topbar statusbar spreadsheet'.split(),
            'properties view3d file graph info action nla sequencer image text outliner node preferences console clip topbar statusbar spreadsheet'.split()):
        original = schema.find(name)[0]
        editor = ET.SubElement(ET.SubElement(theme, name), original.tag)
        space = ET.SubElement(ET.SubElement(editor, 'space'), original.find('space')[0].tag)
        prefix = f'space_{suffix}.'
        color(space, 'header', prefix + 'header', '19223df5')
        if name == 'view_3d':
            gradients = ET.SubElement(ET.SubElement(space, 'gradients'), 'ThemeGradientColors')
            color(gradients, 'high_gradient', prefix + 'back', '242c44')
            color(gradients, 'gradient', prefix + 'back_grad', '242c44')
            color(editor, 'object_selected', prefix + 'select', 'b28aff')
            color(editor, 'object_active', prefix + 'active', '52ecff')
        else:
            color(space, 'back', prefix + 'back', '10162b' if name != 'node_editor' else '151b32')
    ET.indent(doc)
    ET.ElementTree(doc).write(preset / 'UGN_Cosmic.xml')
    path = root / 'source/blender/blenkernel/intern/blendfile.cc'
    src = path.read_text()
    anchor = '    memcpy(btheme, &U_theme_default, sizeof(*btheme));'
    assert src.count(anchor) == 1
    path.write_text(src.replace(anchor, anchor + '''
    /* UGN factory colors. Presets still reset against upstream Blender Dark. */
    const auto ugn_color = [](uchar *dst, uchar r, uchar g, uchar b, int a = -1) {
      dst[0] = r;
      dst[1] = g;
      dst[2] = b;
      if (a >= 0) {
        dst[3] = uchar(a);
      }
    };
''' + '\n'.join(lines)))
