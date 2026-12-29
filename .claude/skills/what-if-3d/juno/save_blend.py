"""Saves Juno as an editable Blender file: save_blend.py OUT.blend. One collection per pose (only the first is shown), so nothing has to be built again by hand."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import juno as J; from juno import *
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
for i, (p, e) in enumerate((('pockets', 'smug'), ('onehand', 'smug'), ('hands', 'calm'), ('talk', 'happy'), ('wave', 'happy'), ('walk', 'smug'), ('lift', 'worry'))):
    c = bpy.data.collections.new('Juno ' + p); S.collection.children.link(c); J.link = lambda o, c=c: (c.objects.link(o), o)[1]; build(p, e); c.hide_viewport = c.hide_render = i > 0
d = bpy.data.lights.new('sun', 'SUN'); d.energy = 4; o = bpy.data.objects.new('sun', d); S.collection.objects.link(o); o.rotation_euler = (.9, -.3, -.6)
d = bpy.data.cameras.new('camera'); d.lens = 60; o = bpy.data.objects.new('camera', d); S.collection.objects.link(o); o.location = (0, -4, .8); o.rotation_euler = (math.radians(87), 0, 0); S.camera = o
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(sys.argv[1]), compress=True); print('SAVED', len(bpy.data.objects), 'objects')
