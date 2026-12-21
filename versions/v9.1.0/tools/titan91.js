// Stage 02. One reusable controller per pooled actor. All ground tests use XZ.
function moltenTitan91(enemy){
 const T=THREE,V=T.Vector3,pi=Math.PI,tau=2*pi,clamp=T.MathUtils.clamp
 const rig=enemy.hybrid,body=enemy.group,b=body.position,p=player.group.position
 function group(parent,x=0,y=0,z=0){
  const o=new T.Group();parent.add(o);o.position.set(x,y,z);return o
 }
 const socket=group(rig.trunk,0,2.84,.28),fx=group(scene)
 const forms=[group(socket),group(socket),group(socket)]
 const [cannon,press,saw]=forms
 const black=0x181d29,steel=0x8296aa,red=0xc63727,yellow=0xffb021,teal=0x138a8c,ember=0xff6416,white=0xffe294
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,20).rotateX(pi/2)
 const mats=new Map()
 function part(o,c,x,y,z,w,h,d,geo=cube){
  if(!mats.has(c))mats.set(c,c===ember||c===white?new T.MeshBasicMaterial({color:c}):new T.MeshPhongMaterial({color:c,shininess:62}))
  const m=new T.Mesh(geo,mats.get(c));o.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);return m
 }
 // Segmented furnace iris and exhaust stacks.
 part(cannon,red,0,0,0,1.82,1.82,1.6,tube)
 part(cannon,black,0,0,.76,1.65,1.65,.45,tube)
 part(cannon,ember,0,0,.99,1.21,1.21,.1,tube)
 const heart=part(cannon,white,0,0,1.05,.74,.74,.12,tube)
 const port=group(cannon,0,0,1.13),petals=[]
 for(let i=0;i<8;i++){
  const a=i*pi/4,hub=group(cannon);hub.rotation.z=a
  const leaf=group(hub,0,.74,.87);petals.push(leaf)
  part(leaf,i%2?red:black,0,0,0,.48,.44,.83)
  part(leaf,ember,0,0,.425,.32,.063,.03)
 }
 for(const side of [-1,1]){
  part(cannon,black,side*.74,.65,-.63,.35,.35,1.3,tube).rotation.x=-pi/2
  part(cannon,ember,side*.74,1.28,-.63,.3,.3,.12,tube).rotation.x=-pi/2
 }
 // Ram with telescoping chrome piston rods and a striped impact shoe.
 const shoe=group(press)
 part(press,black,0,.62,-.17,2.01,.47,1.24)
 for(const side of [-1,1]){
  part(press,yellow,side*.72,.4,0,.5,.5,1,tube).rotation.x=pi/2
  part(shoe,steel,side*.72,.19,0,.26,.26,1.36,tube).rotation.x=pi/2
 }
 part(shoe,yellow,0,-.41,.28,2.44,.86,1.66)
 part(shoe,black,0,-.87,.28,2.5,.17,1.74)
 part(shoe,ember,0,-.92,1.16,2.32,.11,.05)
 for(let i=-2;i<=2;i++)part(shoe,black,i*.43,-.41,1.12,.18,.82,.04).rotation.z=-.43
 // Vertical cutter, flanked by two stationary bearing housings.
 const rotor=group(saw,0,0,.48);rotor.rotation.y=pi/2
 part(rotor,steel,0,0,0,2.1,2.1,.17,tube)
 part(rotor,black,0,0,0,1.75,1.75,.2,tube)
 for(let i=0;i<16;i++){
  const a=i*tau/16
  part(rotor,i%2?yellow:ember,Math.sin(a)*1.08,Math.cos(a)*1.08,0,.28,.38,.21).rotation.z=.44-a
 }
 for(const side of [-1,1]){
  part(saw,teal,side*.32,0,.48,.98,.98,.39,tube).rotation.y=pi/2
  part(saw,white,side*.53,0,.48,.44,.44,.06,tube).rotation.y=pi/2
  part(saw,teal,side*.34,.22,-.31,.36,.46,1.7).rotation.x=.28
 }
 function floor(parent,geo,color,opacity,y=.07){
  const m=new T.Mesh(geo.rotateX(-pi/2),new T.MeshBasicMaterial({color,transparent:true,opacity,side:T.DoubleSide,depthWrite:false}))
  parent.add(m);m.position.y=y;m.renderOrder=4;return m
 }
 const marks=[group(fx),group(fx),group(fx)]
 const radius=2.22,half=1.65,reach=7.1,angle=55*pi/180
 const shots=[0,1,2].map(i=>{
  const ring=group(marks[0])
  floor(ring,new T.CircleGeometry(radius,48),0xff291b,.36)
  floor(ring,new T.RingGeometry(radius-.11,radius,48),0xff7535,.98,.09)
  const ball=part(marks[0],ember,0,0,0,.48,.48,.48,new T.IcosahedronGeometry(1,1))
  part(ball,white,0,0,0,1.07,.83,.88,new T.IcosahedronGeometry(1,0))
  return {ring,ball,to:new V(),from:new V(),delay:i*12}
 })
 const flashes=Array.from({length:3},()=>{
  const m=floor(fx,new T.RingGeometry(.82,1,36),0xffbd56,.86,.13)
  m.visible=false
  return m
 })
 function impact(i,where,size){
  const m=flashes[i]
  m.position.set(where.x,.13,where.z);m.visible=true
  m.userData={born:clock,size};m.scale.setScalar(size*.3);m.material.opacity=.92
  createDust(where)
 }
 const lane=marks[1]
 floor(lane,new T.PlaneGeometry(2*half,1),0xff2414,.38)
 for(const s of [-1,1])floor(lane,new T.PlaneGeometry(.11,1),0xffad50,.95,.09).position.x=s*half
 for(let i=-1;i<=1;i++)for(const s of [-1,1]){
  const stripe=floor(lane,new T.PlaneGeometry(.66,.025),0xffbc60,.92,.1)
  stripe.position.set(s*.29,.1,i*.27);stripe.rotation.y=s*-.35
 }
 // Sweep vertices are clipped to cover when the direction locks.
 const fan=marks[2],steps=56
 function sector(inner,color,opacity){
  const geo=new T.BufferGeometry(),idx=[]
  const attr=new T.BufferAttribute(new Float32Array((steps+1)*6),3)
  geo.setAttribute('position',attr)
  for(let i=0;i<steps*2;i+=2)idx.push(i,i+1,i+2,i+1,i+3,i+2)
  geo.setIndex(idx)
  const mesh=floor(fan,geo,color,opacity,inner?.1:.07);mesh.frustumCulled=false
  return {attr,inner}
 }
 const edge=part(fan,white,0,.24,0,.16,.16,1)
 const bands=[sector(0,0xff2414,.38),sector(.13,0xffad41,.98)]
 const start=new V(),axis=new V(),end=new V(),tmp=new V()
 let stage,k,t,intro,serial,hits,active=false,locked=false,spent=false,clock,yaw,wind,last,cycle,old
 const names=['용광로 캐논','유압 프레스','회전 톱날']
 function label(text){
  const v=(stage===3?'폭주':'P'+(stage+1))+' · '+names[k]+' / '+text+' '+Math.ceil(enemy.hp/enemy.maxHp*100)+'%'
  if(v!==last){resultEl('boss-name').textContent=v;last=v}
 }
 function begin(){
  const ratio=enemy.hp/enemy.maxHp
  const next=ratio<=.15?3:ratio<=.40?2:ratio<=.70?1:0
  if(next!==stage){cycle=0;stage=next;rig.overload();soundFX('overload')}
  old=k;k=stage===3?[0,1,2][cycle++%3]:stage
  wind=stage===3?48:60;serial++;t=0;spent=locked=false
  for(const m of marks)m.visible=false
  forms.forEach((f,i)=>{f.visible=i===old;f.scale.setScalar(1)})
  socket.rotation.set(0,0,0);socket.position.set(0,2.84,.28);shoe.position.y=0
  label(old!==k?'변신':'준비')
 }
 function silence(){
  active=locked=false;socket.visible=fx.visible=false;rig.head.visible=true
  rig.trunk.rotation.x=0
 }
 function enter(){
  flashes.forEach(m=>m.visible=false);edge.visible=false
  active=true;stage=k=cycle=clock=hits=serial=0;intro=60;last=''
  rig.head.visible=false;socket.visible=fx.visible=true
  begin()
 }
 function lock(){
  locked=true;start.copy(b);axis.subVectors(p,b);axis.y=0
  if(axis.lengthSq()<.001)axis.set(0,0,1)
  axis.normalize();yaw=Math.atan2(axis.x,axis.z);body.rotation.set(0,yaw,0)
  marks[k].visible=true
  if(k===0){
   shots.forEach(({to,ring,ball},i)=>{
    const side=[0,-4.9,4.9][i]
    to.set(clamp(p.x+axis.z*side,-44,44),0,clamp(p.z-axis.x*side,-44,44))
    facility.push(to,.35);ring.position.copy(to);ring.visible=true;ball.visible=false
   })
  }else if(k===1){
   end.copy(start).addScaledVector(axis,Math.min(14,b.distanceTo(p)+2))
   end.x=clamp(end.x,-44,44);end.z=clamp(end.z,-44,44)
   // Keep the path on the locked bearing even against the arena edge.
   const length=Math.min(Math.abs(axis.x)>.0001?(end.x-b.x)/axis.x:Infinity,Math.abs(axis.z)>.0001?(end.z-b.z)/axis.z:Infinity)
   end.copy(start).addScaledVector(axis,length);facility.trim(start,end,.68)
   lane.position.lerpVectors(start,end,.5);lane.rotation.y=yaw;lane.scale.z=start.distanceTo(end)
  }else{
   edge.visible=false;fan.position.copy(start)
   for(let i=0;i<=steps;i++){
    const a=yaw-angle+i*2*angle/steps,x=Math.sin(a),z=Math.cos(a)
    tmp.set(start.x+x*reach,0,start.z+z*reach)
    const r=reach*facility.ray(start,tmp)
    for(const {attr,inner} of bands){
     const lo=inner?Math.max(0,r-inner):0
     attr.setXYZ(2*i,x*lo,0,z*lo);attr.setXYZ(2*i+1,x*r,0,z*r);attr.needsUpdate=true
    }
   }
  }
  soundFX(['load882','slam','spin882'][k])
 }
 function hit(amount){
  if(spent)return
  spent=true
  const was=hp;dealDamageToPlayer(amount);if(hp<was)hits++
 }
 function step(){
  if(!active||isPaused||isGameOver)return
  clock++
  for(const m of flashes)if(m.visible){
   const f=(clock-m.userData.born)/15
   m.visible=f<1;m.scale.setScalar(m.userData.size*(.3+.7*f));m.material.opacity=Math.max(0,.92*(1-f))
  }
  fixedBossLamp.position.copy(b);fixedBossLamp.position.y+=3
  if(intro){rig.pose(clock*.06,false);body.lookAt(p);if(!--intro)resultEl('warning-msg').style.display='none';return}
  if(t<24){
   if(old!==k){
    forms.forEach((f,i)=>{f.visible=i===(t<12?old:k);f.scale.setScalar(Math.max(.06,Math.abs(t-12)/12))})
    socket.rotation.y=t*pi/12
   }
   body.lookAt(p);rig.pose(clock*.07,false);t++;return
  }
  if(t===24){
   forms[k].scale.setScalar(1);socket.rotation.y=0
   if(b.distanceTo(p)>(k===2?5.5:11.5)||facility.ray(b,p,.6)<1){
    tmp.subVectors(facility.waypoint(b,p),b).normalize()
    b.addScaledVector(tmp,Math.max(.14,playerStats.speed+.04));facility.push(b)
    body.lookAt(p);rig.pose(clock*.13,true);label('접근');return
   }
   lock()
  }
  const a=t++-24-wind,duration=[56,26,24][k],charge=clamp(1+a/wind,0,1)
  label(a<0?'조준':a<duration?'공격':'냉각')
  rig.pose(clock*.065,false,a>=0&&a<duration?.65:0)
  if(k===0){
   petals.forEach(leaf=>leaf.position.y=.68+charge*.24*(1-clamp((a-24)/25,0,1)))
   heart.scale.setScalar(.63+.18*charge)
   for(const s of shots){
    const u=a-s.delay
    if(u===0){port.getWorldPosition(s.from);soundFX('boom')}
    s.ball.visible=u>=0&&u<32
    if(s.ball.visible){
     s.ball.position.lerpVectors(s.from,s.to,u/32);s.ball.position.y+=4*Math.sin(pi*u/32)
     s.ball.rotation.x=u*.19
    }
    if(u===32){
     s.ring.visible=false;impact(s.delay/12,s.to,radius);soundFX('quake')
     if(s.to.distanceTo(p)<=radius&&facility.ray(s.to,p)===1)hit(18)
    }
   }
  }else if(k===1){
   const f=clamp(a/26,0,1)
   const slam=clamp((a-16)/10,0,1)*clamp(1-(a-26)/19,0,1)
   shoe.position.y=.3*charge*(1-f)-.48*Math.sin(pi*f)-.9*slam
   socket.position.y=2.84-.9*slam
   socket.rotation.x=.69*Math.sin(pi*f)
   if(a>=0&&a<=26){
    b.lerpVectors(start,end,f);facility.push(b)
    tmp.subVectors(p,start)
    const along=tmp.dot(axis)
    if(along>=0&&along<=start.distanceTo(end)&&Math.abs(tmp.x*axis.z-tmp.z*axis.x)<=half&&Math.abs(along-f*start.distanceTo(end))<=.8&&facility.ray(b,p)===1)hit(24)
    if(a===26){soundFX('slam');impact(0,b,half);bossPulse=10}
   }
  }else{
   rotor.rotation.z=clock*(quietMotion.matches?.035:.34)
   const f=clamp(a/24,0,1)
   socket.rotation.y=a<0?-angle*charge:a<=24?angle*(2*f-1):angle*(1-clamp((a-24)/18,0,1))
   socket.position.z=.28+Math.sin(pi*f)*.92
   edge.visible=a>=0&&a<=24
   if(a===0)soundFX('dash')
   if(a>=0&&a<=24){
    const theta=yaw+socket.rotation.y
    tmp.set(Math.sin(theta)*reach,0,Math.cos(theta)*reach).add(start)
    const len=reach*facility.ray(start,tmp)
    edge.rotation.y=theta;edge.scale.z=len
    edge.position.set(Math.sin(theta)*len*.5,.24,Math.cos(theta)*len*.5)
    tmp.subVectors(p,start)
    const bearing=Math.atan2(tmp.x*axis.z-tmp.z*axis.x,tmp.dot(axis))
    if(tmp.length()<=reach&&Math.abs(bearing)<=angle&&Math.abs(bearing-socket.rotation.y)<=.11&&facility.ray(start,p)===1)hit(22)
   }
  }
  if(a>=duration){marks[k].visible=false;locked=false}
  if(active&&a>=duration+(stage===3?28:52))begin()
 }
 silence()
 return {step,enter,silence,warm(){},blocked:()=>locked,state:()=>({active,stage,k,t,intro,serial,hits,wind,locked})}
}
