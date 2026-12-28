# Rendus 3D du câble du portfolio (Blender 5.3), puis finition par cable3d_finition.py :
# blender -b --factory-startup -P cable3d.py -- <A|T|C|E> <sortie.png> <echelle> <echantillons>
# Une sortie en « -ombre.png » ajoute le plan qui reçoit l'ombre.
import bpy, sys, math
from mathutils import Vector as V
which, out, K, SPP = sys.argv[-4], sys.argv[-3], float(sys.argv[-2]), int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; S=.01
P=lambda x,y,z=0: V((x*S,-y*S,z*S))
W,H={'A':(416,270),'T':(60,480),'E':(270,140),'C':(60,30)}[which]
# --- matières
def mat(name,col,rough=.35,metal=0,coat=0,trans=0,ior=1.45,stripe=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    f=lambda h:tuple((int(h[i:i+2],16)/255)**2.2 for i in(1,3,5))+(1,)
    b.inputs['Base Color'].default_value=f(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['IOR'].default_value=ior
    if stripe:
        uv=nt.nodes.new('ShaderNodeUVMap'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(uv.outputs[0],sep.inputs[0])
        mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY_ADD'; mu.inputs[1].default_value=2.6
        nt.links.new(sep.outputs[0],mu.inputs[0]); nt.links.new(sep.outputs[1],mu.inputs[2])
        fr=nt.nodes.new('ShaderNodeMath'); fr.operation='FRACT'; nt.links.new(mu.outputs[0],fr.inputs[0])
        lt=nt.nodes.new('ShaderNodeMath'); lt.operation='LESS_THAN'; lt.inputs[1].default_value=.34; nt.links.new(fr.outputs[0],lt.inputs[0])
        mx=nt.nodes.new('ShaderNodeMixRGB'); mx.inputs[1].default_value=f(col); mx.inputs[2].default_value=f(stripe)
        nt.links.new(lt.outputs[0],mx.inputs[0]); nt.links.new(mx.outputs[0],b.inputs['Base Color'])
    return m
OR,GR,BL,BR,WH='#ef6c12','#1d9a4b','#1f63d6','#7a4526','#f4f3ee'
wm=[mat('w%d'%i,WH if s else c,.32,coat=.35,stripe=c if s else None) for i,(c,s) in enumerate([(OR,1),(OR,0),(GR,1),(BL,0),(BL,1),(GR,0),(BR,1),(BR,0)])]
jacket=mat('jacket','#0f4bb0',.38,coat=.25); gold=mat('gold','#ffd98a',.24,.9); black=mat('black','#1b1e23',.5); grey=mat('grey','#2a2f37',.45)
copper=mat('cu','#c77b4a',.25,1); printm=mat('print','#e9eefb',.6); pc=mat('pc','#f3f7fb',.06,trans=1,ior=1.32)
def link(o,m):
    sc.collection.objects.link(o); o.data.materials.append(m); return o
def tube(pts,r,m,seg=28,cap=True):
    n=len(pts); vs=[];fs=[];uvs=[]; L=0; t0=(pts[1]-pts[0]).normalized(); nrm=t0.orthogonal().normalized(); rad=r if callable(r) else (lambda i:r); ls=[]
    for i,p in enumerate(pts):
        t=(pts[min(i+1,n-1)]-pts[max(i-1,0)]).normalized(); nrm=(nrm-t*nrm.dot(t)).normalized(); b=t.cross(nrm)
        if i: L+=(p-pts[i-1]).length
        ls.append(L)
        for k in range(seg):
            a=2*math.pi*k/seg; vs.append(p+(nrm*math.cos(a)+b*math.sin(a))*rad(i)*S)
    for i in range(n-1):
        for k in range(seg):
            k2=(k+1)%seg; fs.append((i*seg+k,i*seg+k2,(i+1)*seg+k2,(i+1)*seg+k)); uvs+=[(ls[i],k/seg),(ls[i],(k+1)/seg),(ls[i+1],(k+1)/seg),(ls[i+1],k/seg)]
    if cap:
        for base in (0,(n-1)*seg): fs.append(tuple(base+k for k in range(seg))); uvs+=[(0,0)]*seg
    me=bpy.data.meshes.new('t'); me.from_pydata(vs,[],fs); u=me.uv_layers.new()
    for i,c in enumerate(uvs): u.data[i].uv=c
    for i,p in enumerate(me.polygons): p.use_smooth=len(p.vertices)==4
    me.update(); return link(bpy.data.objects.new('t',me),m)
def box(x0,y0,x1,y1,z0,z1,m,bev=2):
    a,b=P(x0,y1,z0),P(x1,y0,z1); vs=[(x,y,z) for x in(a.x,b.x) for y in(a.y,b.y) for z in(a.z,b.z)]
    fs=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    me=bpy.data.meshes.new('b'); me.from_pydata(vs,[],fs); me.update(); o=link(bpy.data.objects.new('b',me),m)
    if bev:
        q=o.modifiers.new('b','BEVEL'); q.width=bev*S; q.segments=4
        for p in me.polygons:p.use_smooth=True
        o.modifiers.new('n','WEIGHTED_NORMAL')
    return o
def bez(a,b,c,d,t): u=1-t; return a*u**3+b*3*u*u*t+c*3*u*t*t+d*t**3
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
R=14; X=30; Z=16   # gaine : rayon, axe, hauteur
def text(y):
    c=bpy.data.curves.new('t','FONT'); c.body='CAT.6  U/UTP  4PR  24AWG'; c.size=.095; c.align_y='CENTER'; o=link(bpy.data.objects.new('t',c),printm); o.location=P(X-1,y,Z+R+.15); o.rotation_euler=(0,0,-math.pi/2)
if which=='A':
    box(0,-6,416,30,0,30,grey,4)
    M=182
    off=[(-5,4),(-5,4),(4,4),(-3,-5),(-3,-5),(4,4),(4.5,-4),(4.5,-4)]; ph=[0,math.pi]*4; ph=[0,math.pi,0,0,math.pi,math.pi,0,math.pi]; turns=[4.6,4.6,5.4,5.8,5.8,5.4,4.2,4.2]
    lift=[0,5,12,2,5,16,7,12]
    for i in range(8):
        x=40+i*48; e=P(X+off[i][0],M+14,Z+off[i][1]); a=P(x,24,22)
        pts=[]
        for j in range(161):
            t=j/160; p=bez(a,P(x,112,22+lift[i]),P(X+off[i][0]+[0,0,9,5,5,9,20,20][i],[112,112,110,118,118,110,126,126][i],Z+off[i][1]+lift[i]*.7),e,t)
            amp=ss(.46,.72,t)*3.9; ang=ph[i]+turns[i]*2*math.pi*t
            p=p+V((math.cos(ang),0,math.sin(ang)))*amp*S; pts.append(p)
        tube(pts,3.9,wm[i])
        # borne dorée fendue
        box(x-11,3,x-4.6,28,26,33,gold,1); box(x+4.6,3,x+11,28,26,33,gold,1); box(x-11,0,x+11,8,26,33,gold,1)
        tube([P(x,3,30),P(x,26,30)],3.9,wm[i])
    o=tube([P(X,M+k*2,Z) for k in range(80)],lambda i:R if i else R-1,jacket,64,cap=False)
    tube([P(X,M+1+k,Z) for k in range(4)],R-1.6,black,48)
if which=='T': tube([P(X,-200+k*20,Z) for k in range(50)],R,jacket,64); text(120)
if which=='C':
    tube([P(X,-200+k*20,Z) for k in range(30)],R,jacket,64)
    tube([P(X,9+k*1.2,Z) for k in range(11)],lambda i:R+2.2-(.8 if i in(0,10) else 0),black,64); box(X+R-3,8,X+R+9,22,Z-7,Z+9,black,2)
if which=='E':
    r=48; cy=74; pts=[P(X,-60+k*4,Z) for k in range(int((cy-r+60)/4))]
    pts+=[P(X+r-r*math.cos(a),cy-r+r*math.sin(a),Z) for a in [math.pi/2*k/40 for k in range(41)]]+[P(X+r+k*3,cy,Z) for k in range(1,16)]
    tube(pts,R,jacket,64)
    prof=lambda i:(R+1.5+i*.16)+(1.6 if i%6<3 else 0)
    tube([P(98+k,cy,Z) for k in range(40)],prof,jacket,64)
    x0,x1=134,236; o=box(x0,cy-27,x1,cy+27,0,34,pc,2.2); o.visible_shadow=False; o.visible_diffuse=False
    for q in (cy-27,cy+24.6): box(x0+1,q,x1-1,q+2.4,1,33,pc,1).visible_shadow=False
    box(x0+36,cy-22,x0+41,cy+22,28,33,pc,1).visible_shadow=False
    box(x0+4,cy-15,x0+34,cy+15,Z-9,Z+10,jacket,6)
    for i in range(8):
        y=cy-19.95+i*5.7; ys=cy-7+i*2
        pts=[bez(P(x0+30,ys,Z),P(x0+46,ys,Z),P(x0+42,y,Z+4),P(x0+58,y,Z+4),t/20) for t in range(21)]+[P(x0+58+k*4,y,Z+4) for k in range(1,9)]
        tube(pts,2.6,wm[i]); box(x1-26,y-1.5,x1-3,y+1.5,22,35.5,gold,.5)
# --- ombre portée
if out.endswith('-ombre.png'):
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-.02)); bpy.context.object.is_shadow_catcher=True
# --- lumière : directions seulement, donc identique tout le long du câble
def sun(rx,ry,e,ang):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.angle=math.radians(ang); o=bpy.data.objects.new('s',l); o.rotation_euler=(math.radians(rx),math.radians(ry),0); sc.collection.objects.link(o)
sun(-15,-17,2.3,11)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']
tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'],sx.inputs[0])
cr=nt.nodes.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-1; nt.links.new(sx.outputs[0],mr.inputs[0]); nt.links.new(mr.outputs[0],cr.inputs[0])
e[0].position=0; e[0].color=(.55,.58,.62,1); e[1].position=1; e[1].color=(.3,.32,.36,1)
for p,c in((.24,.6),(.28,1.9),(.37,1.9),(.42,.8)):
    q=e.new(p); q.color=(c,c,c*1.02,1)
nt.links.new(cr.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.62
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=max(W,H)*S; co=bpy.data.objects.new('c',cam); co.location=P(W/2,H/2,1000); sc.collection.objects.link(co); sc.camera=co
r=sc.render; r.engine='CYCLES'; r.resolution_x=round(W*K); r.resolution_y=round(H*K); r.film_transparent=True; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; r.filepath=out
c=sc.cycles; c.samples=SPP; c.use_denoising=True; c.film_transparent_glass=True; c.max_bounces=14; c.transparent_max_bounces=16
sc.view_settings.view_transform='Standard'
try:
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices()
    for d in pr.devices: d.use=True
    c.device='GPU'
except Exception as x: print('cpu',x)
bpy.ops.render.render(write_still=True)
