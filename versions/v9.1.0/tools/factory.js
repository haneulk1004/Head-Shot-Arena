// EMBER 01. Same footprints drive rendering, spawns, pathfinding and shot tests.
function createFactory88(smelter=false){
 const district=new THREE.Group()
 district.name=smelter?'Smelter':'Arsenal' 
 const T=THREE,pi=Math.PI,tau=pi*2,clamp=T.MathUtils.clamp
 const lots=[]
 for(const [sx,sz,key] of [[-1,-1,'line'],[1,-1,'forge'],[-1,1,'wreck'],[1,1,'cool']]){
  for(const [x,z,w,d,kind] of smelter ? [[10,13,4.65,3.05,0],[27,8,6.5,5,1],[25,27,6.5,6.5,3]] : [[10.9,8.6,4.65,3.05,0],[28,10,6.5,5,1],[11,27,5.5,6.5,2],[28,28,6.5,6.5,3]]){
   lots.push({x:x*sx,z:z*sz,w,d,key:smelter?"forge":key,kind,sx,sz})
  }
 }
 // Low heat shields flank the circular casting floor. Shared by paths, shots and cover.
 if(smelter)for(const sx of [-1,1])for(const sz of [-1,1]){
  lots.push({x:7.8*sx,z:5.4*sz,w:1.85,d:.73,key:'shield',kind:4,sx,sz})
 }
 function inside(x,z,pad=0){
  for(const b of lots)if(Math.abs(x-b.x)<b.w+pad&&Math.abs(z-b.z)<b.d+pad)return true
  return false
 }
 function push(p,pad=.65){
  for(const b of lots){
   const x=p.x-b.x,z=p.z-b.z,h=b.w+pad-Math.abs(x),v=b.d+pad-Math.abs(z)
   if(h<=0||v<=0)continue
   if(h<v)p.x=b.x+(x<0?-1:1)*(b.w+pad)
   else p.z=b.z+(z<0?-1:1)*(b.d+pad)
  }
  return p
 }
 // Slab intersections work for axis-aligned shots and thin corner crossings.
 function ray(a,b,pad=0){
  const dx=b.x-a.x,dz=b.z-a.z,ix=1/(dx||1e-12),iz=1/(dz||1e-12)
  let end=1
  for(const q of lots){
   const x=q.x-a.x,z=q.z-a.z,w=q.w+pad,d=q.d+pad
   if(Math.abs(x-dx*.5)>w+Math.abs(dx)*.5||Math.abs(z-dz*.5)>d+Math.abs(dz)*.5)continue
   const l=(x-w)*ix,r=(x+w)*ix,n=(z-d)*iz,s=(z+d)*iz
   const enter=Math.max(0,Math.min(l,r),Math.min(n,s))
   if(enter<end&&enter<=Math.min(Math.max(l,r),Math.max(n,s)))end=enter
  }
  return end
 }
 function trim(a,b,pad=.62){
  const f=ray(a,b,pad)
  if(f<1)b.lerp(a,1-Math.max(0,f-.004))
  return b
 }
 const nodes=[]
 for(const b of lots)for(const i of [-1,1])for(const j of [-1,1])nodes.push(new T.Vector3(b.x+i*(b.w+.92),0,b.z+j*(b.d+.92)))
 const n=nodes.length,dist=nodes.map(a=>Float32Array.from(nodes,b=>ray(a,b,.76)===1?a.distanceTo(b):Infinity))
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j])
 let tx=Infinity,tz=Infinity
 const cost=new Float32Array(n)
 function waypoint(a,b){
  if(ray(a,b,.62)===1)return b
  if(Math.abs(tx-b.x)+Math.abs(tz-b.z)>.12){
   tx=b.x;tz=b.z;cost.fill(Infinity)
   for(let j=0;j<n;j++)if(ray(nodes[j],b,.62)===1){
    const d=nodes[j].distanceTo(b)
    for(let i=0;i<n;i++)cost[i]=Math.min(cost[i],dist[i][j]+d)
   }
  }
  let best=Infinity,goal=b
  for(let i=0;i<n;i++){
   const d=nodes[i].distanceTo(a)
   if(d<.15||cost[i]+d>=best||ray(a,nodes[i],.62)<1)continue
   best=d+cost[i];goal=nodes[i]
  }
  return goal
 }
 function spawn(p,angle,d,radius){
  for(let i=0;i<64;i++){
   const t=angle+Math.ceil(i*.5)*(i%2?1:-1)*pi/32
   const x=p.x+Math.sin(t)*d,z=p.z+Math.cos(t)*d
   if(Math.max(Math.abs(x),Math.abs(z))>43||inside(x,z,radius)||ray(p,{x,z},.63)<1)continue
   return {x,z}
  }
  return null
 }
 // Opaque procedural machinery. Bake static parts once into one draw per platform.
 const iron=smelter?0x583932:0x354155,trimCol=0x77869c,black=0x121925,steel=0xb3bfd0,bone=0xdce4eb,amber=0xf88a19,rust=0x99401c
 const cyan=0x21eaff,hot=0xff6b12,gold=0xffc544,iris=0xfa58ff
 const updates=[],beacons=[],puffs=[],v=new T.Vector3(),m=new T.Matrix4(),q=new T.Quaternion(),norm=new T.Matrix3(),col=new T.Color()
 const cube=new T.BoxGeometry(),drum=new T.CylinderGeometry(1,1,1,16),facet=new T.DodecahedronGeometry(1,0)
 const geoCache=new Map()
 function batch(parent,make){
  const pos=[],rgb=[],normal=[],glow=[]
  function part(geo,x,y,z,w,h,d,c,rx=0,ry=0,rz=0,lit=false){
   if(!geoCache.has(geo))geoCache.set(geo,geo.index?geo.toNonIndexed():geo)
   const at=geoCache.get(geo).attributes
   q.setFromEuler(new T.Euler(rx,ry,rz,'YXZ'))
   m.compose(v.set(x,y,z),q,new T.Vector3(w,h,d));norm.getNormalMatrix(m);col.setHex(c)
   for(let i=0;i<at.position.count;i++){
    v.fromBufferAttribute(at.position,i).applyMatrix4(m);pos.push(v.x,v.y,v.z)
    v.fromBufferAttribute(at.normal,i).applyMatrix3(norm).normalize();normal.push(v.x,v.y,v.z)
    rgb.push(col.r,col.g,col.b);glow.push(lit?1:0)
   }
  }
  const box=(...a)=>part(cube,...a),cyl=(...a)=>part(drum,...a),rock=(...a)=>part(facet,...a)
  const bar=(a,b,r,c,lit=false)=>{
   const A=new T.Vector3(...a),B=new T.Vector3(...b),delta=B.clone().sub(A)
   const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize()),'YXZ')
   A.lerp(B,.5);cyl(A.x,A.y,A.z,r,delta.length(),r,c,e.x,e.y,e.z,lit)
  }
  make(box,cyl,rock,bar)
  const g=new T.BufferGeometry()
  for(const [k,arr,size] of [['position',pos,3],['normal',normal,3],['color',rgb,3],['heat88',glow,1]])g.setAttribute(k,new T.Float32BufferAttribute(arr,size))
  const mesh=new T.Mesh(g,parent.userData.paint)
  mesh.receiveShadow=true;mesh.castShadow=true;parent.add(mesh)
  return mesh
 }
 function station(b){
  const root=new T.Group()
  root.position.set(b.x,0,b.z);district.add(root);b.root=root
  const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.32,roughness:.57})
  mat.userData.cut88={value:0}
  mat.onBeforeCompile=s=>{
   s.uniforms.cut88=mat.userData.cut88;
   s.vertexShader='attribute float heat88; varying float heatV88;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nheatV88=heat88;')
   s.fragmentShader='uniform float cut88; varying float heatV88;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','if(cut88>0.5 && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>0.5)discard;outgoingLight=mix(outgoingLight,vColor.rgb*1.7,heatV88);\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );')
  }
  root.userData.paint=mat
  const {w,d,key,kind,sx,sz}=b
  const accent={line:gold,forge:hot,wreck:iris,cool:cyan}[key]
  const face=key==='cool'?0x156590:key==='line'?0xd67016:key==='forge'?0x753729:0x525261
  if(key==='shield'){
   batch(root,(B,C)=>{
    B(0,.33,0,w*2,.66,d*2,black)
    B(0,.94,0,w*2-.12,.78,d*1.48,0x24505c)
    B(0,1.38,0,w*2,.16,d*1.66,trimCol)
    for(const i of [-1,1]){
     B(i*1.36,.86,0,.34,1.42,d*2,iron)
     B(0,.92,i*.56,1.68,.14,.08,hot,0,0,0,true)
     B(i*1.36,1.6,0,.35,.06,.8,gold,0,0,0,true)
    }
   })
   return
  }
  function heads(g,x,y,z,k,turn){
   const [B,C,R]=g
   function P(a,h,l,u,j,f,c,t=0,lamp=false){
    B(x+k*(a*Math.cos(turn)+l*Math.sin(turn)),y+h*k,z+k*(l*Math.cos(turn)-a*Math.sin(turn)),u*k,j*k,f*k,c,0,turn,t,lamp)
   }
   R(x,y+1.26*k,z,1.42*k,1.27*k,1.22*k,steel,0,turn,.14)
   P(0,.95,.85,2.22,.91,.76,black)
   P(0,1.93,.64,1.54,.58,1,bone)
   P(0,2.21,.02,.75,.45,1.52,bone)
   P(0,.43,1.12,1.4,.78,.62,trimCol)
   for(let i=-2;i<=2;i++)P(i*.244,.37,1.43,.175,.61,.2,bone)
   for(const i of [-1,1]){
    P(i*.72,1.68,.97,1.26,.48,.68,bone,i*.37)
    P(i*.61,1.24,1.26,.75,.16,.14,iris,i*.26,true)
    P(i*1.09,.78,1.03,.33,.74,.54,steel,i*-.35)
    P(i*1.27,1.25,0,.36,.94,1.1,iron)
    P(i*1.44,1.27,.03,.1,.33,.56,iris,0,true)
   }
   P(0,.94,1.29,.32,.48,.27,steel)
  }
  batch(root,(B,C,R,L)=>{
   function light(x,y,z,a,h,l,c=accent){B(x,y,z,a,h,l,c,0,0,0,true)}
   function chest(x,z,k,paint=face,y=.56){
    B(x,y+.73*k,z,1.9*k,1.42*k,1.58*k,paint)
    B(x,y+1.48*k,z,2*k,.13*k,1.65*k,trimCol)
    for(const i of [-1,1]){
     B(x+i*.68*k,y+.78*k,z,.16*k,1.65*k,1.72*k,black)
     B(x,y+.72*k,z+i*.8*k,.9*k,.48*k,.075*k,iron)
    }
    light(x,y+.81*k,z+.85*k,.53*k,.1*k,.055*k)
   }
   function tank(x,z,h,r,c){
    C(x,.56+h/2,z,r,h,r,c)
    for(const i of [0,.24,.84,1])C(x,.57+i*h,z,r*1.06,.16,r*1.06,black)
    C(x,h+.63,z,.76*r,.13,.76*r,trimCol)
    C(x,h+.72,z,.54*r,.1,.54*r,black)
    C(x,h+.79,z,.4*r,.08,.4*r,accent,0,0,0,true)
   }
   B(0,.19,0,w*2,.38,d*2,black)
   B(0,.45,0,w*2-.17,.24,d*2-.17,iron)
   for(const i of [-1,1]){
    for(let x=-w+1;x<=w-.9;x+=2){
     B(x,.61,i*(d-.22),1.89,.19,.42,trimCol)
     B(x,.72,i*(d-.22),1.5,.035,.27,black)
     light(x,.75,i*(d-.22),.88,.035,.12)
    }
    for(const j of [-1,1]){
     B(i*(w-.32),.6,j*(d-.39),.62,.93,.74,black)
     B(i*(w-.32),1.05,j*(d-.39),.52,.16,.64,amber)
    }
    for(let z=-d+1;z<d-.8;z+=.6)B(i*(w-.24),.59,z,.38,.042,.31,amber,0,.43)
    B(i*(w-.3),1,0,.19,1,d*.88,iron)
    B(i*(w-.3),1.55,0,.18,.16,d*.91,amber)
   }
   if(kind===0&&key==='line'){
    B(.45,1.06,.45,7.6,.82,2.25,black)
    for(let j=-5;j<=6;j++)C(j*.58,1.48,.45,.24,1.96,.24,trimCol,pi/2)
    for(const i of [-1,1]){
     B(.46,1.46,.45+i*1.09,7.66,.25,.18,iron)
     for(let j=0;j<15;j++)B(j*.49-2.98,1.4,.45+i*1.18,.28,.24,.05,amber,0,0,.36)
    }
    C(-3.12,1.05,-.85,1.2,1.05,1.2,iron)
    C(-3.12,1.64,-.85,1,.22,1,amber)
    C(-3.12,1.8,-.85,.88,.12,.88,black)
    chest(3,-1.6,.9)
   }else if(kind===0&&key==='forge'){
    B(0,1.12,-.15,5.2,1.2,4.45,iron)
    B(0,2.4,-.6,4.75,3.6,2.92,black)
    for(const i of [-1,1]){
     B(1.97*i,2.52,.47,1.24,3.95,2.32,rust,0,0,.09*i)
     B(2.12*i,2.6,1.71,.28,3.32,.19,iron)
     light(1.8*i,2.5,1.72,.12,2,.1)
     tank(i*3.36,-1,2.1, .75,iron)
     L([i*2.2,2.53,-.9],[i*3.36,2.53,-.9],.36,black)
     L([i*3.36,2.5,-.9],[i*3.36,2.5,1.6],.36,trimCol)
     L([i*3.36,2.5,1.6],[i*3.36,.63,2.14],.32,iron)
    }
    B(0,4.07,.06,4.77,.58,2.76,trimCol)
    B(0,4.42,.06,4.04,.24,2.44,iron)
    for(let j=-4;j<=4;j++)light(j*.38,4.56,.05,.16,.07,1.4)
    B(0,2.56,1,2.66,2.14,.35,hot,0,0,0,true)
    B(0,1.56,1.91,2.75,.19,1.96,hot,.36,0,0,true)
    for(const i of [-1,1])B(i*1.41,1.64,1.87,.22,.32,2,iron,.36)
    puffs.push([b.x-1.2,4.4,b.z,1])
   }else if(kind===0&&key==='wreck'){
    heads([B,C,R],.24,.32,-.56,1.57,.45)
    for(let i=0;i<29;i++)R(Math.sin(i*1.71)*3.16,.68,Math.cos(i*1.71)*2.26,.24+(i%4)*.11,.25+i%3*.18,.38,i%3?iron:trimCol,i*.2,i*.8)
    for(let i=0;i<3;i++)L([-1,1.3,-1],[-3.8,.8,i*.54+.6],.19,i===1?rust:black)
    chest(-3.36,-1.54,.79,iron)
   }else if(kind===0&&key==='cool'){
    for(const i of [-1,1]){
     const x=i*1.97
     C(x,1.27,.48,1.88,1.45,1.88,face)
     C(x,2.06,.48,1.9,.19,1.9,trimCol)
     C(x,2.19,.48,1.69,.1,1.69,cyan,0,0,0,true)
     C(x,2.27,.48,1.54,.1,1.54,black)
     for(let j=0;j<2;j++){
      const a=x-.38+j*.76
      L([a,1.7,.1],[a,1.7,-1.82],.31,0x1694bf)
      L([a,1.7,-1.82],[a,.54,-2.39],.31,0x37afd1)
      for(const z of [-1.52,-1])L([a,1.7,z],[a,1.7,z-.15],.37,steel)
     }
    }
    puffs.push([b.x+2.2,2.38,b.z+.4,0])
   }else{
    // Service lots: loading bays, pressure vessels and auxiliary generators.
    for(const sign of [-1,1]){
     const x=sign*w*.46
     if((kind===1&&sx===1)||kind===2&&sz<0){
      tank(x,-d*.38,sign===1?3.5:2.65,1.95,face)
      tank(x,d*.39,2.2,1.51,iron)
      L([x,2.25,-2],[x,2.25,2],.42,accent)
      for(let i=-3;i<=3;i++)B(x+i*.41,.71,d-.92,.18,.32,.84,black)
     }else{
      B(x,1.72,-.84,3.92,2.28,6.74,face)
      for(let j=-5;j<=5;j++)B(x,2.86,j*.54-.84,3.72,.16,.28,iron)
      for(let i of [-1,1]){
       B(x+1.91*i,1.8,-.84,.22,2.53,6.97,black)
       B(x+1.91*i,2.96,-.84,.17,.13,6.73,trimCol)
       B(x+i*.82,1.68,2.58,1.53,1.96,.16,iron)
       light(x+i*.82,2.29,2.68,.57,.11,.1)
      }
      if(d>5){chest(x+.77,4.35,.9,trimCol);chest(x-1.16,4.2,.78,iron)}
     }
    }
    if(kind===3){
     // Overhead service crane with braced lifting beam.
     for(let i of [-1,1]){
      B(i*5.36,2.73,.4,.53,4.5,.68,amber)
      L([i*5.36,4.35,.4],[i*5.36,.7,-3.6],.22,amber)
      L([i*5.36,4.35,.4],[i*5.36,.7,4.4],.22,amber)
     }
     B(0,5,.4,11.8,.78,1.06,amber)
     B(0,5.44,.4,11.85,.18,.7,black)
     for(let i=-8;i<=8;i++)B(i*.64,5,.95,.39,.62,.07,black,0,0,.45)
     B(1.4,4.79,.4,2,1.01,1.44,iron)
     light(1.4,4.87,1.14,1.3,.22,.08,gold)
    }
   }
  })
  if(kind===0&&key==='line'){
   const arm=batch(root,(B,C)=>{
    B(.45,1.15,0,.92,2.7,.81,amber,0,0,-.39)
    B(.45,1.15,.41,.35,1.85,.1,iron,0,0,-.39)
    for(const [x,y] of [[0,0],[.92,2.37]]){
     C(x,y,0,.62,.96,.62,black,pi/2)
     C(x,y,.5,.43,.15,.43,trimCol,pi/2)
     C(x,y,.6,.26,.16,.26,amber,pi/2,0,0,true)
    }
   })
   arm.position.set(-3.12,1.9,-.85)
   const elbow=batch(root,(B,C)=>{
    B(1.26,0,0,2.62,.66,.75,amber)
    B(1.23,.35,0,1.63,.17,.42,black)
    C(2.55,0,0,.41,.92,.41,iron,pi/2)
    C(2.55,0,.53,.24,.14,.24,gold,pi/2,0,0,true)
   })
   const claw=batch(root,(B,C)=>{
    C(0,-.41,0,.21,.85,.21,trimCol)
    C(0,-.92,0,.44,.23,.44,black)
    for(const j of [-1,1])B(j*.41,-1.21,0,.14,.58,.21,amber,0,0,j*.22)
   })
   const units=[]
   for(let i=0;i<4;i++)units.push(batch(root,(...g)=>heads(g,0,0,0,.49,.27)))
   updates.push(t=>{
    const cycle=Math.sin(t*1.56)
    arm.rotation.z=cycle*.128
    elbow.position.set(-3.12+.92*Math.cos(arm.rotation.z)-2.37*Math.sin(arm.rotation.z),1.9+.92*Math.sin(arm.rotation.z)+2.37*Math.cos(arm.rotation.z),-.85)
    elbow.rotation.z=.13*cycle+.02
    claw.position.set(elbow.position.x+2.55*Math.cos(elbow.rotation.z),elbow.position.y+2.55*Math.sin(elbow.rotation.z),-.85)
    units.forEach((obj,i)=>{
     const f=(i*.25+t*.11)%1
     obj.position.set(-2.98+6.96*f,1.7,.45);obj.scale.setScalar(Math.max(.001,Math.min(1,9*f,9*(1-f))))
    })
   })
  }
  if(kind===0&&key==='cool')for(let i of [-1,1]){
   const fan=batch(root,(B,C)=>{
    for(let j=0;j<9;j++){
     const t=j*tau/9
     B(Math.sin(t)*.92,0,Math.cos(t)*.92,.38,.14,1.07,0x29839e,.12,t+.25,.09)
    }
    C(0,.1,0,.55,.23,.55,iron)
    C(0,.23,0,.36,.1,.36,cyan,0,0,0,true)
   })
   fan.position.set(i*1.97,2.4,.48)
   updates.push(t=>fan.rotation.y=t*i*1.67)
  }
  if(kind===0&&key==='forge'){
   const fire=batch(root,(B,C,R)=>{
    for(let j=-3;j<=3;j++)R(j*.32,0,0,.25,.76+(j%2)*.2,.33,j%2?gold:0xffef8c,0,0,j*.07,true)
   })
   fire.position.set(0,1.98,1.37);updates.push(t=>fire.scale.y=.94+Math.sin(12*t)*.19+Math.sin(6.7*t)*.13)
  }
  for(const i of [-1,1])beacons.push([b.x+i*(w-.32),1.32,b.z-sz*(d-.39)])
 }
 for(const b of lots)station(b)
 const lamps=new T.InstancedMesh(new T.CylinderGeometry(.16,.21,.42,8),new T.MeshBasicMaterial({color:gold}),beacons.length)
 beacons.forEach(([x,y,z],i)=>lamps.setMatrixAt(i,m.makeTranslation(x,y,z)))
 district.add(lamps)
 const mist=document.createElement('canvas');mist.width=mist.height=64
 const ctx=mist.getContext('2d'),grad=ctx.createRadialGradient(32,32,0,32,32,32)
 grad.addColorStop(0,'#fff');grad.addColorStop(.42,'#ffffff8c');grad.addColorStop(1,'#ffffff00')
 ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
 const plumeMap=new T.CanvasTexture(mist)
 for(const [x,y,z,warm] of puffs){
  for(let j=0;j<7;j++){
   const puff=new T.Sprite(new T.SpriteMaterial({map:plumeMap,color:warm?0xc7b3a7:0xb7f5ff,depthWrite:false,transparent:true}))
   district.add(puff)
   updates.push(t=>{
    const f=(t*.41+j/7)%1
    puff.position.set(x+Math.sin(t+j)*.18+f*.7,y+f*2.6,z-.65*f)
    puff.scale.setScalar(.8+f*2.8);puff.material.opacity=.31*Math.sin(f*pi)
   })
  }
 }
 // Road paint and baked contact shadows share one transparent atlas.
 const cv=document.createElement('canvas');cv.width=cv.height=2048
 const c=cv.getContext('2d');c.translate(1024,1024);c.scale(2048/90,2048/90)
 function rect(x,z,w,h,color){c.fillStyle=color;c.fillRect(x-w/2,z-h/2,w,h)}
 if(smelter){
  rect(0,0,90,90,'#48130966')
  // Grated casting channels are flush with the floor and safe to cross.
  for(const i of [-1,1]){
   for(const x of [i*5,i*36]){
    rect(x,0,1.6,86,'#150e13')
    rect(x,0,1.18,86,'#c43d0a')
    rect(x,0,.53,86,'#ffad38')
    for(let z=-43;z<43;z+=.68)rect(x,z,1.5,.23,'#311d17')
   }
   rect(0,i*24,28,2.6,'#190f18aa')
   c.fillStyle='#ffc68a';c.textAlign='center';c.font='900 1.3px sans-serif'
   c.fillText('02    /    SMELTER',0,i*24+.45)
  }
 }
 for(let s=0;s<4;s++){
  for(const i of [-1,1]){
   rect(i*3.6,-23,.1,28,'#ce995c99')
   rect(i*3.88,-23,.07,28,'#090e16aa')
  }
  rect(0,-36.7,73.5,.13,'#ffb248')
  rect(0,-42,84,.18,'#e7a640')
  for(let j=-40;j<=40;j+=2){
   rect(j,-41.65,1.1,.22,'#f6b139')
   rect(j,-39.38,.95,.08,'#c4d2e679')
  }
  for(let j=10;j<35;j+=2.2)rect(0,-j,.14,1,'#ffd78ea3')
  c.save();c.scale(1,1);c.fillStyle='#dce7f69e';c.textAlign='center';c.font='900 0.92px sans-serif'
  c.fillText(smelter?'CASTING':['ASSEMBLY','FURNACE','COOLANT','SALVAGE'][s],0,-15)
  c.restore();c.rotate(pi/2)
 }
 for(const b of lots){
  c.save();c.shadowBlur=22;c.shadowOffsetX=-12;c.shadowOffsetY=14;c.shadowColor='#000b'
  rect(b.x,b.z,b.w*2+.2,b.d*2+.2,'#070b14')
  c.restore()
 }
 const ground=new T.Mesh(new T.PlaneGeometry(90,90),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}))
 ground.rotation.x=-pi/2;ground.position.y=.008;ground.renderOrder=-3;district.add(ground)
 // Inlaid steel rings sit below enemy telegraphs.
 const center=new T.Group();district.add(center)
 function ring(r,width,color,segments=1,arc=1){
  const geo=new T.RingGeometry(r-width,r,segments===1?128:20,1,0,tau/segments*arc)
  geo.rotateX(-pi/2)
  const strip=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color}),segments)
  for(let i=0;i<segments;i++)strip.setMatrixAt(i,m.makeRotationY(tau*i/segments).setPosition(0,.024,0))
  center.add(strip);return strip
 }
 if(smelter){
  ring(9.2,.42,black,32,.94);ring(9.12,.2,gold,64,.51)
  ring(6.5,.27,trimCol,24,.93);ring(6.15,.07,hot)
  ring(5.6,1.35,0x292531,16,.92)
  ring(4.22,.16,amber,32,.46)
 }
 ring(7.9,.28,black);ring(7.51,.12,0xff9938,16,.87);ring(7.27,.06,0xffde99,16,.66)
 ring(3.79,.3,black);ring(3.43,.12,hot,8,.92);ring(1.49,.17,trimCol)
 const pulse=ring(1.21,.12,gold,6,.81)
 const emergency=new T.Color(0xff2720),idle=new T.Color(0xffad46)
 function update(now){
  const t=quietMotion.matches?0:now/1000,p=player.group.position
  for(const step of updates)step(t)
  pulse.rotation.y=t*.32
  lamps.material.color.copy(bossActive?emergency:idle).multiplyScalar(bossActive&&!quietMotion.matches?.65+.34*Math.cos(t*5):1)
  for(const b of lots){
   const hides=a=>a.z<b.z-b.d+.15&&a.z>b.z-b.d-5.3&&Math.abs(a.x-b.x)<b.w+.8
   const faded=hides(p)||(Math.abs(p.x-b.x)<26&&Math.abs(p.z-b.z)<24&&enemies.some(e=>hides(e.group.position)))
   const mat=b.root.userData.paint
   mat.userData.cut88.value=faded?1:0
  }
 }
 return {district,lots,inside,push,ray,trim,waypoint,spawn,update}
}
const zones=[createFactory88()]
let facility=zones[0],stageNumber=1,transferTicks=0
scene.add(facility.district)
function activateZone(number){
 const next=zones[number-1]??(zones[number-1]=createFactory88(true))
 scene.remove(facility.district)
 stageNumber=number
 facility=next
 scene.add(next.district)
}

