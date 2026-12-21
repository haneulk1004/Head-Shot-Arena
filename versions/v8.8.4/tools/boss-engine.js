// Inferno 8.8.1. Local +Y points aft, with the origin at the tip.
// Merge the armor and fins once. Five reusable slots also own their landing effects.
function inferno881(T,root,floor,circle,ring){
 const pi=Math.PI,up=new T.Vector3(0,1,0),dir=new T.Vector3(),dummy=new T.Object3D()
 const pos=[],normal=[],color=[]
 function bake(geo,c,x,y,z,turn=0,roll=0){
  const g=geo.index?geo.toNonIndexed():geo
  g.rotateZ(roll).translate(x,y,z).rotateY(turn)
  const rgb=new T.Color(c)
  for(let i=0;i<g.attributes.position.count;i++)color.push(rgb.r,rgb.g,rgb.b)
  pos.push(...g.attributes.position.array);normal.push(...g.attributes.normal.array)
 }
 function lathe(y,h,b,t,c){bake(new T.CylinderGeometry(t,b,h,12),c,0,y+h/2,0)}
 lathe(0,.73,.008,.32,0xeb3316)
 lathe(.73,.08,.32,.36,0xffab26)
 lathe(.81,.3,.36,.46,0x242939)
 lathe(1.11,1.48,.42,.42,0xff620c)
 for(const y of [1.11,1.88])lathe(y,.71,.47,.47,0x30384b)
 lathe(2.59,.15,.46,.36,0x161b23)
 lathe(2.74,.1,.36,.36,0xff7621)
 lathe(2.84,.29,.34,.43,0x272831)
 const fin=new T.Shape()
 fin.moveTo(.32,2.05);fin.lineTo(.93,2.68);fin.lineTo(1,3.12);fin.lineTo(.34,2.87);fin.closePath()
 for(let i=0;i<4;i++){
  const a=i*pi/2
  bake(new T.ExtrudeGeometry(fin,{depth:.1,bevelEnabled:false}),0xee5313,0,0,-.05,a)
  bake(new T.BoxGeometry(.105,.93,.13),0x151b28,.45,1.65,0,a)
  for(const s of [-1,1])for(const y of [1.38,1.63])
   bake(new T.BoxGeometry(.23,.078,.05),0xffb514,.09*s,y,.458,a,s*.61)
 }
 const hull=new T.BufferGeometry()
 for(const [k,a] of Object.entries({position:pos,normal,color}))hull.setAttribute(k,new T.Float32BufferAttribute(a,3))
 const paint=new T.MeshPhongMaterial({vertexColors:true,shininess:38,emissive:0x110501})
 const jet=new T.ConeGeometry(.31,1.45,9).translate(0,.725,0)
 const chunks=new T.IcosahedronGeometry(1,0)
 const reticle=new T.Group(),basic=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false})
 const red=basic(0xff1838),bar=new T.BoxGeometry(.48,.012,.044)
 for(let i=0;i<4;i++){
  const a=pi*i/2,m=new T.Mesh(new T.ConeGeometry(.11,.18,3),red)
  m.rotation.order='YXZ';m.rotation.set(pi/2,a+pi,0);m.position.set(.84*Math.sin(a),0,.84*Math.cos(a));reticle.add(m)
  if(i<2){const cross=new T.Mesh(bar,red);cross.rotation.y=a;reticle.add(cross)}
 }
 const slots=Array.from({length:5},()=>{
  const body=new T.Mesh(hull,paint),flame=new T.Mesh(jet,basic(0xff8a16,.92)),core=new T.Mesh(jet,basic(0xfffbc0))
  body.add(flame);flame.add(core);flame.position.y=3.08;core.scale.set(.61,.72,.61)
  const mark=reticle.clone(),shade=floor(circle,0x08070c,.58),ash=floor(circle,0x120e0d,.68)
  const wave=floor(ring,0xff9235,.95),blast=new T.Mesh(chunks,basic(0xffbc32))
  const dust=new T.InstancedMesh(chunks,basic(0x38323a,.56),8)
  const bits=new T.InstancedMesh(chunks,new T.MeshBasicMaterial({color:0xff8225}),14)
  dust.frustumCulled=bits.frustumCulled=false
  const all=[body,mark,shade,ash,wave,blast,dust,bits]
  for(const m of all){root.add(m);m.visible=false}
  body.name='Inferno missile';mark.name='Impact target'
  return {body,mark,shade,ash,wave,blast,dust,bits,all}
 })
 function clear(){for(const s of slots)for(const m of s.all)m.visible=false}
 function update(i,to,r,u,duration,port,fill,edge,live){
  const {body,mark,shade,ash,wave,blast,dust,bits}=slots[i],age=u-duration
  const f=Math.max(0,u/duration),pulse=quietMotion.matches?.5:.5+.5*Math.sin(u*.31)
  fill.visible=edge.visible=mark.visible=age<0&&u>=-72
  if(mark.visible){
   fill.position.copy(to);fill.position.y=.14;edge.position.copy(fill.position);mark.position.copy(to);mark.position.y=.17
   fill.scale.setScalar(r);edge.scale.setScalar(r);mark.scale.setScalar(r)
   fill.material.color.setHex(0xff0928);fill.material.opacity=.16+.12*pulse+.18*f
   edge.material.color.setHex(0xff1534);edge.material.opacity=.78+.22*pulse
  }
  if(u===-22)soundFX('salvo86')
  if(u===0)soundFX('dive881')
  body.visible=u>=-22&&age<0
  shade.visible=u>=0&&age<0
  if(body.visible){
   if(u<0){
    const j=(u+22)/22
    dir.set(0,-1,0);body.position.copy(port);body.position.y+=14*j*j+.25
    body.scale.setScalar(.28+.45*j)
   }else{
    const h=13*(1-.32*f-.68*f*f)
    dir.set(i%2?-.29:.29,1,-.14)
    body.position.copy(to).addScaledVector(dir,h);body.scale.setScalar(.83)
    shade.position.copy(to);shade.position.y=.12;shade.scale.set(.22+.37*f,.32+.46*f,1);shade.material.opacity=.14+.52*f
   }
   body.quaternion.setFromUnitVectors(up,dir.normalize());body.rotateY(.35+u*.035)
   body.children[0].scale.y=.95+.14*pulse
  }
  if(age===0){
   soundFX('quake')
   if(live&&!quietMotion.matches)bossPulse=Math.max(bossPulse,8)
  }
  wave.visible=blast.visible=age>=0&&age<23
  if(wave.visible){
   const q=age/23
   wave.position.copy(to);wave.position.y=.2;wave.scale.setScalar(r*(1-(1-q)**4));wave.material.opacity=1-q
   blast.position.copy(to);blast.position.y=.36+q*1.1;blast.scale.setScalar(r*(.45+.43*Math.sin(pi*q)))
   blast.material.color.setRGB(1,.13+.78*(1-q)**4,.03+.59*(1-q)**6);blast.material.opacity=1-q*q
  }
  ash.visible=age>=0&&age<120
  if(ash.visible){ash.position.copy(to);ash.position.y=.085;ash.scale.setScalar(r*.79);ash.material.opacity=.74*(1-age/120)}
  bits.visible=age>=0&&age<28&&!quietMotion.matches
  dust.visible=u>=0&&age<62
  for(const m of [dust,bits]){
   if(!m.visible)continue
   const smoke=m===dust
   for(let n=0;n<m.count;n++){
    const a=n*2.4+i,q=age/(smoke?62:28),v=(n%5)/5
    if(age<0){
     dummy.position.copy(body.position).addScaledVector(dir,3.45+n*.44)
     dummy.scale.setScalar(.13+n*.044)
    }else{
     const radius=smoke?.27+.68*q:(.45+v)*r*q
     dummy.position.copy(to);dummy.position.x+=radius*Math.cos(a);dummy.position.z+=radius*Math.sin(a)
     dummy.position.y=smoke?.28+(1+v*3)*q:4*q*(1-q)*(1+v*2)
     dummy.scale.setScalar(smoke?(.31+.41*q):(.14-.1*q))
     if(!smoke)dummy.scale.y*=2
    }
    dummy.rotation.set(a,u*.13,a);dummy.updateMatrix();m.setMatrixAt(n,dummy.matrix)
   }
   m.instanceMatrix.needsUpdate=true
   if(smoke)m.material.opacity=age<0?.21:.48*(1-age/62)
  }
 }
 return {clear,update,slots}
}
const arsenal86=['개틀링','캐논','블레이드','미사일','스컬']
const phases86=[[0,1],[2,3,0,1],[0,2,1,3],[4,2,4,3]]
// Local +Z is the nose. Three fixed instance buffers cover all 21 shots.
function magmaRounds883(T,effects,ports){
 const pos=[],rgb=[],temp=new T.Object3D(),tint=new T.Color()
 function add(geo,c){
  const g=geo.index?geo.toNonIndexed():geo
  pos.push(...g.attributes.position.array)
  const normals=g.attributes.normal
  for(let j=0;j<normals.count;j++){
   tint.setHex(c)
   if(c===0x584454)tint.multiplyScalar(.59+.34*normals.getY(j)+.21*normals.getX(j))
   rgb.push(tint.r,tint.g,tint.b)
  }
 }
 function lathe(start,end,r0,r1,c,span=2*Math.PI,angle=0){
  add(new T.CylinderGeometry(r1,r0,end-start,span<6?3:12,1,false,angle,span).rotateX(Math.PI/2).translate(0,0,(start+end)/2),c)
 }
 lathe(-.43,.18,.128,.185,0xff300c)
 lathe(-.45,-.345,.108,.158,0xffbd36)
 for(let j=0;j<3;j++){
  const a=j*2*Math.PI/3
  lathe(-.375,-.22,.155,.228,0x584454,1.77,a)
  lathe(-.22,.09,.228,.22,0x584454,1.77,a)
  lathe(.09,.16,.22,.19,0x93432e,1.77,a)
 }
 lathe(.16,.23,.18,.174,0xff6a0a)
 lathe(.23,.45,.174,.072,0xffc82a)
 lathe(.45,.59,.072,.001,0xffffce)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 function batch(name,g,opts,n){
  const mesh=new T.InstancedMesh(g,new T.MeshBasicMaterial(opts),n)
  mesh.name=name;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.count=0;mesh.visible=false;effects.add(mesh);return mesh
 }
 const shell=batch('Magma core',geo,{vertexColors:true},21)
 const haze={blending:T.AdditiveBlending,transparent:true,depthWrite:false}
 const plume=new T.ConeGeometry(.166,1,8).rotateX(-Math.PI/2).translate(0,0,-.5)
 const colors=[]
 for(const z of Array.from(plume.attributes.position.array).filter((_,i)=>i%3===2)){
  colors.push(1+z,.12*(1+z),.025*(1+z))
 }
 plume.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const tails=batch('Ember tails',plume,{...haze,vertexColors:true},21)
 const chips=batch('Magma impacts',new T.OctahedronGeometry(1),{},21*6)
 // Allocate the complete color buffer before reducing the active count.
 chips.count=21*6
 for(let i=0;i<chips.count;i++)chips.setColorAt(i,tint.setHex(i%3===0?0x716776:i%2?0xff6b16:0xffed85))
 chips.count=0
 const sets=[shell,tails,chips]
 const flashes=ports.map((port,i)=>{
  const m=new T.Mesh(new T.ConeGeometry(.12,.5,6).rotateX(Math.PI/2).translate(0,0,.25),new T.MeshBasicMaterial({...haze,color:0xffb42a}))
  m.visible=false;m.name='Port flare '+i;port.add(m);return m
 })
 function clear(){
  for(const m of sets){m.count=0;m.visible=false}
  for(const m of flashes)m.visible=false
 }
 function start(a){
  clear()
  for(let i=0;i<6;i++){
   const m=flashes[i],age=a%26
   if(a<0||a>56||age>=5||quietMotion.matches)continue
   m.visible=true;m.scale.setScalar((1-age/5)*(i%2?1.18:.87))
  }
 }
 function draw(ball,u){
  ball.updateMatrix();shell.setMatrixAt(shell.count++,ball.matrix)
  if(!u||quietMotion.matches)return
  temp.position.copy(ball.position);temp.quaternion.copy(ball.quaternion)
  temp.translateZ(-.38);temp.scale.set(1,1,Math.min(1.32,u*.25));temp.updateMatrix()
  tails.setMatrixAt(tails.count++,temp.matrix)
 }
 function impact(to,age,i){
  if(age<0||age>=12||quietMotion.matches)return
  const f=age/12
  for(let j=0;j<6;j++){
   const angle=i+j*2.4,r=(.18+.87*f)*(1-.13*(j%3))
   temp.position.set(to.x+Math.cos(angle)*r,1.1+Math.sin(f*Math.PI)*(.3+.13*j)-f,to.z+Math.sin(angle)*r)
   temp.rotation.set(angle,f*5,angle+f)
   temp.scale.set(.059,.22,.07).multiplyScalar(1-f);temp.updateMatrix()
   chips.setMatrixAt(chips.count++,temp.matrix)
  }
 }
 function finish(){
  for(const m of sets)if(m.count){
   m.visible=true;m.instanceMatrix.needsUpdate=true
  }
 }
 return {clear,start,draw,impact,finish}
}
// One rig per pooled boss. Training and survival share the attack clock and geometry.
function bossFight86(host=null){
 const live=!!host
 const T=THREE,V=T.Vector3,pi=Math.PI
 const enemy=host||acquireEnemy('boss',0,-4,true),body=enemy.group,rig=enemy.hybrid,p=player.group.position
 rig.head.visible=false
 const group=o=>{const g=new T.Group();o.add(g);return g}
 const socket=group(rig.trunk);socket.position.set(0,2.92,.24)
 const steel=0x445164,iron=0x191d28,red=0xb3322d,light=0xffb135,bone=0xe2dfcf
 const box=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,12)
 const mats=new Map()
 function part(o,c,x,y,z,w,h,d,round=false){
  if(!mats.has(c))mats.set(c,c===light?new T.MeshBasicMaterial({color:c}):new T.MeshPhongMaterial({color:c,shininess:54}))
  const m=new T.Mesh(round?tube:box,mats.get(c));o.add(m);m.position.set(x,y,z)
  if(round){m.rotation.x=pi/2;m.scale.set(w,d,h)}else m.scale.set(w,h,d)
  return m
 }
 const heads=arsenal86.map(()=>group(socket)),[gat,gun,blade,rack,skull]=heads
 // Mechanical assemblies share a pivot per moving part. Bake fixed details together.
 const amber=0xff7215,black=0x090a10,brass=0xb36929,scarlet=0xdf3722
 const glow=new T.MeshBasicMaterial({color:light})
 const metal=new T.MeshPhongMaterial({vertexColors:true,shininess:42})
 function solid(o,geo,c,x,y,z){
  const m=part(o,c,x,y,z,1,1,1);m.geometry=geo;return m
 }
 function bake(o){
  const vertices=[],normals=[],colors=[]
  for(const m of o.children.slice()){
   if(!m.isMesh||m.material.isMeshBasicMaterial)continue
   m.updateMatrix()
   const g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix)
   vertices.push(...g.attributes.position.array);normals.push(...g.attributes.normal.array)
   const c=m.material.color
   for(let i=0;i<g.attributes.position.count;i++)colors.push(c.r,c.g,c.b)
   o.remove(m)
  }
  if(!vertices.length)return
  const geo=new T.BufferGeometry()
  for(const [name,data] of [['position',vertices],['normal',normals],['color',colors]])geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
  const m=new T.Mesh(geo,metal);o.add(m)
 }
 function plate(o,c,points,z,d){
  const sh=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  return solid(o,new T.ExtrudeGeometry(sh,{depth:d,bevelSize:.018,bevelThickness:.018,bevelSegments:1}),c,0,0,z)
 }
 function ringPart(o,c,z,r,w,x=0,y=0){
  return solid(o,new T.TorusGeometry(r,w,6,24),c,x,y,z)
 }
 const neck=group(socket);neck.name='Inferno coupling';neck.position.y=-.53
 for(const [y,r,c] of [[0,.92,iron],[.09,.77,brass],[.15,.61,black],[.18,.43,light]])
  part(neck,c,0,y,0,r,.12,r).geometry=tube
 ringPart(neck,light,0,.405,.031,0,.135).rotation.x=pi/2
 bake(neck)
 for(const [i,g] of heads.entries()){
  g.name='Inferno '+['Gatling','Cannon','Blade','Rack','Skull'][i]
  if(i===4||i===3)continue
  part(g,iron,0,0,0,1.02,.82,.86)
  for(const s of [-1,1]){
   const cheek=group(g);cheek.position.x=.54*s
   part(cheek,red,0,0,0,.26,.75,.81)
   part(cheek,black,.14*s,0,0,.05,.43,.55)
   for(let j=-1;j<=1;j++)part(cheek,light,.17*s,0,j*.16,.03,.25,.065).rotation.x=-.3
   bake(cheek)
  }
 }
 const rotor=group(gat),ports=[]
 rotor.name='Six barrels'
 const hot=new T.MeshBasicMaterial({color:amber})
 for(let i=0;i<6;i++){
  const x=.33*Math.cos(i*pi/3),y=.33*Math.sin(i*pi/3)
  for(const [z,w,d,c] of [[1,.255,1.42,steel],[1.47,.29,.18,iron],[1.76,.26,.15,iron],[1.84,.193,.025,black]])part(rotor,c,x,y,z,w,w,d,true)
  const tip=ringPart(rotor,light,1.86,.108,.022,x,y);tip.material=hot;tip.name='Muzzle '+i
  ports.push(tip)
 }
 for(const z of [.49,1.15]){
  part(rotor,iron,0,0,z,1.08,1.08,.16,true)
  ringPart(rotor,brass,z+.08,.493,.061)
 }
 bake(rotor)
 const barrel=group(gun);barrel.name='Recoil sleeve'
 for(const [z,w,d,c] of [[.58,1.42,.78,red],[.94,1.51,.17,iron],[1.28,1.12,.65,steel],[1.46,1.29,.12,brass],[1.75,1.45,.47,iron],[1.99,1.24,.05,black]])
  part(barrel,c,0,0,z,w,w,d,true)
 for(const s of [-1,1]){
  part(barrel,scarlet,s*.667,0,.57,.19,.88,.76).rotation.z=s*.15
  for(const y of [-.21,.21])part(barrel,brass,s*.628,y,1.03,.084,.084,.12,true)
 }
 ringPart(barrel,steel,2,.685,.055)
 const bore=ringPart(barrel,light,2.025,.54,.049);bore.material=glow;bore.name='Cannon bore'
 bake(barrel)
 const blades=[],pods=[],horns=[],rockets=[]
 for(const s of [-1,1]){
  const wing=group(blade);wing.position.set(.23*s,.02,.33);blades.push(wing)
  const shape=(c,pts,z,d)=>plate(wing,c,pts.map(([x,y])=>[s*x,y]),z,d)
  shape(iron,[[0,-.26],[.41,-.22],[1.33,.6],[1.69,1.38],[.85,.76],[0,.26]],-.16,.36)
  shape(scarlet,[[.12,-.12],[.45,-.05],[1.26,.63],[1.61,1.26],[.66,.52]],.216,.07)
  shape(light,[[.34,-.23],[1.4,.55],[1.74,1.46],[1.23,.69]],.3,.055)
  part(wing,brass,0,0,.26,.35,.35,.2,true)
  part(wing,light,0,0,.37,.18,.18,.04,true)
  bake(wing)
  const pod=group(rack);pods.push(pod);pod.position.set(.56*s,.1,0)
  part(pod,red,0,0,0,1.03,1.12,1.04)
  part(pod,iron,0,0,.52,.95,1,.1)
  for(const y of [-.49,.49])part(pod,steel,0,y,0,.8,.16,1.14)
  for(let i=0;i<4;i++){
   const x=(i%2?1:-1)*.226,y=(i>>1?1:-1)*.233
   part(pod,black,x,y,.595,.423,.423,.14,true)
   ringPart(pod,brass,.68,.18,.024,x,y)
   const tip=group(pod);tip.position.set(x,y,.79)
   solid(tip,new T.ConeGeometry(.157,.34,10),amber,0,0,0).rotation.x=pi/2
   rockets[2*i+pods.length-1]=tip
  }
  for(let i=-1;i<=1;i++)part(pod,light,s*.52,i*.21,-.03,.04,.074,.53)
  bake(pod)
 }
 // The skull is one detachable assembly, including eyes, mandible and horns.
 part(skull,iron,0,.07,.06,1.29,.98,.88)
 plate(skull,bone,[[-.67,.24],[-.43,.63],[.43,.63],[.67,.24],[.52,-.24],[.31,-.45],[-.31,-.45],[-.52,-.24]],.05,.51)
 const jaw=group(skull);jaw.position.set(0,-.46,.41)
 part(jaw,iron,0,-.02,.06,.86,.28,.34)
 for(let i=-2;i<=2;i++)part(jaw,bone,.164*i,0,.21,.135,.3-.026*Math.abs(i),.19)
 bake(jaw)
 for(const s of [-1,1]){
  part(skull,black,.305*s,.034,.599,.51,.25,.13).rotation.z=s*.32
  part(skull,light,.305*s,.037,.673,.337,.098,.055).rotation.z=s*.32
  part(skull,bone,.32*s,.245,.68,.609,.137,.16).rotation.z=.32*s
  part(skull,red,.654*s,-.08,.04,.169,.48,.61)
  part(skull,bone,.479*s,-.21,.561,.228,.23,.21).rotation.z=-s*.39
  const horn=group(skull);horns.push(horn);horn.position.set(.5*s,.39,.04)
  for(const [x,y,r1,r2,h,a,c] of [[.1,.09,.203,.17,.36,-.85,brass],[.24,.32,.17,.108,.33,-.32,red],[.248,.6,.11,.002,.31,.31,amber]])
   solid(horn,new T.CylinderGeometry(r2,r1,h,7),c,x*s,y,0).rotation.z=a*s
  bake(horn)
 }
 solid(skull,new T.ConeGeometry(.124,.22,3),black,0,-.158,.596)
 for(const g of heads)bake(g)
 for(const g of heads)for(const m of g.children)m.userData.base=m.position.clone()
 const core=part(rig.trunk,light,0,1.73,.55,.6,.6,.18,true)
 const armor=[-1,1].map(s=>part(rig.trunk,red,s*.22,1.74,.69,.43,.69,.22))
 const effects=group(scene)
 const plane=new T.PlaneGeometry(),circle=new T.CircleGeometry(1,48),ring=new T.RingGeometry(.93,1,48)
 function floor(geo,color,opacity){
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}))
  m.rotation.x=-pi/2;effects.add(m);return m
 }
 const magma=magmaRounds883(T,effects,ports)
 const marks=Array.from({length:21},()=>({
   lane:floor(plane,0xff643c,.44),fill:floor(circle,0xff4324,.26),edge:floor(ring,0xffb451,.94),
   ball:group(effects)
 }))
 const missiles=inferno881(T,effects,floor,circle,ring)
 const safe= floor(ring,0x56ffe8,.95);safe.scale.setScalar(1.06)
 const start=new V(0,0,-4),target=new V(),axis=new V(),dest=new V(),tmp=new V(),port=new V()
 let k=0,t=0,stage=0,idx=0,manual=-1,hits=0,avoid=0,damaged=false,total=0,paths=[],serial=0
 const wind=[60,66,72,72,69],length=[113,88,50,95,80]
 safe.visible=!live
 const flare=part(socket,light,0,0,2,.32,.32,.45,true)
 const arc=floor(ring,0xffd994,.85)
 const shock=Array.from({length:5},()=>floor(ring,0xff9137,.8))
 const vapor=Array.from({length:2},()=>part(socket,light,0,0,0,.08,.08,.7,true))
 let intro=0,active=false,phaseSeen=-1,heat=0,label='',protectedLane=false
 const visual=group(effects)
 const sparks=Array.from({length:10},()=>part(visual,light,0,0,0,.044,.044,.24))
 const trail=Array.from({length:9},(_,i)=>{
  const m=new T.Mesh(new T.SphereGeometry(1,6,4),new T.MeshBasicMaterial({color:i<3?0xffdb61:0xff6014,transparent:true,depthWrite:false,opacity:.62-i*.06}))
  visual.add(m);return m
 })
 const cuts=[0,1].map(()=>floor(plane,0xff8525,.8))
 const sweep=floor(new T.RingGeometry(.82,1,36,1,0,pi*1.25),0xff9b25,.83)
 const smoke=Array.from({length:5},()=>{
  const m=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0x9d9aa1,transparent:true,depthWrite:false}))
  visual.add(m);return m
 })
 const shots=marks.map((m,i)=>{
  m.ball.name='Tracer '+i
  const shell=i<3?group(visual):null
  if(shell){
   shell.name="Cannon shell "+i
   part(shell,iron,0,0,0,.61,.61,.87,true)
   part(shell,light,0,0,-.34,.64,.64,.12,true)
   solid(shell,new T.ConeGeometry(.315,.55,10),amber,0,0,.69).rotation.x=pi/2
   const flame=solid(shell,new T.ConeGeometry(.24,1.18,8),light,0,0,-1.01);flame.rotation.x=-pi/2
   bake(shell)
  }
  return {shell,origin:new V(),aim:new V()}
 })
 const blast=Array.from({length:3},()=>{
  const m=new T.Mesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({color:amber,transparent:true,depthWrite:false}))
  visual.add(m);return m
 })
 const unit=x=>T.MathUtils.clamp(x,0,1)
 const neckPos=new V()
 function animateHeads(split,a,end){
  const charge=unit(1+a/wind[k]),cool=unit((a-end)/28)
  const spin=unit((1-split)*.25+.75*charge-cool)
  socket.rotation.y=0
  if(k===0){
   rotor.rotation.z+=.045+.41*spin
   rotor.position.z=-.58*split
   hot.color.setRGB(.26+.74*spin,.07+.24*spin,.016)
  }
  if(k===1){
   const kick=a>=0&&a<66?Math.sin(pi*unit((a%22)/14))*(1-unit((a%22)/17)):0
   barrel.position.z=-.77*split-.46*kick
   glow.color.setRGB(.31+.69*charge,.045+.48*charge*(1-cool),.018)
   gun.rotation.x=-.1*split-.09*kick
  }
  if(k===2){
   blades.forEach((m,j)=>{
    const s=j?1:-1
    m.rotation.z=s*(.91*(1-charge)+.48*cool)
    m.rotation.x=.32+unit(a/12)*.8*(1-cool)
   })
  }
  if(k===3)pods.forEach((m,j)=>m.position.x=(j?1:-1)*(.56+split*.79))
  if(k===4){
   jaw.position.y=-.46-.18*unit((a+23)/23)*(1-unit((a-67)/13))
   horns.forEach((m,j)=>m.rotation.z=(j?1:-1)*split*1.2)
  }
  if(t===16)soundFX(['spin882','load882','unfold882','servo86','jaw882'][k])
  if(k===4&&a===80)soundFX('latch882')
 }
 function finishFX(a,end){
  const sweepAge=(a-24)/21
  sweep.visible=k===2&&sweepAge>=0&&sweepAge<1
  if(sweep.visible){
   sweep.position.copy(dest);sweep.position.y=.26;sweep.scale.setScalar(3.35)
   sweep.rotation.z=body.rotation.y-pi/2-pi*1.25
   sweep.material.opacity=.82*(1-sweepAge**4)
  }
  cuts.forEach((m,j)=>{
   m.visible=k===2&&a>0&&a<74
   if(!m.visible)return
   const dist=start.distanceTo(dest)*unit(a/24)
   m.position.copy(start).addScaledVector(axis,dist*.5)
   m.position.x+=(j?1:-1)*axis.z*.69;m.position.z-=(j?1:-1)*axis.x*.69
   m.position.y=.115;m.scale.set(.117,dist,1)
   m.rotation.z=-Math.atan2(axis.x,axis.z);m.material.opacity=.93*(1-unit((a-23)/51))
  })
  neck.getWorldPosition(neckPos)
  const join=(a-80)/13
  sparks.forEach((m,i)=>{
   m.visible=k===4&&join>=0&&join<1&&!quietMotion.matches
   if(!m.visible)return
   const angle=i*pi/5,r=.77+join*1.82
   m.position.copy(neckPos);m.position.x+=r*Math.cos(angle);m.position.z+=r*Math.sin(angle)
   m.position.y+=.28+Math.sin(pi*join)*(.38+i%3*.24)
   m.lookAt(neckPos);m.scale.z=.55*(1-join)
  })
  trail.forEach((m,i)=>{
   const u=a-(i+1)*1.15
   m.visible=k===4&&u>0&&u<80&&a<80&&!quietMotion.matches
   if(!m.visible)return
   const f=Math.sin(pi*u/80)
   socket.getWorldPosition(m.position);m.position.lerp(dest,f);m.position.y+=1.55*f
   m.position.x+=.42*Math.sin(.41*u);m.position.z+=.42*Math.cos(.41*u)
   m.scale.setScalar(.35-i*.027)
  })
  smoke.forEach((m,i)=>{
   const q=(a-(k===0?end-5:74)-3*i)/30
   m.visible=k<=1&&q>=0&&q<1&&!quietMotion.matches
   if(!m.visible)return
   m.position.copy(port);m.position.y+=q*1.97;m.position.x+=Math.sin(i*4)*q*.77
   m.scale.setScalar(.16+.54*q);m.material.opacity=.41*(1-q)
  })
 }
 const hud=document.getElementById('boss-name')
 function describe(info){
  if(!live)return
  const value='P'+(stage+1)+'  /  '+arsenal86[k]+'  ·  '+info+'   '+Math.max(0,Math.ceil(enemy.hp*100/enemy.maxHp))+'%'
  if(value!==label){hud.textContent=value;label=value;document.getElementById('boss-hp-bar').style.width=Math.max(0,enemy.hp*100/enemy.maxHp)+'%'}
 }
 function silence(){
  active=false;effects.visible=false;socket.visible=false;protectedLane=false
  rig.head.visible=true;armor.forEach(m=>m.visible=false);core.visible=false
  rig.trunk.rotation.x=0;body.position.y=0
 }
 function enter(){
  active=true;stage=idx=total=serial=hits=avoid=0;phaseSeen=-1;label=''
  effects.visible=socket.visible=core.visible=true;rig.head.visible=false
  intro=60;start.copy(body.position);begin();describe('출현')
 }
 function pursue(){
  const b=body.position,d=b.distanceTo(p)
  // Never lock a distant shot from outside the view.
  if(d<=11.5&&facility.ray(b,p,.6)===1)return false
  tmp.subVectors(facility.waypoint(b,p),b).normalize()
  b.addScaledVector(tmp,Math.max(.128,playerStats.speed+.028))
  facility.push(b);body.lookAt(p);rig.pose(total*.11,true)
  describe('접근');protectedLane=false
  return true
 }
 const reset=()=>{p.set(0,0,5);body.position.copy(start);body.rotation.set(0,0,0)}
 function begin(){
  if(live){
   const ratio=enemy.hp/enemy.maxHp
   const next=ratio<=.15?3:ratio<=.4?2:ratio<=.7?1:0
   if(next>stage){stage=next;idx=0;enemy.hybrid.overload();soundFX('overload')}
   heat=0;protectedLane=false
  }
  k=manual<0?phases86[stage][idx]:manual
  missiles.clear();magma.clear()
  for(const tip of rockets)tip.visible=true
  for(const m of visual.children)m.visible=false
  sweep.visible=false
  for(const m of cuts)m.visible=false
  heat=0;gun.rotation.x=rig.trunk.rotation.x=0
  for(const g of heads)g.scale.setScalar(.2)
  for(const m of marks.slice(0,5)){
   m.fill.material.color.setHex(0xff4324);m.edge.material.color.setHex(0xffb451);m.edge.material.opacity=.94
  }
  t=0;damaged=false;paths=[];serial++
  for(const m of marks)for(const a of Object.values(m))a.visible=false
  heads.forEach((g,i)=>g.visible=i===k)
  skull.position.set(0,0,0);skull.rotation.set(0,0,0)
  flare.visible=arc.visible=false
  for(const o of [...shock,...vapor])o.visible=false
  if(k!==3)soundFX('servo86')
  if(!live&&stage===3&&idx===0)soundFX('overload')
 }
 function choose(n){manual=n;stage=n===4?3:n>=2?1:0;idx=0;hits=avoid=0;reset();begin()}
 function lock(){
  if(live)start.copy(body.position)
  target.copy(p)
  axis.subVectors(target,start)
  if(axis.length()<.01)axis.set(0,0,1)
  axis.normalize()
  const theta=Math.atan2(axis.x,axis.z)
  body.rotation.set(0,theta,0)
  function add(to,r,delay,duration,line=false){
   let blocked=false
   if(live&&k===2){to.x=T.MathUtils.clamp(to.x,-MAP_LIMIT,MAP_LIMIT);to.z=T.MathUtils.clamp(to.z,-MAP_LIMIT,MAP_LIMIT)}
   if(live){
    if(k===2||k===4)facility.trim(start,to,.67)
    else if(k===0){blocked=facility.ray(start,to,.09)<1;facility.trim(start,to,.09)}
    else {
     if(k===3){to.x=T.MathUtils.clamp(to.x,-MAP_LIMIT,MAP_LIMIT);to.z=T.MathUtils.clamp(to.z,-MAP_LIMIT,MAP_LIMIT)}
     facility.push(to,.25)
    }
   }
   paths.push({to,r,delay,duration,line,blocked})
  }
  if(k===0){
   for(let j=0;j<3;j++)for(let i=-3;i<=3;i++){
    const a=theta+i*.38+(j===1?.06:0)
    add(new V(Math.sin(a)*22,0,Math.cos(a)*22).add(start),.38,j*26,58,true)
   }
  }else if(k===1||k===3){
   const count=k===1?3:manual===3?5:[1,1,3,5][stage]
   for(let i=0;i<count;i++){
    const a=(i-1)*pi/2+(k===3&&count===3?pi/4:0)
    add(i===0?target.clone():k===1?target.clone().add(new V(axis.z,0,-axis.x).multiplyScalar(i===1?3.9:-3.9)):target.clone().add(new V(4*Math.sin(a),0,4*Math.cos(a))),k===1?1.84:1.63,i*(k===1?22:12),k===1?30:36)
   }
  }else{
   dest.copy(start).addScaledVector(axis,Math.min(15,start.distanceTo(target)+1.4))
   add(dest,k===2?1.55:1.22,0,40,true)
   if(k===2)add(dest,3.35,25,20)
  }
  soundFX('jab')
 }
 function hurt(){
  if(damaged)return
  if(live&&(k===0||k===2||k===4)&&facility.ray(body.position,p)<1)return
  if(live){
   const before=hp
   dealDamageToPlayer([12,19,22,16,21][k])
   if(hp===before)return
  }else{player.rig.damage();AudioEngine.playHit()}
  damaged=true;hits++
 }
 function step(){
  total++
  if(live){
   if(!active)return
   fixedBossLamp.position.copy(body.position);fixedBossLamp.position.y+=3
   if(intro>0){
    intro--;const f=intro/60
    body.position.y=quietMotion.matches?0:7*f*f
    body.lookAt(p);rig.pose(total*.075,false,.8*(1-f))
    if(intro===0){document.getElementById("warning-msg").style.display="none";soundFX('slam');createDust(body.position);bossPulse=18}
    return
   }
   if(t===41&&pursue())return
  }else{
  const dx=+keys.d-keys.a,dz=+keys.s-keys.w
  tmp.set(dx,0,dz).normalize()
  p.addScaledVector(tmp,playerStats.speed)
  p.x=T.MathUtils.clamp(p.x,-9,9);p.z=T.MathUtils.clamp(p.z,-6,9)
  safe.position.copy(p);safe.position.y=.08
  player.group.lookAt(body.position)
  }
  t++
  const a=t-42-wind[k],end=length[k],link=manual<0&&stage>=2&&idx%2===0
  protectedLane=a>=-wind[k]&&a<end
  if(live){
   describe(t<42?'변신':a<0?'조준 고정':a<end?'공격':link?'연계 준비':'냉각')
   if(a===-wind[k])soundFX('target86')
  }
  const split=Math.max(0,1-t/42)
  const g=heads[k]
  for(const m of g.children){
   m.position.copy(m.userData.base).multiplyScalar(1+split*1.35)
   m.position.y+=split*.72
  }
  g.scale.setScalar(1-.8*split)
  rack.rotation.x=k===3?-pi/2*T.MathUtils.clamp(Math.min((a+72)/29,(87-a)/22),0,1):0
  animateHeads(split,a,end)
  rig.pose(total*.055,false,a>=0&&a<end?.24:0)
  rig.trunk.rotation.x=k===2?.44*unit((a+11)/11)*unit((42-a)/18):0
  armor.forEach((m,i)=>{
   const f=stage===3?Math.min(1,idx?1:t/37):0
   m.position.x=(i?1:-1)*(.22+1.6*f);m.position.y=1.74-1.65*f*f;m.rotation.z=f*4;m.visible=f<1
  })
  core.scale.x=core.scale.z=stage===3?.69+.12*Math.sin(total*.15):.48
  if(t<42)body.lookAt(p)
  if(live&&t===1&&stage===3&&phaseSeen!==3){phaseSeen=3;createExplosionDebris(body.position,MATS.bossArmor)}
  if(live&&t===42)body.position.y=0
  for(let j=0;j<2;j++){
   const jet=vapor[j];jet.visible=a>=end&&a<end+27
   if(jet.visible){jet.position.set(j?-.6:.6,.18,-.28);jet.rotation.x=-.88;jet.scale.y=.9*(1-(a-end)/27)}
  }
  if(heat>0)heat--
  flare.visible=heat>0
  arc.visible=k===2&&a>=24&&a<46
  if(arc.visible){arc.position.copy(dest);arc.position.y=.16;arc.scale.setScalar(3.35*Math.min(1,(a-23)/9))}

  if(t===42)lock()
  if(k===2&&a>=0){
   const f=Math.min(1,a/24)
   body.position.lerpVectors(start,dest,live||a<end?f:Math.max(0,1-(a-end)/32))
   body.rotation.y=Math.atan2(axis.x,axis.z)+2*pi*T.MathUtils.clamp((a-24)/21,0,1)
   if(a===0)soundFX('blade86')
   if(a===25)soundFX('cross')
   if(a<25&&p.distanceTo(body.position)<1.55 || a>=25&&a<=45&&p.distanceTo(dest)<3.35)hurt()
  }
  socket.updateWorldMatrix(true,false)
  if(k===4&&a>=0&&a<=80){
   if(a===0)soundFX('skull86')
   if(a===40)soundFX('cross')
   const f=Math.sin(pi*a/80)
   socket.getWorldPosition(tmp);tmp.lerp(dest,f);tmp.y+=1.55*f
   skull.position.copy(socket.worldToLocal(tmp));skull.rotation.y=a*pi/20
   if(tmp.lerpVectors(start,dest,f).distanceTo(p)<1.22)hurt()
  }
  if(k===0||k===1){
   port.set(0,0,k===0?1.86:2.025)
   const pivot=k===0?rotor:barrel
   pivot.updateWorldMatrix(true,false);pivot.localToWorld(port)
  }
  finishFX(a,end)
  if(k===0)magma.start(a)
  paths.forEach(({to,r,delay,duration,line,blocked},i)=>{
   const {fill,edge,lane,ball}=marks[i],u=a-delay,f=u/duration
   if(k===3){
    const tip=rockets[i]
    tip.getWorldPosition(port)
    tip.visible=u< -22||a>=end
    missiles.update(i,to,r,u,duration,port,fill,edge,live)
    if(u===duration&&p.distanceToSquared(to)<=r*r&&(!live||facility.ray(to,p)===1))hurt()
    return
   }
   lane.visible=line&&(k===0?u<0&&(delay===0||u>=-26):a<0)
   if(lane.visible){
    const origin=k===0?port:start;lane.position.lerpVectors(origin,to,.5);lane.position.y=.07
    lane.rotation.set(-pi/2,0,-Math.atan2(to.x-origin.x,to.z-origin.z))
    lane.scale.set(2*(r+(k===0?.34:0)),Math.hypot(to.x-origin.x,to.z-origin.z),1)
    lane.material.opacity=.31+.16*Math.sin(t*.2)
   }
   fill.visible=edge.visible=!line&&u<=duration+9
   if(fill.visible){
    fill.position.copy(to);fill.position.y=.09;edge.position.copy(fill.position)
    fill.scale.setScalar(r);edge.scale.setScalar(r);fill.material.opacity=f>=1?.88:.22+.12*Math.sin(t*.2)
   }
   if(!line&&k!==2){
    const wave=shock[i];const u2=u-duration
    wave.visible=u2>=0&&u2<16
    if(wave.visible){wave.position.copy(to);wave.position.y=.18;wave.scale.setScalar(.15+r*u2/12);wave.material.opacity=1-u2/16}
   }
   const {origin,aim,shell}=shots[i]
   if(k===0&&blocked)magma.impact(to,u-duration,i)
   ball.visible=k===0&&u>=0&&f<1
   if(shell)shell.visible=k===1&&u>=0&&f<1
   if(k===1){
    const b=blast[i],q=(u-duration)/19
    b.visible=q>=0&&q<1
    if(b.visible){
     b.position.copy(to);b.position.y=.33+q
     b.scale.setScalar(r*(.36+.52*Math.sin(pi*q)))
     b.material.color.setRGB(1,.12+.82*(1-q)**4,.03+.48*(1-q)**5)
     b.material.opacity=1-q*q
    }
   }
   if(ball.visible||shell?.visible){
    if(u===0){
     if(k===0)ports[i%6].getWorldPosition(origin)
     else origin.copy(port)
     if(k===0&&i%7===0)soundFX('gatling86')
     if(k===1){
      heat=5;flare.visible=true
      flare.position.copy(socket.worldToLocal(tmp.copy(origin)));flare.position.z+=.18
      flare.scale.set(.81,1.12,.81)
      soundFX('cannon86')
     }
    }
    if(k===0){
     tmp.lerpVectors(origin,to,f);tmp.y=0
     ball.position.copy(tmp);ball.position.y=1.1+Math.max(0,1-f*5)*(origin.y-1.1)
     aim.copy(to);aim.y=f<.2?origin.y-5*(origin.y-1.1):1.1
     ball.lookAt(aim);ball.rotateZ(u*.16+i);magma.draw(ball,u)
     if(tmp.distanceTo(p)<r+.34)hurt()
    }else{
     shell.position.lerpVectors(origin,to,f);shell.position.y+=Math.sin(f*pi)*2.25
     aim.subVectors(to,origin);aim.y+=2.25*pi*Math.cos(f*pi)
     shell.lookAt(aim.add(shell.position))
    }
   }
   if(!line&&k!==2&&u===duration){soundFX(k===1?'boom':'quake');if(p.distanceTo(to)<r&&(!live||facility.ray(to,p)===1))hurt()}
  })
  if(k===0)magma.finish()
  if(a===end){if(!damaged)avoid++;soundFX('empty')}
  if(a>=end+(link?34:86)){
   if(live)idx=(idx+1)%phases86[stage].length
   else body.position.copy(start)
   if(!live&&manual<0&&++idx>=phases86[stage].length){idx=0;stage=(stage+1)%4}
   begin()
  }
 }
 if(live)silence()
 else{reset();begin()}
 function warm(){for(const m of missiles.slots[0].all)m.visible=true;effects.visible=socket.visible=true;heads.forEach(g=>g.visible=true)}
 return {step,choose,enemy,warm,enter,silence,blocked:()=>protectedLane,state:()=>({active,intro,stage,k,t,manual,hits,avoid,serial,damaged,count:paths.length,wind:wind[k],end:length[k]})}
}

