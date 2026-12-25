# SPDX-License-Identifier: GPL-3.0-or-later
import sys
from pathlib import Path
import bpy

out = Path(sys.argv[sys.argv.index('--') + 1]).resolve()
out.mkdir(exist_ok=True)
if '--ugn' in sys.argv:
    active = bpy.context.preferences.themes[0].view_3d.object_active
    assert tuple(round(x*255) for x in active[:3]) == (82,236,255), active
    assert bpy.context.preferences.view.show_splash
    assert bpy.context.window.screen.areas
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.mesh.primitive_cube_add()
cube = bpy.context.object
cube.data.vertices[0].co.z = -1.75
mat = bpy.data.materials.new('Cosmic')
mat.diffuse_color = (0.24, 0.09, 0.88, 1)
cube.data.materials.append(mat)
project = str(out/'roundtrip.blend')
bpy.ops.wm.save_as_mainfile(filepath=project)
bpy.ops.wm.open_mainfile(filepath=project)
cube = bpy.data.objects['Cube']
assert cube.data.vertices[0].co.z == -1.75 and cube.active_material.name == 'Cosmic'
bpy.ops.wm.obj_export(filepath=str(out/'cube.obj'))
assert (out/'cube.obj').stat().st_size > 100
bpy.ops.object.camera_add(location=(0,0,8))
scene = bpy.context.scene
scene.camera = bpy.context.object
bpy.ops.object.light_add(type='POINT', location=(2,2,5))
bpy.context.object.data.energy = 500
scene.render.engine = 'CYCLES'
scene.cycles.samples = 1
scene.cycles.use_denoising = False
scene.cycles.device = 'CPU'
scene.render.resolution_x = scene.render.resolution_y = 64
scene.render.resolution_percentage = 100
scene.render.filepath = str(out/'render.png')
bpy.ops.render.render(write_still=True)
assert (out/'render.png').stat().st_size > 100
print('Mesh, material, project, OBJ and Cycles checks passed')
