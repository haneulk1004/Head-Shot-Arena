// Isolated arena. The survival page and its enemy pool stay unchanged.
const arsenal86=['개틀링','캐논','블레이드','미사일','스컬']
const phases86=[[0,1],[2,3,0,1],[0,2,1,3],[4,2,4,3]]
function bossFight86(){
 const T=THREE,V=T.Vector3,pi=Math.PI
 const enemy=acquireEnemy('boss',0,-4),body=enemy.group,rig=enemy.hybrid,p=player.group.position
 rig.head.visible=false
 const group=o=>{const g=new T.Group();o.add(g);return g}
 const socket=group(rig.trunk);socket.position.set(0,2.63,.34)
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
 for(const g of heads){
  part(g,iron,0,0,0,1,.78,.88)
  for(const s of [-1,1]){
   part(g,red,.53*s,0,0,.18,.66,.77)
   for(let j=-1;j<=1;j++)part(g,light,s*.62,.06, j*.17,.04,.23,.08)
  }
 }
 const rotor=group(gat)
 for(let i=0;i<6;i++){
  const x=.34*Math.cos(i*pi/3),y=.34*Math.sin(i*pi/3)
  for(const [z,w,d,c] of [[1.01,.23,1.49,steel],[1.74,.24,.15,iron],[1.823,.13,.025,light]])part(rotor,c,x,y,z,w,w,d,true)
 }
 for(const z of [.56,1.32])part(rotor,iron,0,0,z,1,1,.15,true)
 for(const [z,w,d,c] of [[.9,.84,1.25,steel],[1.24,.91,.1,light],[1.64,1,.53,red],[1.92,.79,.06,iron],[1.96,.52,.03,light]])part(gun,c,0,0,z,w,w,d,true)
 part(blade,steel,0,0,.52,1.6,.2,.26)
 for(const s of [-1,1]){
  part(blade,bone,s*.33,0,1.43,.33,.24,2.2).rotation.y=-s*.23
  part(blade,light,s*.49,0,1.45,.065,.25,2.21).rotation.y=-s*.23
  part(rack,red,s*.55,.14,.1,1,1,.92)
  for(let i=0;i<4;i++){
   const x=s*(.32+.45*(i%2)),y=-.1+.45*(i>>1)
   part(rack,iron,x,y,.59,.39,.39,.12,true);part(rack,light,x,y,.66,.22,.22,.04,true)
  }
 }
 part(skull,bone,0,.12,.25,1.25,.87,.87)
 for(const s of [-1,1]){
  part(skull,iron,s*.29,.08,.695,.46,.32,.1).rotation.z=s*.22
  part(skull,light,s*.29,.08,.76,.28,.09,.04).rotation.z=s*.22
  part(skull,bone,s*.59,.62,.12,.18,.79,.26).rotation.z=-s*.42
 }
 for(let i=-2;i<=2;i++)part(skull,bone,i*.164,-.41,.53,.126,.37,.24)
 for(const g of heads)for(const m of g.children)m.userData.base=m.position.clone()
 const core=part(rig.trunk,light,0,1.73,.55,.6,.6,.18,true)
 const armor=[-1,1].map(s=>part(rig.trunk,red,s*.22,1.74,.69,.43,.69,.22))
 const effects=group(scene)
 const plane=new T.PlaneGeometry(),circle=new T.CircleGeometry(1,48),ring=new T.RingGeometry(.93,1,48)
 function floor(geo,color,opacity){
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}))
  m.rotation.x=-pi/2;effects.add(m);return m
 }
 const marks=Array.from({length:21},()=>({
   lane:floor(plane,0xff643c,.44),fill:floor(circle,0xff4324,.26),edge:floor(ring,0xffb451,.94),
   ball:part(effects,light,0,0,0,.42,.42,1,true)
 }))
 const safe= floor(ring,0x56ffe8,.95);safe.scale.setScalar(1.06)
 const start=new V(0,0,-4),target=new V(),axis=new V(),dest=new V(),tmp=new V(),port=new V()
 let k=0,t=0,stage=0,idx=0,manual=-1,hits=0,avoid=0,damaged=false,total=0,paths=[],serial=0
 const wind=[60,66,72,84,69],length=[113,88,50,95,80]
 const reset=()=>{p.set(0,0,5);body.position.copy(start);body.rotation.set(0,0,0)}
 function begin(){
  k=manual<0?phases86[stage][idx]:manual
  t=0;damaged=false;paths=[];serial++
  for(const m of marks)for(const a of Object.values(m))a.visible=false
  heads.forEach((g,i)=>g.visible=i===k)
  skull.position.set(0,0,0);skull.rotation.set(0,0,0)
  soundFX('switch-'+['rifle','pistol','knife','rifle','bomb'][k])
  if(stage===3&&idx===0)soundFX('overload')
 }
 function choose(n){manual=n;stage=n===4?3:n>=2?1:0;idx=0;hits=avoid=0;reset();begin()}
 function lock(){
  target.copy(p)
  axis.subVectors(target,start)
  if(axis.length()<.01)axis.set(0,0,1)
  axis.normalize()
  const theta=Math.atan2(axis.x,axis.z)
  body.rotation.y=theta
  function add(to,r,delay,duration,line=false){
   paths.push({to,r,delay,duration,line})
  }
  if(k===0){
   for(let j=0;j<3;j++)for(let i=-3;i<=3;i++){
    const a=theta+i*.38+(j===1?.06:0)
    add(new V(Math.sin(a)*22,0,Math.cos(a)*22).add(start),.38,j*26,58,true)
   }
  }else if(k===1||k===3){
   const count=k===1?3:5
   for(let i=0;i<count;i++){
    const a=(i-1)*pi/2
    add(i===0?target.clone():k===1?target.clone().add(new V(axis.z,0,-axis.x).multiplyScalar(i===1?3.9:-3.9)):target.clone().add(new V(4*Math.sin(a),0,4*Math.cos(a))),k===1?1.84:1.63,i*(k===1?22:12),k===1?30:35)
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
  damaged=true;hits++;player.rig.damage();AudioEngine.playHit()
 }
 function step(){
  total++;t++
  const dx=+keys.d-keys.a,dz=+keys.s-keys.w
  tmp.set(dx,0,dz).normalize()
  p.addScaledVector(tmp,playerStats.speed)
  p.x=T.MathUtils.clamp(p.x,-9,9);p.z=T.MathUtils.clamp(p.z,-6,9)
  safe.position.copy(p);safe.position.y=.08
  player.group.lookAt(body.position)
  const a=t-42-wind[k],end=length[k],link=manual<0&&stage>=2&&idx%2===0
  const split=Math.max(0,1-t/42)
  const g=heads[k]
  for(const m of g.children){
   m.position.copy(m.userData.base).multiplyScalar(1+split*1.35)
   m.position.y+=split*.72
  }
  g.scale.setScalar(1-.8*split)
  socket.rotation.y=split*split*pi
  rotor.rotation.z+=k===0?(a>=0&&a<end?.41:.07):0
  rig.pose(total*.055,false,a>=0&&a<end?.55:0)
  armor.forEach((m,i)=>{
   const f=stage===3?Math.min(1,idx?1:t/37):0
   m.position.x=(i?1:-1)*(.22+1.6*f);m.position.y=1.74-1.65*f*f;m.rotation.z=f*4;m.visible=f<1
  })
  core.scale.x=core.scale.z=stage===3?.69+.12*Math.sin(total*.15):.48
  if(t<42)body.lookAt(p)
  if(t===42)lock()
  if(k===2&&a>=0){
   const f=Math.min(1,a/24)
   body.position.lerpVectors(start,dest,a<end?f:Math.max(0,1-(a-end)/32))
   body.rotation.y=Math.atan2(axis.x,axis.z)+2*pi*T.MathUtils.clamp((a-24)/21,0,1)
   if(a===0)soundFX('dash')
   if(a===25)soundFX('cross')
   if(a<25&&p.distanceTo(body.position)<1.55 || a>=25&&a<=45&&p.distanceTo(dest)<3.35)hurt()
  }
  socket.updateWorldMatrix(true,false)
  if(k===4&&a>=0&&a<=80){
   if(a===0)AudioEngine.playThrow()
   if(a===40)soundFX('cross')
   const f=Math.sin(pi*a/80)
   socket.getWorldPosition(tmp);tmp.lerp(dest,f);tmp.y+=1.35*f
   skull.position.copy(socket.worldToLocal(tmp));skull.rotation.y=f*4*pi
   if(tmp.lerpVectors(start,dest,f).distanceTo(p)<1.22)hurt()
  }
  if(k===0||k===1||k===3){port.set(0,0,k===3?.7:1.85);socket.localToWorld(port)}
  paths.forEach(({to,r,delay,duration,line},i)=>{
   const {fill,edge,lane,ball}=marks[i],u=a-delay,f=u/duration
   lane.visible=line&&(k===0?u<0&&(delay===0||u>=-26):a<0)
   if(lane.visible){
    const origin=k===0?port:start;lane.position.lerpVectors(origin,to,.5);lane.position.y=.07
    lane.rotation.set(-pi/2,0,-Math.atan2(to.x-origin.x,to.z-origin.z))
    lane.scale.set(2*r,Math.hypot(to.x-origin.x,to.z-origin.z),1)
    lane.material.opacity=.31+.16*Math.sin(t*.2)
   }
   fill.visible=edge.visible=!line&&u<=duration+9
   if(fill.visible){
    fill.position.copy(to);fill.position.y=.09;edge.position.copy(fill.position)
    fill.scale.setScalar(r);edge.scale.setScalar(r);fill.material.opacity=f>=1?.88:.22+.12*Math.sin(t*.2)
   }
   ball.visible=(k===0||k===1||k===3)&&u>=0&&f<1
   if(ball.visible){
    if(!u){
     if(k===0&&i%7===0)soundFX('burst')
     if(k===1)soundFX('slam')
     if(k===3)soundFX('missile')
    }
    if(k===0){
     tmp.lerpVectors(port,to,f);tmp.y=0
     ball.position.copy(tmp);ball.position.y=1.1+Math.max(0,1-f*5)*(port.y-1.1)
     ball.lookAt(to)
     if(tmp.distanceTo(p)<r+.34)hurt()
    }else{
     ball.position.lerpVectors(port,to,f);ball.position.y+=Math.sin(f*pi)*(k===1?3:7)
     ball.rotation.x=pi*f;ball.rotation.y=body.rotation.y
    }
   }
   if(!line&&k!==2&&u===duration){soundFX(k===1?'boom':'quake');if(p.distanceTo(to)<r)hurt()}
  })
  if(a===end){if(!damaged)avoid++;soundFX('empty')}
  if(a>=end+(link?34:86)){
   body.position.copy(start)
   if(manual<0&&++idx>=phases86[stage].length){idx=0;stage=(stage+1)%4}
   begin()
  }
 }
 reset();begin()
 return {step,choose,enemy,state:()=>({stage,k,t,manual,hits,avoid,serial,damaged,wind:wind[k],end:length[k]})}
}
async function bootBossLab(){
 const panel=document.createElement('section')
 panel.id='raid86'
 panel.innerHTML=`<style>
 #raid86{position:fixed;inset:0;z-index:99999;pointer-events:none;color:#e0edff;font:600 clamp(12px,1vw,16px) system-ui;text-align:center;background:linear-gradient(#050e1de8,transparent 22%,transparent 74%,#050e1df7)}
 #raid86 button,#raid86 a{pointer-events:auto;cursor:pointer;font:inherit;background:#102039ea;border:1px solid #425573;border-radius:8px;color:#dae7ff;text-decoration:none;padding:.6em .9em}
 #raid86 button:hover,#raid86 button[aria-pressed=true]{background:#66f5db;color:#061729}
 #raid86 header,#raid86 nav{display:flex;align-items:center;gap:6px;justify-content:center;flex-wrap:wrap}
 #raid86 header{padding:1em 4vw;justify-content:space-between}
 #raid86 b{font:900 1.08em monospace;color:#68f6de;letter-spacing:.08em}
 #raid86 footer{position:absolute;bottom:3%;width:100%}
 #raid86 h2{font-size:1.5em;margin:0 0 .3em;color:#ffbd71}
 #raid86 p{margin:.4em 0 .8em;text-shadow:0 1px 4px black}
 #raid86 progress{width:min(340px,65vw);height:6px;accent-color:#ff874b}
 #raid86 output{font-variant-numeric:tabular-nums}
 @media(max-width:640px),(max-height:520px){#raid86 button,#raid86 a{padding:.45em}#raid86 header{padding:5px}#raid86 b{font-size:11px}#raid86 footer{bottom:5px}#raid86 h2{font-size:14px}#raid86 p{margin:3px}#raid86 nav{gap:3px}}
 </style><header><b>V8.6 / BOSS LAB</b><output>준비 중</output><div><button id="mute86">소리 켜기</button> <a href="./">생존 모드로</a></div></header>
 <h2>보스 무기 조립 중</h2><progress max="1" value="0"></progress>
 <footer><p></p><nav></nav></footer>`
 document.body.appendChild(panel)
 const el=s=>panel.querySelector(s)
 document.getElementById('start-screen').style.display='none'
 clearInterval(timerInterval)
 await loadSamples().catch(console.error)
 const fight=bossFight86()
 isGameStarted=true
 touchArea.style.pointerEvents='auto'
 let paused=false,muted=true,prev=0,acc=0
 const volume=AudioEngine.masterVol||.4
 AudioEngine.masterVol=0
 el('#mute86').onclick=()=>{
  AudioEngine.init();muted=!muted;AudioEngine.masterVol=muted?0:volume
  el('#mute86').textContent=muted?'소리 켜기':'소리 끄기'
  if(!muted)soundFX('jab')
 }
 const buttons=['전체 연계',...arsenal86,'일시정지'].map((name,i)=>{
  const btn=document.createElement('button');btn.textContent=name;el('nav').append(btn)
  btn.onclick=()=>{
   clearDirections()
   if(i===6)paused=!paused
   else{fight.choose(i-1);paused=false}
   buttons[6].textContent=paused?'계속하기':'일시정지'
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===6?paused:j===fight.state().manual+1))
   btn.blur()
  }
  return btn
 })
 buttons[0].setAttribute('aria-pressed',true)
 const tip=['탄막 사이로 이동','착탄 원 밖으로 이동','돌진 경로와 회전 범위 이탈','폭격 지점 사이로 이동','돌아오는 머리까지 옆으로 피하기']
 const mode=matchMedia('(pointer:coarse)').matches?'왼쪽 드래그':'WASD · 방향키'
 window.addEventListener('blur',clearDirections)
 function frame(now){
  requestAnimationFrame(frame)
  if(document.hidden||paused){prev=now;return}
  acc+=Math.min(100,now-(prev||now));prev=now
  while(acc>=1000/60){fight.step();acc-=1000/60}
  const {stage,k,t,manual,hits,avoid,wind,end,damaged}=fight.state(),a=t-42-wind
  const phase=t<42?'조립':a<0?'예고':a<end?'공격':'냉각'
  el('h2').textContent=arsenal86[k]+'  /  '+phase+(damaged?' · 피격':'')
  el('progress').value=t<42?t/42:a<0?1+a/wind:a<end?a/end:1
  el('output').textContent=(manual<0?'HP '+['100–70','70–40','40–15','15–0'][stage]+'%':'반복 훈련')+'　회피 '+avoid+' · 피격 '+hits
  el('p').textContent=mode+' 이동　/　'+tip[k]
  const zoom=Math.max(1,1.02/camera.aspect)
  camera.position.set(0,22*zoom,1+16*zoom);camera.lookAt(0,0,1)
  player.rig.tick(keys.w!==keys.s||keys.a!==keys.d)
  foundry.update(now);renderer.render(scene,camera)
 }
 requestAnimationFrame(frame)
}
