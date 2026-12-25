const box=(x,y,w,h,t,c='#161a45')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="#4b4f9e"/><text x="${x+8}" y="${y+18}" fill="#eceaff" font-size="12">${t}</text>`;
const wire=d=>`<path d="${d}" fill="none" stroke="#35e0ff" stroke-width="2"/>`;
const art={
view:box(4,4,450,230,'3D Viewport','#0d1030')+box(458,4,178,90,'Outliner')+box(458,98,178,136,'Properties')+box(4,238,632,58,'Timeline')+wire('M230 70l70 35-70 35-70-35zM160 105v60l70 35v-60M300 105v60l-70 35'),
nodes:box(4,4,632,292,'Node editor','#0d1030')+box(40,90,150,90,'Texture')+box(245,70,150,130,'Principled BSDF','#2a1a5e')+box(450,100,150,70,'Material Output')+wire('M190 135C215 135 220 120 245 120M395 120C420 120 425 135 450 135'),
time:box(4,4,632,292,'Dope Sheet','#0d1030')+[70,130,190].map(y=>wire(`M20 ${y}H620`)+[90,230,380,540].map(x=>`<path d="M${x} ${y-8}l8 8-8 8-8-8z" fill="#9b5cff"/>`).join('')).join(''),
uv:box(4,4,312,292,'UV Editor','#0d1030')+box(324,4,312,292,'3D Viewport','#0d1030')+wire('M60 100h200v70H60zM110 50v170h50V50zM420 110h110v110H420zM420 110l40-40h110l-40 40M570 70v110l-40 40')};
const fig=(k,c)=>`<figure><svg viewBox="0 0 640 300" role="img" aria-label="${c}">${art[k]}</svg><figcaption>${c} · UGN diagram.</figcaption></figure>`;
const F=[['Modeling','Mesh editing, modifiers and subdivision surfaces.'],['Sculpting','Brush-based organic detail.'],['Animation and rigging','Keyframes, armatures and inverse kinematics.'],['Rendering','EEVEE real-time and Cycles path tracing.'],['Materials and texturing','Node materials, UVs and painting.'],['Geometry Nodes','Procedural, reusable assets.'],['Visual effects','Simulation, particles and compositing.'],['Game development','Assets for Unreal, Godot, Unity and Minecraft. UGN tools are planned.']];

// Each lesson includes a manual reference, an exercise, a visible result and a recovery tip.
const lessons = [];
let chapter;
function lesson(id, title, source, intro, steps, check, fix, figure = '') {
  lessons.push({id, title, chapter, source, intro, steps, check, fix, figure});
}

chapter = 'Start here';
lesson('', 'Your first five minutes', 'interface/window_system/areas',
  'See that cube? Keep it. We’re going to turn it into a little desk tray, give it a finish and take a picture of it. First, let’s make sure you can get back to where you started.', [
  'In Quick Setup, pick UGN Cosmic if you want the navy interface shown in the splash. Choose the Blender keymap and left-click selection for these lessons. Hit Continue, then choose General if a project picker appears.',
  'Find the big grid in the middle. That’s the 3D Viewport. Click the cube. Its outline tells you which object will get your next edit.',
  'Put the pointer over the grid. Press [G], then [X], type [2] and hit [Enter]. You just moved the cube two units along the red axis. Tap [Ctrl+Z] to put it back.',
  'Use File → Save As. Pick a folder you can find again, name your project tray-01.blend and confirm. Now you have a clean starting point.'
], 'You can select the cube, move it, undo the move and find the saved file.', 'No cube? Use File → New → General after saving any open work. On a phone, start with the Android lesson. The website demo can’t save projects.', 'view');

lesson('interface', 'Find your way around', 'interface/window_system/areas',
  'Think of each rectangle as a different view of the same project. Changing what a rectangle shows won’t delete your model.', [
  'Click Cube in the Outliner, the list at the upper right in Layout. Double-click its name and call it Tray. The little triangle beside it reveals its mesh data.',
  'Look below the Outliner. That’s Properties. Hover over the vertical tabs to see their names. The wrench holds modifiers, the red sphere holds materials and the camera icon opens render settings.',
  'In the viewport, [T] toggles the tool shelf on the left. [N] opens the sidebar on the right. Choose Item to see the selected object’s exact position, angles and size.',
  'Try the Shading workspace at the top, then go back to Layout. To swap just one area, use its editor-type icon at the left end of its header. Pick 3D Viewport to restore it.',
  'Hover over a crowded editor and press [Ctrl+Space] to maximize it. Press it again to bring everything back. Right-click an area border for split and join options.'
], 'You can find Tray in the list and its dimensions in the viewport sidebar.', 'A shortcut did something weird? Blender listens to the editor under your pointer. Hover over the grid and try again. [F3] searches commands available in that editor and mode.');

lesson('android', 'Android and foldable controls', 'editors/3dview/navigate/navigation',
  'Start with a throwaway cube. Preview 1 has reached Quick Setup on a phone. These are the gestures UGN maps in code, and different screens and drivers still need testing.', [
  'Turn the phone sideways or unfold it for more room. Finish Quick Setup. Tap the cube once to select it. A tap on empty space may clear your selection.',
  'Set two fingertips down together over the grid. Slide them together in the same direction to orbit. Keep the distance between them steady.',
  'Lift both fingers. Start a fresh pinch or spread to zoom. For a pan, drag three fingers together. Each gesture sticks with the motion it recognized first.',
  'Pick the Move tool on the left. Drag a colored arrow to move along one axis. Try Edit → Undo. For precise edits, open the small sidebar chevron and use Item → Transform.',
  'Use File → Save As in a writable folder. Give the test file a unique name, then reopen it through File → Open. Check that the change survived before moving a real project here.'
], 'You can move the view independently of the object. Only moving the object should change its Location numbers.', 'The first finger can select something before the second lands. Lift all fingers, reselect your object and try again. If Android intercepts a gesture, try the viewport navigation icons or a connected mouse. Save before rotating, folding or switching apps.');

lesson('navigation', 'Orbit, pan and find lost objects', 'editors/3dview/navigate/navigation',
  'Orbit is walking around your model. Pan is sliding the view sideways. Zoom gets you closer. None of these should move the actual mesh.', [
  'Drag the middle mouse button over the grid to orbit. Hold [Shift] while dragging the middle button to pan. Roll the wheel a few clicks to zoom.',
  'Click Tray in the Outliner. With the pointer over the viewport, press [Numpad .] or use View → Frame Selected. That gives the view a useful center again.',
  'Try [Numpad 1] for front, [Numpad 3] for right and [Numpad 7] for top. [Numpad 5] switches between perspective and orthographic views. Orthographic is handy for lining up straight edges.',
  'No number pad? Click the colored axis circles in the top-right gizmo. Try View → Viewpoint for the same standard views. Press [Home] to frame the whole scene.'
], 'You can look straight down at the cube, then orbit back to a corner view.', 'If only one object is visible, check View → Local View. [Numpad /] toggles isolation. [Alt+H] reveals objects hidden with [H] in Object Mode.');

lesson('shortcuts', 'Selection and shortcuts', 'modeling/meshes/selecting/linked',
  'Here’s the trick to reading these lessons. [Ctrl+Z] means hold Ctrl while tapping Z. [G] then [Z] means let go of G first. Try each shortcut in a spare scene.', [
  'In Object Mode, click an object. [Shift] and click another to extend the selection. The last one you select is active. Tools like parenting care about that order.',
  'Press [B] and drag a selection box. [A] selects everything visible in the current context. [Alt+A] clears the selection. [X] opens the delete prompt, so press [Esc] to back out.',
  'Tap [Tab] on a mesh for Edit Mode. On the top number row, [1] picks vertices, [2] edges and [3] faces. These are the dots, lines and filled surfaces that make the mesh.',
  'Deselect, hover over one piece and press [L] to grab its connected geometry. Toggle X-Ray with [Alt+Z] when a box needs to catch points on the far side too. Turn it back off afterward.',
  'Return to Object Mode with [Tab]. Press [F2] to rename the active object. Use [F3] to look up a command when its shortcut slips your mind.'
], 'A face edit changes part of one mesh. In Object Mode, the whole object moves as a unit.', 'If the number keys change your view, check Preferences → Input → Emulate Numpad. The three selection icons beside Edit Mode work either way.');

chapter = 'Build your model';
lesson('transforms', 'Size, rotation and origins', 'scene_layout/object/editing/apply',
  'Let’s set up the blank for our tray. These numbers assume the default General scene, a two-unit cube at the origin and the default unit settings.', [
  'Select the cube in Object Mode. Press [N] and open Item. Under Dimensions, type 3 for X, 2 for Y and 0.6 for Z. Hit [Enter] after each value.',
  'Look at Scale. Changing Dimensions also changed those numbers. Press [Ctrl+A] and choose Scale. This bakes the size into the mesh so a bevel has a consistent width on every side.',
  'Try [R] then [Z], type 45 and confirm. The little origin dot is the center of rotation when the pivot is set to Median Point and only this object is selected. Undo the rotation.',
  'Try [S] then [Shift+Z] and move the mouse. The shape grows across X and Y while its height stays put. Press [Esc] to cancel that experiment.'
], 'Dimensions read 3 × 2 × 0.6, and Scale reads 1 on every axis.', 'Applying scale can affect existing rigs, animation and modifiers. Do this early on a plain mesh. If your object swings in a big arc, inspect the pivot setting and Object → Set Origin → Origin to Geometry.');

lesson('modeling', 'Make a desk tray', 'modeling/meshes/editing/face/inset_faces',
  'A tray needs a rim and a hollow middle. We’ll make both from one face. Start with the flattened cube from Size, rotation and origins.', [
  'Orbit until you can see the top. Select the block, press [Tab] for Edit Mode, then [3] on the top row. Click only the top face.',
  'Press [I] for Inset Faces, type 0.15 and confirm. Look for a smaller rectangle surrounded by a border. Leave that middle face selected.',
  'Press [E] to extrude along the face normal. Type -0.4 and confirm. The minus sign sends the new surface down into the block, leaving a floor 0.2 units thick.',
  'Press [Tab] to return to Object Mode. Orbit around the underside to check that nothing sticks out. Save As tray-02.blend so you still have the plain block.'
], 'The rim stays at its original height. You should see a recessed floor, four inner walls and a flat underside.', 'If the center rose, undo and check the sign. If you canceled an extrusion with right-click, the new vertices can still exist. Undo that extrusion before trying again.', 'tray');

lesson('bevel', 'Soften edges with modifiers', 'modeling/modifiers/generate/bevel',
  'Real edges catch a thin strip of light. A Bevel modifier adds that strip while keeping your simple tray easy to edit.', [
  'Select Tray in Object Mode. Open the wrench tab in Properties. Choose Add Modifier and search for Bevel.',
  'Set Amount to 0.03 and Segments to 3. Use the Angle limit method to skip edges between flat neighboring faces.',
  'Zoom in on a corner. Toggle the modifier’s viewport display icon off and back on. Try changing Segments to 1 and compare the silhouette.',
  'Leave it enabled at 3. Press [Tab] to inspect the original mesh, then return to Object Mode. Keep the modifier editable while you work.'
], 'Corners have a narrow, rounded highlight and the hollow center is still open.', 'If nothing changes, check the viewport display toggle and object scale. Reduce Amount if the bevel gets pinched near the rim. Applying a modifier makes its result real geometry, so save a copy first.');

lesson('topology', 'Loop cuts and clean geometry', 'modeling/meshes/editing/edge/loopcut_slide',
  'Topology is how the points and edges fit together. A tidy grid gives a bend somewhere to happen. Try this on a fresh cube away from your tray.', [
  'In Edit Mode hover over an edge and press [Ctrl+R]. Move around until the preview runs the way you want. Scroll to add more loops.',
  'Left-click to accept the number of cuts. Right-click during the slide to leave the loops centered. Try moving one selected loop with [G] twice to slide it along its neighbors.',
  'Switch to Edge Select and [Alt] click an edge to follow a loop. Notice where that loop stops. A triangle or a face with more than four sides can interrupt the route.',
  'If surfaces flicker after an accidental extrusion, select the affected vertices, press [M] and choose By Distance. Keep the distance tiny and check how many points merged.',
  'On a closed mesh, select all in Edit Mode and use [Shift+N] to recalculate outside normals. Turn on Face Orientation in Overlays to inspect the result.'
], 'A centered loop wraps all the way around a plain cube. Your cleanup should leave the silhouette unchanged.', 'Merge by Distance can collapse intentional gaps. Undo if the shape changes. An open sheet has two sides, so decide which side should face out before flipping normals.');

lesson('mirror', 'Model one half with Mirror', 'modeling/modifiers/generate/mirror',
  'Building a vehicle or character? Make one side and let the Mirror modifier follow along. Try this on a cube centered at the origin.', [
  'View the front with [Numpad 1]. In Edit Mode use [Ctrl+R] to make one vertical cut through the center. Click once, then right-click to center it.',
  'Switch to Vertex Select, enable X-Ray and deselect. Box-select just the leftmost vertices. Keep the center row. Press [X] → Vertices.',
  'Turn off X-Ray. In Object Mode add a Mirror modifier on X. Enable Merge and Clipping. The object origin defines the mirror plane unless you supply a mirror object.',
  'In Edit Mode move an outside vertex up a little. Watch its partner move. Try dragging a center vertex toward the other side.'
], 'You see a whole shape, but only one half needs hand editing.', 'Two halves floating apart? Check the origin and local axis. Clipping keeps vertices on the seam once they reach it. It won’t pull a wide gap closed by itself.');

lesson('sculpting', 'Sculpt a little stone', 'sculpt_paint/sculpting/brushes/index',
  'A brush needs points to push around. A cube with eight corners gives you almost nothing to work with, so let’s make a small practice mesh.', [
  'In Object Mode use Add → Mesh → UV Sphere. In Edit Mode select all, right-click and choose Subdivide once. Return to Object Mode and choose Sculpt Mode from the mode menu.',
  'Pick Grab from the brush shelf. Press [F] and move the pointer to size the circle. Pull one side outward using a broad stroke. Turn off X symmetry if both sides move.',
  'Choose Draw and use [Shift+F] to lower strength. Dab in a few bumps. Hold [Shift] while brushing to smooth harsh transitions. Orbit often to check the silhouette.',
  'Save a copy before experimenting with voxel remeshing. A smaller voxel size creates more geometry and can use a lot of memory. Remeshing can also discard UVs.'
], 'Your sphere has a lopsided outline and softer patches where you smoothed it.', 'If the brush barely works, check the mask and mesh density. Try Mask → Clear Mask. On a phone, keep the test small and avoid repeated subdivisions.');

chapter = 'Color, textures and nodes';
lesson('materials', 'Give the tray a finish', 'render/shader_nodes/shader/principled',
  'Let’s make the tray look like satin plastic. Color is only half the story. Roughness controls how sharply the surface reflects its surroundings.', [
  'Select Tray in Object Mode. Open Material Properties. Click New if there’s no material. Otherwise use the existing one. Name it Plum Plastic.',
  'Under Surface, find Principled BSDF. Click Base Color and pick purple. Leave Metallic at 0. Set Roughness to 0.35.',
  'Hover over the viewport and press [Z]. Choose Material Preview. Orbit until a bright reflection crosses the rim. Compare Roughness 0.1 with 0.8, then return to 0.35.',
  'Want a different floor color? Enter Edit Mode, select just the recessed face, add a material slot with the plus button, create a cyan material and click Assign. Go back to Object Mode.'
], 'The rim reflects light and the floor can have its own finish. The material stays attached when you save.', 'Still gray? Solid shading usually shows a viewport color. Switch to Material Preview. If several objects change together, click the material’s user count to make a separate copy.');

lesson('shader', 'Read a shader graph', 'editors/shader_editor',
  'Read the wires from left to right. A texture supplies a value, a shader decides how light reacts to it, and Material Output sends the result to the renderer.', [
  'Choose the Shading workspace and select your object. In the Shader Editor, choose Object and the right material slot. Press [Home] over the nodes to frame them.',
  'Find Principled BSDF. Follow its green output to Surface on Material Output. Leave this connection in place.',
  'Use [Shift+A] → Search → Noise Texture. Add a Color Ramp too. Connect Noise Fac to the ramp’s Fac. Connect the ramp’s Color to Principled Base Color.',
  'Pick two colors on the ramp. Move the handles closer to sharpen the boundary. Change Noise Scale from 3 to 20 and look at the size of the patches.'
], 'The object shows patches of your two colors in Material Preview. Higher Scale gives smaller patches.', 'A linked socket takes its value from the wire. To get the plain color back, drag the connection off the Base Color input into empty space and cancel the search popup.', 'nodes');

lesson('uv', 'Unwrap a box for a texture', 'modeling/meshes/uv/unwrapping/introduction',
  'Imagine cutting a cardboard box so it folds out flat. The cuts are seams. Each separate flat piece is a UV island. UV coordinates tell the mesh where to read an image.', [
  'Start with a plain cube. In Object Mode apply Scale. Switch to UV Editing. Keep the 3D view on one side and the UV Editor on the other.',
  'In Edit Mode choose Edge Select. Select the four edges around the top, four around the bottom and one vertical corner edge. Use Edge → Mark Seam. Rotate as needed to reach the far side.',
  'With your pointer over the mesh, select all and press [U]. Choose Unwrap and an available method such as Angle Based. Look for a strip of four walls and two separate caps.',
  'In the UV Editor select all and use UV → Average Islands Scale, then Pack Islands. Leave margin between pieces so neighboring pixels don’t bleed together.',
  'Create a UV Grid image in the Image Editor and connect it through an Image Texture node as in the painting lesson. Look for reasonably square checks.'
], 'The grid stays about the same size around the box. Moving a UV island changes the picture on a face without moving the mesh.', 'Nothing on the UV side? Select faces in Edit Mode over the 3D view first. Long, skinny checks usually mean stretched UVs or unapplied scale.', 'uv');

lesson('paint', 'Paint and save an image', 'sculpt_paint/texture_paint/introduction',
  'You can save a perfect model and still lose an afternoon’s painting. The image has its own save command. Let’s practice both saves on the unwrapped cube.', [
  'Create a material. In the Shader Editor add an Image Texture node. Click New, name it BoxPaint, set 1024 × 1024 and choose a light base color. Connect Color to Principled Base Color.',
  'Click the image node to make it active. Switch the 3D view to Texture Paint. Check that the paint slot or canvas shows BoxPaint.',
  'Pick a paint brush, choose a contrasting color and draw a stripe around a corner. Orbit and see where the stripe lands on the flat UV image.',
  'In the Image Editor select BoxPaint. Use Image → Save As to write BoxPaint.png beside the project. Save the BLEND file too. After more strokes use Image → Save or Save All Images.'
], 'Reopening the project brings back both the mesh and your stripe.', 'Pink usually means a missing image. Use File → External Data → Find Missing Files and choose the texture folder. If a brush does nothing, check face masking and the active image slot.');

lesson('nodes', 'Scatter pebbles with Geometry Nodes', 'modeling/geometry_nodes/instances/instance_on_points',
  'We’ll scatter tiny spheres over a plane. An instance reuses a shape, so changing one source updates the entire field. Start at low density, especially on mobile.', [
  'In Object Mode add a plane. Open Geometry Nodes and click New for that plane. Group Input supplies the original geometry. Group Output sends your result back to the viewport.',
  'Use [Shift+A] and search for Distribute Points on Faces. Connect Group Input Geometry to Mesh. Leave the distribution on Random and set Density to 5.',
  'Add Instance on Points. Connect the distributor’s Points output to its Points input. Add an Ico Sphere node, set Radius to 0.08 and connect Mesh to Instance.',
  'Add Join Geometry. Feed both the original plane from Group Input and the Instances result into its multi-input socket. Connect the joined Geometry to Group Output, replacing the original wire.',
  'Change Seed to rearrange the pebbles. Change the sphere’s radius to resize them all. Save before trying much larger densities.'
], 'You see the plane with small spheres across it. The spheres sit halfway through the surface because their centers are on it.', 'Only pebbles? Reconnect the original plane to Join Geometry. Only a plane? Follow the wires backward from Group Output. Some export workflows need Realize Instances on a copy first.', 'scatter');

chapter = 'Bring it to life';
lesson('animation', 'Animate a lift and landing', 'animation/keyframes/editing',
  'A keyframe records a value at a moment in time. Give Blender three heights and it fills in the gaps. We’ll use the tray or a spare cube.', [
  'Select the object in Object Mode. Set the Timeline end frame to 49. Jump to frame 1. In the viewport sidebar open Item and set Location Z to 0.',
  'Hover directly over the Z number and press [I]. This keys the property under the pointer. A yellow field means you have a key here.',
  'Go to frame 25 first. Change Z to 2. Hover over the field and press [I] again. At frame 49 set Z back to 0 and insert one more key.',
  'Drag the playhead slowly across the Timeline. Then press [Space] over the viewport to play or use the playback button. At 24 frames per second, the trip from frame 1 to 49 takes two seconds.'
], 'The object rises, pauses briefly near the top and comes down. Your three keys sit at frames 1, 25 and 49.', 'A change disappears as soon as you scrub? You changed the number without keying it. Return to that frame, set the value and insert the key before moving on.', 'time');

lesson('curves', 'Timing in the animation editors', 'animation/keyframes/introduction',
  'The Dope Sheet tells you when things happen. The Graph Editor tells you how fast they change. Try both on your lift animation.', [
  'Change the Timeline area to a Dope Sheet and give it more height by dragging its border. Select your animated object. Click the key at frame 25, press [G], type 6 and confirm.',
  'Play again. The climb now takes longer and the drop happens faster. Undo the timing edit for the next comparison.',
  'Switch that area to Graph Editor. Press [Home] to frame the curves. Expand the object channels and find Z Location. Across is time, up is height. A steeper slope means faster motion.',
  'Select the Z keys and press [T] → Linear for steady movement between keys. Try Constant for jumps and Bézier for smoother easing.'
], 'All three versions hit the same keyed heights. Only the movement between them changes.', 'Missing curves? Select the animated object in the Outliner. Check the filter funnel and any search text, then frame the curves again. [Home] acts on whichever editor you’re hovering over.');

lesson('rigging', 'Build a two-bone arm', 'animation/armatures/skinning/parenting',
  'A rig is a set of controls. Bones give you a pose, and weights decide which parts of the mesh follow along. Use a fresh General scene for this exercise.', [
  'Set the cube’s Dimensions to 0.5, 0.5, 2 and its Location Z to 1. Apply Scale. Add several horizontal loop cuts around the middle in Edit Mode so the elbow can bend. Return to Object Mode.',
  'With the 3D cursor at the world origin, use Add → Armature. In the armature’s Object Properties → Viewport Display enable In Front so you can see the bone through the mesh.',
  'Select the armature, enter Edit Mode and select only the top tip. Press [E], [Z], type 1 and confirm. Your two connected bones should span the block from bottom to top.',
  'Back in Object Mode, deselect everything. Select the mesh first, then [Shift] select the armature last. Use [Ctrl+P] → With Automatic Weights.',
  'With the armature active, choose Pose Mode, select the upper bone and rotate it with [R], [Y], 30. Use [Alt+R] to clear that rotation.'
], 'The top of the block bends while the base stays roughly in place.', 'If the skeleton moves alone, check for an Armature modifier on the mesh and make sure it points to your rig. Edit Mode changes the rest skeleton. Pose Mode is for testing bends.');

lesson('weights', 'Fix a pinched joint', 'sculpt_paint/weight_paint/tools',
  'Each deform bone has a matching vertex group. A weight of 1 gives that group full weight and 0 gives it none. The joint usually needs a smooth handoff between groups.', [
  'Save a new version of the arm. Give the elbow a slight bend in Pose Mode so you can see the problem. Return to Object Mode and select the mesh.',
  'Find the vertex group with the upper bone’s name in the mesh data properties. Make that group active, then enter Weight Paint mode.',
  'With the default color display, look for warmer colors near the top and cooler ones near the base. Enable Auto Normalize in the tool options if you want other deform weights to rebalance as you paint.',
  'Use a low-strength Blur brush across the sharp transition. Rotate the view and check the back. Test a couple of poses after each small change.'
], 'The bend spreads across more than one row of vertices and the base stays put.', 'No amount of painting can bend a single flat face in the middle. Check for enough loops near the elbow. If a whole unrelated part moves, inspect its weights in the active group.');

lesson('shapes', 'Make a shape key', 'animation/shape_keys/workflow',
  'Think of a shape key as a slider between two versions of the same mesh. Try a squash effect on a fresh UV sphere before using it for a face or a vehicle panel.', [
  'Select the sphere and open Object Data Properties → Shape Keys. Click plus once for Basis and again for a second shape. Rename the second one Squash.',
  'Keep Squash selected. Enter Edit Mode, select all and scale on Z by 0.6. Scale across X and Y with [S], [Shift+Z], 1.2. Return to Object Mode.',
  'Drag Value from 0 to 1. Try 0.4. Set it to 0 on frame 1 and press [I] over Value. Move to frame 12, set it to 1 and key it again.'
], 'The shape changes while the object’s own Scale remains unchanged.', 'If the original shape changed, check whether you edited Basis. Shape keys need matching vertices, so settle the topology before making a big library of expressions.');

lesson('physics', 'Drop a cube onto a floor', 'physics/rigid_body/world',
  'Rigid bodies let solid objects fall and collide. A passive body can act as the floor while an active body responds to gravity.', [
  'Start on frame 1 in a fresh scene. Move the cube up with [G], [Z], 4. Add another cube at the origin and set Dimensions to 12, 12, 0.2. Apply Scale to the floor.',
  'With the floor selected, open Physics Properties → Rigid Body and choose Passive. Use Box for the collision shape.',
  'Select the raised cube. Give it an Active rigid body with Box collision. Play from frame 1 and watch it land. Return to the first frame and give it a small rotation for a second test.',
  'Once you like the motion, save the file. Review Scene Properties → Rigid Body World → Cache and its frame range before baking a final simulation.'
], 'The block drops, collides with the floor and settles instead of falling forever.', 'If yesterday’s result keeps playing, go back to frame 1 and check for a baked cache. Save a separate version before clearing a bake. Check for overlapping bodies at the start.');

chapter = 'Light, render and edit';
lesson('camera', 'Frame a product shot', 'editors/3dview/navigate/align',
  'Reopen the tray project. You can orbit all day and still get the same render because a render looks through the active camera. Let’s put that camera where you’re standing.', [
  'Select the tray and frame it. Orbit to a three-quarter view where you can see the floor of the tray and two outside walls. Zoom out a little so it has breathing room.',
  'Use the scene’s default camera. If you deleted it, use Add → Camera. With that camera selected, [Ctrl+Numpad 0] makes it active.',
  'Choose View → Align View → Align Active Camera to View or press [Ctrl+Alt+Numpad 0]. The rectangle shows what will make it into the picture.',
  'While looking through the camera, open [N] → View and enable Camera to View. Pan or zoom to fine-tune the composition. Turn the lock off when you’re happy. Toggle camera view with [Numpad 0].'
], 'When you leave the camera, orbit around and return, the camera still shows your chosen shot.', 'If the frame is cropped strangely, check the output aspect ratio. If a dotted render region is active, use [Ctrl+Alt+B] in camera view to clear it.');

lesson('lighting', 'Set up soft studio lighting', 'render/lights/light_object',
  'A wide light makes a soft shadow. A narrow light makes a sharper one. Let’s light the tray from above and give that shadow somewhere to land.', [
  'With the tray centered at the origin and 0.6 high, add a plane at the origin. Scale it by 8 and move it down 0.31 along Z. That leaves it just below the tray.',
  'Select the default light in the Outliner. Open its light data tab and change the type to Area. In the Item sidebar set Location to X 1, Y -1, Z 4. Set all rotations to zero so it points down.',
  'Set Size to 4 and try Power around 400 W. Switch the viewport to Rendered with [Z]. Compare Size 1 with Size 4. Watch the shadow’s edge.',
  'Duplicate the light with [Shift+D]. Right-click to leave the copy in place, then set its location to -2, 1, 3. Drop the copy to about 80 W for a gentle fill.'
], 'A soft shadow anchors the tray and a highlight traces its bevel. Adjust power until you can see the recess clearly.', 'Material Preview can use its own studio lighting. Switch to Rendered to judge scene lights. If the picture washes out, lower the power before changing every material.');

lesson('rendering', 'Render and save a still', 'render/eevee/index',
  'Let’s get an actual image out of the project. EEVEE is handy for quick previews. Cycles traces light paths and can take longer. Use whichever your build and hardware support.', [
  'Check the camera view. In Output Properties set Resolution to 1280 × 720 at 50% for a quick test. In Render Properties choose an available engine.',
  'For a first Cycles test try CPU with a low render sample limit such as 16. On a supported desktop, Preferences → System exposes available Cycles devices. Test a small frame before committing to GPU rendering.',
  'Use Render → Render Image or [F12]. In Render Result check the crop, shadows and noise. If it looks right, restore 100% and render again. Increase samples if the image is grainy.',
  'In the render window choose Image → Save As. Pick PNG, choose RGB for a solid background and save tray.png. Open it outside the editor to check it.'
], 'You have a 1280 × 720 picture and a separate editable BLEND file.', 'A still render can sit in memory without being saved. Save the image before closing. For transparency, enable Film → Transparent, render again and save a PNG with RGBA.');

lesson('compositing', 'Adjust a render with nodes', 'compositing/types/output/group_output',
  'The compositor works on the image you rendered. You can try a black-and-white version without touching the tray’s purple material.', [
  'Render a small color frame first. Open the Compositing workspace. Create a compositor node tree with New if the scene has none. In older versions use Use Nodes.',
  'Find Render Layers and the final Group Output in Blender 5. Older builds may call the final node Composite. Follow the Image connection.',
  'Search for Hue/Saturation/Value with [Shift+A] and place it on the image wire. Check that Image goes from Render Layers through the adjustment and into the output.',
  'Set Saturation to 0. Render the test frame again and save the result under a new name. Return Saturation to 1 to restore the color.'
], 'The saved picture is monochrome while your material in the viewport is still purple.', 'If you see the old picture, check the active scene, the output connection and the Compositing option under post-processing. A Viewer connection alone only gives a preview.');

lesson('video', 'Turn frames into a video', 'render/output/animation',
  'For animation, save individual pictures first. If rendering stops at frame 42, you can carry on from there. We’ll use the 49-frame lift as a short test.', [
  'Set the frame range to 1–49 at 24 fps. Pick an empty output folder and PNG. Check that the camera catches the object at its highest point. Use Render → Render Animation or [Ctrl+F12].',
  'Wait for the sequence to finish. Check the first and last pictures. Save your scene, then open a new Video Editing project. Match the frame rate, resolution and frame range.',
  'Put the playhead at 1 in the Sequencer. Use Add → Image/Sequence. Select the numbered PNG files in order and add them as one strip. Scrub across it. Drag strip ends to trim or press [K] to split a selected strip.',
  'Choose a different output path. For a video, use the video output option for FFmpeg, MPEG-4 container and H.264 codec where available. Check Sequencer post-processing and render the animation again.'
], 'An external player opens the movie and shows the lift from beginning to end.', 'If a single still lasts the entire shot, check whether you imported just one file. If playback speed is wrong, compare the project frame rates before stretching the strip.');

chapter = 'Projects and game assets';
lesson('collections', 'Organize a busy scene', 'editors/outliner/editing',
  'When you have fifty objects named Cube.017, the Outliner is your friend. Collections let you organize sets of objects without joining their meshes.', [
  'Select the tray in Object Mode and press [M] → New Collection. Call it Product. Select the camera and lights together and move them to a collection called Studio.',
  'Expand both collections in the Outliner. Rename the lights Key and Fill. Toggle the eye beside Studio and observe what disappears in the viewport.',
  'Use the Outliner filter menu to show the camera restriction column if needed. The eye affects viewport visibility. The camera column controls rendering. Restore your lights before the next test.',
  'For objects that should actually move together, select a child, then [Shift] select the intended parent last. Use [Ctrl+P] → Object (Keep Transform). Move the parent to check the relationship.'
], 'You can hide the studio setup while working on the tray, then bring it back in one click.', 'An object can belong to more than one collection. Check the Outliner search and all of its memberships if hiding one collection leaves it visible.');

lesson('assets', 'Reuse a model in another file', 'editors/asset_browser',
  'The Asset Browser is a shelf for things you’ve already made. Try it with the tray so you can drop it into another scene without rebuilding the material.', [
  'Select the tray in the Outliner. Right-click and choose Mark as Asset. Save the file inside a dedicated library folder.',
  'In Edit → Preferences → File Paths, add the folder under Asset Libraries and give it a name. Keep that folder in a stable location.',
  'Start a new General scene after saving your work. Change one area to Asset Browser and pick the named library. Give it a moment to index.',
  'Choose Append for an independent local copy and drag the tray into the viewport. For a one-off import you can also use File → Append, open the BLEND file, enter Object and select Tray.'
], 'The second scene contains a reusable tray with its material.', 'If the browser is empty, check the chosen library and catalog filters. Save the original file after marking assets. Link keeps a dependency on the source, so use Append when you want to edit independently.');

lesson('files', 'Save, pack and move a project', 'files/blend/packed_data',
  'A BLEND file can point to pictures stored somewhere else. Sending just that file can leave a teammate with a bright pink model. Here’s a safer handoff.', [
  'Use File → Save As to create a transfer copy. Save painted images separately. In File → External Data, run Report Missing Files. Fix any missing paths before packing.',
  'Choose File → External Data → Pack Resources and save the BLEND file again. Eligible resources are embedded on save. Keep separate copies of linked libraries, external caches, video and other resources that don’t pack.',
  'Copy the project folder to the second device. Open a duplicate there, check the materials and frame range, then move a test object by one unit and Save As a new version.',
  'Copy that new version back and open it on the first machine. Check the object position and images. Keep the original until both checks pass.'
], 'You can see the edit on both devices without losing the source project.', 'Windows Preview 1 and Android use different Blender revisions. Cross-device compatibility is still being tested. If a file won’t open, preserve both versions and record the builds. Export a mesh copy if you only need the geometry.');

lesson('export', 'Send a prop to a game engine', 'addons/scene_gltf2',
  'A BLEND file is your working project. A GLB is a handy delivery copy for engines that support glTF. Try one simple prop before sending an entire level.', [
  'Save a duplicate. Check dimensions and the pivot where the engine should rotate the object. Apply scale on an unrigged mesh before export. Keep a separate editable copy of any live modifiers.',
  'Use a simple Principled material with image textures. Procedural noise and a complex node network may need baking to images. Check UVs and outward normals.',
  'Select just the prop and use File → Export → glTF 2.0, if available. Choose glTF Binary (.glb), enable Selected Objects and review modifier and animation options.',
  'Import the GLB into a clean scene, then into your target engine. Compare its height against a known object. For Godot try a GLB first. For Unreal use the import format and axis settings supported by your project.'
], 'The imported prop has the expected size, pivot, visible faces and texture. No spare lights or cameras came along.', 'Missing faces in the engine often mean reversed normals. A missing material usually needs a simpler shader or packed image. If the exporter is missing, check installed extensions and platform support.');

lesson('minecraft', 'Plan a Minecraft crate', 'modeling/meshes/uv/unwrapping/introduction',
  'Let’s block out a crate with crisp pixel art. One Blender unit per block is a useful project convention. The game’s actual model units depend on the export pipeline.', [
  'Start with a cube. Set Dimensions to 1 on all axes and apply scale. Set Location Z to 0.5 to rest the bottom on the grid. Use 0.0625 as a sixteenth of a block for small details.',
  'Make a 16 × 16 image for a practice face. Draw a one-pixel dark border and a diagonal plank. Use an Image Texture node with Closest interpolation so individual pixels stay sharp.',
  'Unwrap the faces and align their UV corners to pixel boundaries. For a shared repeating face, overlap matching islands deliberately. For unique sides, use separate regions of a larger texture atlas.',
  'Keep a reference of dimensions and pivots. Rebuild or convert the cuboids in a tool that supports your target, such as Blockbench. Pick the appropriate Java block or Bedrock geometry project and test it in a disposable pack.'
], 'The reference crate has sharp edges and crisp pixels. A game-ready result also needs a successful import in the target game.', 'A GLB or renamed BLEND file won’t become a resource pack. Java model JSON and Bedrock geometry have different rules. Dedicated UGN pack export is still planned.');

chapter = 'Customize and troubleshoot';
lesson('preferences', 'Theme, controls and extensions', 'editors/preferences/themes',
  'UGN Cosmic is the starting look. You can change the colors and controls without changing anyone else’s project.', [
  'Open Edit → Preferences → Themes. Try an installed preset. If you have custom colors you love, save a preset before switching. Check text contrast in the Outliner and Timeline.',
  'In Interface, try a small change to Resolution Scale if controls feel tiny. On a narrow display, check that menus and confirmation buttons still fit.',
  'In Keymap, search for a command by name. Inspect its current shortcut before changing it. These lessons assume Blender defaults. In Input, inspect Emulate 3 Button Mouse if your laptop lacks a middle button.',
  'For a trusted extension, read its Blender version and platform requirements. In Get Extensions, use Install from Disk for a compatible local package. Check Add-ons to confirm it’s enabled. Keep online access off if you only need local files.'
], 'Your chosen appearance and keymap are available in the editor. Save preferences manually if automatic saving is disabled.', 'Extensions can run code. Only install packages you trust. A desktop add-on with native dependencies may lack an Android ARM64 build. Try a clean session before blaming the project.');

lesson('python', 'Try a tiny Python script', 'editors/python_console',
  'Want to know how many vertices your mesh has? Ask the editor. This first command only reads data. Use a desktop build with Python available.', [
  'Select a mesh in Object Mode. Hover over a spare area and press [Shift+F4] to open the Python Console. You can also use the editor-type menu.',
  'Type <code>import bpy</code> and press [Enter]. Then run <code>obj = bpy.context.active_object</code>. This stores the current object in a variable named obj.',
  'Run <code>print(obj.name, len(obj.data.vertices))</code>. A plain default cube gives you eight vertices. The number reflects the base mesh before live modifiers.',
  'To try an edit on a practice copy, run <code>obj.name = "DeskTray"</code>. Watch the Outliner update. Return the console area to 3D Viewport with [Shift+F5].'
], 'The console prints the selected mesh’s name and vertex count. You can see how a property in Python relates to the interface.', 'If you get NoneType or a missing vertices attribute, select a mesh instead of a light or camera and run the assignment again. Run only scripts you understand.');

lesson('help', 'Recover work and fix common problems', 'troubleshooting/recover',
  'Stop and make a copy before you try a repair. Work through the symptom that matches what you see. You don’t have to reset the whole editor.', [
  'After a crash, open File → Recover → Auto Save. Sort by time and open a promising copy. Immediately use Save As with a fresh name. Last Session can help after a normal exit. Recovery files aren’t guaranteed.',
  'For an empty viewport, select the object in the Outliner and use View → Frame Selected. Check Local View, hidden collections and the viewport clipping distances in the View sidebar.',
  'For an all-black render, check the active camera and lights. Try a small render in a new General scene. If that works, inspect the original scene’s render visibility and compositor connections.',
  'For lag, switch to Solid shading. Hide heavy collections and lower viewport subdivision levels. Save a copy before disabling simulations. On Android, let a hot device cool down and test a smaller scene.',
  'For repeatable crashes, record the build, operating system, GPU, active tool and shortest steps that cause the issue. Use a minimal test file with no private content when reporting it.'
], 'You have either a separate recovered project or a short set of steps that reproduces the problem.', 'If the whole app fails to start, keep the original files safe. Check graphics driver support and the platform notes below before reinstalling.');

art.tray = [
  [0,'1   Block','M24 100h152v100H24Z'],
  [210,'2   Inset','M24 100h152v100H24Z M40 116h120v68H40Z M24 100l16 16m120 0 16-16M24 200l16-16m120 0 16 16'],
  [420,'3   Extrude down','M24 100h152v100H24Z M40 116h120v68H40Z M40 138h120 M40 116v22m120-22v22']
].map(([x,t,d],i)=>`<g transform="translate(${x+10} 0)">${box(2,38,196,211,t)}
  <rect x="40" y="${i===2?138:116}" width="120" height="${i===2?46:68}" fill="${['#161a45','#8251df','#423192'][i]}"/>${wire(d)}</g>`).join('');
art.scatter = box(12,34,117,54,'Plane')+box(180,100,165,56,'Distribute Points')+
  box(180,210,165,50,'Ico Sphere')+box(391,120,135,115,'Instance on Points')+
  box(490,22,138,68,'Join Geometry')+wire('M129 56H490M129 56Q150 56 150 126H180M345 128Q367 128 367 158H391M345 235Q367 235 367 202H391M526 176H570V90');
art.time=box(4,4,632,292,'Z Location over time','#101630')+
  wire('M56 220C190 220 190 70 320 70S452 220 584 220')+
  [[56,220,1],[320,70,25],[584,220,49]].map(([x,y,f])=>`<path d="M${x} ${y-10}l10 10-10 10-10-10z" fill="#bda5ff"/><text x="${x}" y="268" text-anchor="middle" font-size="16" fill="white">Frame ${f}</text>`).join('');
const captions={
  view:'Layout workspace with the viewport, Outliner, Properties and Timeline',
  tray:'Diagram of the tray as the center face becomes the floor',
  nodes:'Texture color feeds the shader, which connects to Material Output',
  uv:'Flat UV coordinates on the left and a mesh on the right',
  scatter:'Join the original plane and the pebble instances before Group Output',
  time:'The object reaches its highest point at frame 25'
};
const manual='https://docs.blender.org/manual/en/latest/';
const shortcutText = text => text.replace(/\[([^\]]+)\]/g,'<kbd>$1</kbd>');
const lessonLink = (item,label=item.title) => link('#wiki'+(item.id?'-'+item.id:''),label);
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const searchIndex = lessons.map(l=>normalize([l.chapter,l.title,l.intro,...l.steps,l.check,l.fix].join(' ')));
const trayPath=['transforms','modeling','bevel','materials','camera','lighting','rendering'];
function wiki(k){
  const id=k.slice(5);
  const index=Math.max(0,lessons.findIndex(l=>l.id===id));
  const l=lessons[index];
  const pathIndex=trayPath.indexOf(l.id);
  const practice = !index || pathIndex>=0;
  const guide = practice ? `<details class="project" ${!index?'open':''}>
    <summary>Desk tray project · ${index?'Step '+(pathIndex+1)+' of 7':'7 steps from cube to render'}</summary>
    <ol>${trayPath.map(n=>`<li>${lessonLink(lessons.find(v=>v.id===n))}</li>`).join('')}</ol></details>`:'';
  const extra = {
    '':`<p>On a phone? ${lessonLink(lessons.find(v=>v.id==='android'),'Start with touch controls')}. For a quick reference, open ${link('#wiki-shortcuts','selection and shortcuts')}.</p>`,
    android:`<p>${link(docs+'KNOWN-ISSUES.md','Preview limitations')} · ${link(docs+'ugn/Navigation.java','UGN touch mappings')}</p>`,
    help:`<p>${link(gh+'/issues','Report an issue')} · ${link(docs+'BUILD-WINDOWS.md','Windows build guide')} · ${link(docs+'BUILD-ANDROID.md','Android build guide')}</p>`
  };
  $('#main').innerHTML=`<div class="wiki">
    <aside aria-label="Wiki lessons">
      <label for="q">UGN Model Engine wiki</label>
      <input id="q" type="search" placeholder="Search ${lessons.length} lessons" autocomplete="off">
      <details class="contents"><summary>Browse lessons</summary>
        <div class="results"></div></details>
      <span role="status" class="matches"></span>
    </aside>
    <article>
      <div class="label">${l.chapter} · ${index+1} / ${lessons.length}</div>
      <h1 tabindex="-1">${l.title}</h1>
      <p class="intro">${l.intro}</p>
      ${extra[l.id]||''}
      ${l.figure==='view'?fig('view',captions.view):''}
      <h2>Try it</h2>
      <ol class="steps">${l.steps.map(s=>`<li>${shortcutText(s)}</li>`).join('')}</ol>
      ${l.figure && l.figure!=='view'?fig(l.figure,captions[l.figure]):''}
      <div class="check"><strong>What you should see</strong>${shortcutText(l.check)}</div>
      <div class="fix"><strong>Stuck?</strong>${shortcutText(l.fix)}</div>
      ${practice?`<figure class="example">
        <img src="wiki-files/tray.webp" width="960" height="540" loading="lazy" alt="Rendered purple desk tray with a cyan inset, rounded corners and a soft shadow">
        <figcaption>Finished example · Cycles render in Blender 4.3.2</figcaption>
        <a class="btn" download href="wiki-files/tray.zip">Download the practice file (.blend in ZIP)</a>
        <p>Unzip the folder and open UGN-Desk-Tray.blend. Toggle the bevel, move a light or try a new color. Save your experiments under a new name.</p>
      </figure>`:''}
      ${guide}
      <div class="pager">${index?lessonLink(lessons[index-1],'← '+lessons[index-1].title):''}
        ${index+1<lessons.length?lessonLink(lessons[index+1],lessons[index+1].title+' →'):link('#wiki','Back to the start ↑')}</div>
      <div class="references">
        ${link(manual+l.source+'.html','Read the related Blender Manual chapter →')}
        <p>UGN Studios lessons adapted from the ${link(manual,'Blender Manual')} by the Blender Documentation Team. Lesson text is shared under ${link('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}. UGN examples and diagrams use the default Blender keymap. Preview features vary by platform.</p>
      </div>
    </article></div>`;
  const input=$('#q'), contents=$('.contents'), list=$('.results');
  const compact=matchMedia('(max-width:700px)').matches;
  contents.open=!compact;
  function filter(){
    const terms=normalize(input.value).split(' ').filter(Boolean);
    const found=lessons.filter((_,i)=>terms.every(term=>searchIndex[i].includes(term)));
    list.innerHTML=found.map((item,i)=>
      (item.chapter!==found[i-1]?.chapter?`<strong>${item.chapter}</strong>`:'')+
      lessonLink(item)).join('');
    const active=list.querySelector(`a[href="#wiki${l.id?'-'+l.id:''}"]`);
    if(active)active.setAttribute('aria-current','page');
    list.scrollTop=active && !terms.length?active.offsetTop-list.clientHeight/2:0;
    $('.matches').textContent=!terms.length?'':found.length?found.length+' match'+(found.length===1?'':'es'):'No matches. Try “bevel” or “save”.';
  }
  filter();
  input.oninput=()=>{contents.open=true;filter()};
  input.onkeydown=e=>{
    if(e.key==='Enter')list.querySelector('a')?.click();
    if(e.key==='Escape'){input.value='';filter();contents.open=!compact;}
  };
  list.onclick=e=>{
    if(e.target.closest('a')?.hash===location.hash){
      if(compact)contents.open=false;
      $('article h1').focus();
    }
  };
}