// Read-only camera tour. Enter through #map, without starting a run or audio.
function openMap88(){
 document.getElementById('start-screen').style.display='none'
 const bar=document.createElement('nav')
 bar.setAttribute('aria-label','공장 구역 둘러보기')
 bar.style.cssText='position:fixed;bottom:3%;left:50%;transform:translateX(-50%);width:max-content;max-width:94vw;display:flex;flex-wrap:wrap;justify-content:center;gap:4px;background:#081019ed;padding:6px;border:1px solid #486072;z-index:9999'
 const style='display:block;font:bold clamp(12px,1vw,15px) Arial;padding:10px;margin:0;width:auto;height:auto;color:#dfeaf3;background:#1a2937;border:none;border-radius:0;text-decoration:none;box-shadow:none;cursor:pointer'
 document.body.appendChild(bar)
 const top=new THREE.OrthographicCamera(-55,55,55,-55,.1,300),fog=scene.fog
 let eye=top,last=-100,current
 function choose(button,x,z,scale){
  current=button
  for(const b of bar.querySelectorAll('button')){
   b.setAttribute('aria-pressed',String(b===button))
   b.style.background=b===button?'#aa410e':'#1a2937'
  }
  const aspect=innerWidth/innerHeight
  scene.fog=scale?fog:null
  eye=scale?camera:top
  if(scale){
   const s=scale*Math.max(1,.95/aspect)
   eye.position.set(x,17*s+1,14*s+z);eye.lookAt(x,1,z)
  }else{
   const margin=bar.offsetHeight/innerHeight+.05
   const h=48/Math.min(aspect,Math.max(.4,1-margin)),offset=margin*h
   top.left=-h*aspect;top.right=h*aspect;top.top=h;top.bottom=-h
   top.up.set(0,0,-1);top.position.set(0,110,offset);top.lookAt(0,0,offset)
  }
  eye.updateProjectionMatrix()
 }
 for(const [label,x,z,s] of [['전체 지도',0,0,0],['중앙',0,0,1],['조립 라인',-10.9,-8.6,.52],['용광로',10.9,-8.6,.52],['스컬 잔해',-10.9,8.6,.52],['냉각 시설',10.9,8.6,.52]]){
  const b=document.createElement('button');b.textContent=label;b.style.cssText=style
  b.onclick=()=>choose(b,x,z,s);bar.appendChild(b)
 }
 const a=document.createElement('a');a.href='./?play=880';a.textContent='시작 화면 ↗';a.style.cssText=style+';color:#6aeeff';bar.appendChild(a)
 bar.firstChild.click()
 window.addEventListener('resize',()=>current.click())
 function draw(now){
  requestAnimationFrame(draw)
  if(document.hidden||now-last<32)return
  last=now;foundry.update(now);facility.update(now);renderer.render(scene,eye)
 }
 requestAnimationFrame(draw)
}
