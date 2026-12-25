# SPDX-License-Identifier: GPL-3.0-or-later
"""Run in an interactive Windows session with a graphics driver."""
import bpy
from pathlib import Path
import sys

out = Path(sys.argv[sys.argv.index('--') + 1]).resolve()
out.mkdir(exist_ok=True)


def capture_and_close():
    assert bpy.context.window_manager.windows
    window = bpy.context.window_manager.windows[0]
    assert any(area.type == 'VIEW_3D' for area in window.screen.areas)
    with bpy.context.temp_override(window=window):
        assert bpy.ops.screen.screenshot(filepath=str(out/'splash.png')) == {'FINISHED'}
        (out/'interface.ok').write_text(bpy.app.version_string)
        bpy.ops.wm.quit_blender()


def show():
    window = bpy.context.window_manager.windows[0]
    with bpy.context.temp_override(window=window):
        bpy.ops.wm.splash('INVOKE_DEFAULT')
    bpy.app.timers.register(capture_and_close, first_interval=2)


bpy.app.timers.register(show, first_interval=2)