// Fixed-size rupture sequence, advanced only on simulation ticks.
let commander=null,bossPulse=0,rupture=0
const burstCenter=new THREE.Vector3()
const burstGeo=new THREE.IcosahedronGeometry(1,1)
const shells86=Array.from({length:3},(_,i)=>{
 const ball=new THREE.Mesh(burstGeo,new THREE.MeshBasicMaterial({color:[0xff591a,0xffac39,0xfff0ad][i],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}))
 ball.visible=false;scene.add(ball);return ball
})
function clearBoss86(){
 commander?.battle?.silence();commander=null
 rupture=bossPulse=0
 for(const m of shells86)m.visible=false
 document.getElementById('warning-msg').style.display='none'
}
function destroyBoss86(e){
 clearBoss86()
 burstCenter.copy(e.group.position);burstCenter.y=0
 rupture=42;bossPulse=18
 soundFX('rupture86')
}
function tickBurst86(){
 if(bossPulse>0)bossPulse--
 if(!rupture)return
 const time=42-rupture--
 shells86.forEach((m,j)=>{
  const f=(time-j*10)/21
  m.visible=f>=0&&f<1
  if(!m.visible)return
  m.position.copy(burstCenter);m.position.x+=(j===0?-.85:j===1?.84:0);m.position.y=3-j+.7*f
  m.scale.setScalar(.12+(1-(1-f)**3)*(j+1.3));m.material.opacity=(1-f)*.85
  if(f===0){foundry.flash.position.copy(m.position);foundry.flash.intensity=quietMotion.matches?0:3;createDust(m.position)}
 })
}
