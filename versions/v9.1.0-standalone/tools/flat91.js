function flatArena(){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d'),tau=Math.PI*2
 document.getElementById('openLab').style.display=document.getElementById('open7').style.display='none'
 document.querySelector('#mast8 b').textContent='V9.1 · 2D'
 function rect(x,y,w,h,paint){c.fillStyle=paint;c.fillRect(x-w/2,y-h/2,w,h)}
 function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function ring(x,y,r,w,color){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,tau);c.stroke()}
 function glow(x,y,r,col){dot(x,y,r*1.8,col+'44');dot(x,y,r,col);dot(x,y,r*.55,'#fff4c5')}
 function robot(o){
  const me=o===player,boss=o.type==='boss',pos=o.group.position
  const color=me?'#40e8ff':({healer:'#50ed90',fast:'#ff4697',melee:'#ed962b'})[o.type]||'#ff5642'
  const q=boss?o.battle.state():null,titan=boss&&stageNumber===2
  const s=boss?2.1:me?1+player.titanLevel*.13:.9
  c.save();c.translate(pos.x,pos.z);c.scale(s,s)
  dot(.08,.16,.95,'#02071477')
  if(me)ring(0,0,1,.045,'#69edff')
  const v=new THREE.Vector3(0,0,1).applyQuaternion(o.group.quaternion)
  c.rotate(-Math.atan2(v.x,v.z))
  for(const i of [-1,1]){
   rect(i*.39,-.44,.47,.79,'#0b101c');rect(i*.39,-.44,.33,.59,'#778292')
   rect(i*.68,.02,.49,.92,'#090c17');rect(i*.68,.02,.38,.71,me?'#d2e5f4':color)
   rect(i*.68,-.15,.38,.1,'#fff6');dot(i*.68,.38,.16,'#242e42')
  }
  rect(0,0,1.06,1.21,'#101624');rect(0,0,.92,1,color)
  if(titan&&q.k===1){
   for(const i of [-1,1])rect(i*.44,.47,.19,1.09,'#bed7e3')
   rect(0,.83,1.9,.68,'#ffbd21')
   for(let i=-2;i<=2;i++){c.save();c.translate(i*.34,.83);c.rotate(.35);rect(0,0,.14,.63,'#1c1722');c.restore()}
   rect(0,1.18,1.9,.09,'#ff7330')
  }else if(titan&&q.k===2){
   c.save();c.translate(0,.44);c.rotate(q.t*.12)
   for(let i=0;i<16;i++){c.rotate(tau/16);rect(0,.8,.21,.34,'#ffbf34')}
   dot(0,0,.8,'#7292a6');dot(0,0,.61,'#162231');ring(0,0,.39,.12,'#1bc2c9');dot(0,0,.2,'#ddffff');c.restore()
  }else if(boss){
   dot(0,0,.78,'#1e1723');ring(0,0,.66,.15,titan?'#e83b22':'#abb0c3')
   if(titan){rect(0,.69,.94,.55,'#46232a');rect(0,.92,.82,.1,'#ffbb41');glow(0,0,.38,'#ff7300')}
   else{for(let i=-1;i<=1;i++)rect(i*.32,.64,.19,1.15,'#afb7c3');dot(0,0,.33,'#f63')}
  }else if(me&&!isHeadless){
   rect(0,0,.76,.86,'#1747b9');rect(0,-.17,.54,.13,'#cbeaff')
   if(currentWeapon==='bomb'){dot(0,.23,.53,'#fff');dot(-.2,.3,.14,'#202033');dot(.2,.3,.14,'#202033')}
   else{const l=currentWeapon==='pistol'?.85:1.45;rect(0,l/2+.13,.37,l,'#204678');rect(0,l/2+.11,.21,l,currentWeapon==='knife'?'#68ffff':'#e4f5ff')}
  }else{rect(0,0,.8,.65,'#212b40');rect(0,.17,.64,.14,color)}
  c.restore()
  if(!boss&&!me){rect(pos.x,pos.z-1.16,1.5,.12,'#0a0f15');rect(pos.x,pos.z-1.16,1.5*o.hp/o.maxHp,.09,color)}
 }
 const v=new THREE.Vector3()
 function render(world,cam){
  if(world!==scene||!isGameStarted)return
  scene.updateMatrixWorld(true);cam.updateMatrixWorld()
  const w=canvas.width,h=canvas.height,scale=Math.min(w/(bossActive?31:24),h/(bossActive?35:21)),p=player.group.position
  c.setTransform(1,0,0,1,0,0);rect(w/2,h/2,w,h,'#090f1a')
  c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-p.x,-p.z)
  rect(0,0,89,89,'#d76331');rect(0,0,88,88,stageNumber===2?'#392a2d':'#213044')
  for(let i=-44;i<=44;i+=2){rect(i,0,.04,88,'#11172299');rect(0,i,88,.04,'#11172299')}
  if(stageNumber===2)for(const x of [-36,-5,5,36]){
   rect(x,0,1.1,87,'#d65a24');rect(x,0,.35,87,'#ffb345')
   for(let z=-43;z<44;z+=.5)rect(x,z,1.35,.22,'#24212a')
  }
  for(const r of [3.7,7.6,8])ring(0,0,r,.1,'#daac6655')
  for(const lot of facility.lots){
   const {x,z,w:a,d,key}=lot
   rect(x+.25,z+.28,a*2,d*2,'#0b101c');rect(x,z,a*2,d*2,'#637387')
   rect(x,z,a*2-.2,d*2-.2,'#202533')
   if(key==='shield'){rect(x,z,2.9,.5,'#be6d2f');continue}
   for(const i of [-1,1]){
    rect(x,z+i*(d-.36),a*1.82,.18,'#e7a639')
    rect(x+i*(a-.5),z,.24,d*1.44,'#52647a')
    const r=Math.min(a*.38,d*.72),xx=x+i*a*.43
    dot(xx,z,r,'#485467');dot(xx,z,r*.84,'#10151d')
    glow(xx,z,r*.49,key==='forge'?'#ff6e14':'#318ac8')
   }
  }
  for(const o of obstacles){const {x,z}=o.position;dot(x,z,.63,'#180d0c');dot(x,z,.52,'#bf4533');ring(x,z,.39,.08,'#ffd081')}
  // Draw the actual ground markers from combat geometry.
  const hot=[]
  scene.traverseVisible(m=>{
   if(m.userData.flatShot)hot.push(m)
   if(!m.isMesh||!m.userData.flatMark)return
   const g=m.geometry,at=g.attributes.position,index=g.index
   c.beginPath()
   for(let i=0;i<(index?index.count:at.count);i++){
    v.fromBufferAttribute(at,index?index.getX(i):i).applyMatrix4(m.matrixWorld)
    if(i%3===0)c.moveTo(v.x,v.z);else c.lineTo(v.x,v.z)
    if(i%3===2)c.closePath()
   }
   c.globalAlpha=Math.max(.25,m.material.opacity);c.fillStyle=m.material.opacity>.7?'#ffbb64':'#ff3423';c.fill();c.globalAlpha=1
  })
  for(const o of drops)glow(o.position.x,o.position.z,.45,o.type==='boss_core'?'#af55ff':o.type==='health'?'#26f691':'#ffc141')
  for(const e of enemies)robot(e)
  robot(player)
  for(const o of hot){o.getWorldPosition(v);glow(v.x,v.z,.34,'#ff5f18')}
  for(const o of bullets)glow(o.position.x,o.position.z,.14,'#40dfff')
  for(const o of enemyBolts)glow(o.mesh.position.x,o.mesh.position.z,.23,'#ff3864')
  for(const o of grenades)glow(o.position.x,o.position.z,.53,'#c98bff')
  c.setTransform(1,0,0,1,0,0)
 }
 return {domElement:canvas,shadowMap:{},setSize(w,h){canvas.width=w;canvas.height=h},setPixelRatio(){},getContext:()=>c,render,flat:true}
}
