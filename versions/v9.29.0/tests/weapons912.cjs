// node tests/weapons912.cjs
const edition=process.env.EDITION||'pc'
const html=require('fs').readFileSync(__dirname+'/../'+edition+'/index.html','utf8');globalThis.HSA929={edition}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
const location={hash:"#titan"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
ui983("skip983").onclick()
const seen=new Set()
const root=new THREE.Group(),bodyGroup=new THREE.Group(),headGroup=new THREE.Group();root.add(bodyGroup);bodyGroup.add(headGroup)
const labRig=arenaRig({group:root,bodyGroup,headGroup,preview:true})
for(let s=0;s<3;s++){
 player.titanLevel=s
 for(const key of ['knife','pistol','rifle','bomb']){
  currentWeapon=key
  labRig.select(key,s,true);labRig.strike();labTime+=90;labRig.tick(false);root.updateMatrixWorld(true);root.traverseVisible(n=>assert(n.matrixWorld.elements.every(Number.isFinite)))
  player.weaponMesh=player.rig.select(key,s,true)
  player.rig.tick(false)
  const w=weapons[key],ammo=w.ammo
  lastShotTime=0;shoot();shoot()
  assert.equal(w.ammo,ammo-1)
  player.rig.tick(false)
  if(key==='bomb'){
   assert.equal(grenades.length,1)
   const g=grenades.pop()
   assert(!player.headGroup.visible&&isHeadless)
   assert.equal(g.skullVisual.userData.sourceId,player.weaponMesh.children[0].id)
   assert.equal(g.skullVisual.wake.children.length,s+1)
   removeObject(g);isHeadless=false;player.headGroup.visible=true
  }else if(key==='knife'){
   const slash=player.bodyGroup.children.find(x=>x.children.length===4&&x.children.every(t=>t.material?.blending===THREE.AdditiveBlending))
   assert(slash.visible);assert.equal(slash.children.filter(x=>x.visible).length,s+2)
  }else{
   assert.equal(bullets.length,1)
   const b=bullets.pop()
   assert.equal(b.tier,s);assert.equal(b.damage,Math.floor(w.damage*playerStats.damageMult))
   assert(Math.abs(b.velocity.length()-(key==='rifle'?1.2:.8))<1e-6)
   assert(b.position.toArray().every(Number.isFinite))
   seen.add(b.children[0].geometry)
   scene.remove(b);bulletPool.release(b)
  }
 }
}
assert.equal(seen.size,6)
assert.equal(bulletPool.pool.length,50)
console.log('12 attack variants, ammo, rate lock, speed, damage, skull detachment and reuse OK')
playerStats.multishot=true
let checked=0
for(const key of ['pistol','rifle'])for(let s=0;s<3;s++){
 player.titanLevel=s;currentWeapon=key;weapons[key].ammo=100
 player.weaponMesh=player.rig.select(key,s,true)
 for(let n=0;n<16;n++){
  const angle=n*Math.PI/8
  const target=new THREE.Vector3(Math.sin(angle),0,Math.cos(angle))
  player.group.lookAt(player.group.position.clone().add(target))
  player.rig.tick(false);lastShotTime=0;shoot()
  assert.equal(bullets.length,3)
  for(const b of bullets.splice(0)){
   const forward=()=>new THREE.Vector3(0,0,1).applyQuaternion(b.quaternion)
   assert(forward().dot(b.velocity.clone().normalize())>.999999)
   assert(forward().dot(target)>.97)
   const shape=b.children[0].geometry
   shape.computeBoundingBox()
   assert(shape.boundingBox.max.z-shape.boundingBox.min.z<.43)
   for(let frame=0;frame<20;frame++){
    const prev=b.position.clone()
    b.course.add(b.velocity);b.life--;advanceRoundVisual(b)
    const move=b.position.clone().sub(prev).normalize()
    assert(move.dot(forward())>.999999)
    assert(move.dot(target)>.8)
    assert(Math.abs(Math.atan2(move.z,move.x)-b.headingXZ)<1e-6)
    if(frame>=11)assert(b.position.distanceTo(b.course)<1e-7)
   }
   scene.remove(b);bulletPool.release(b);checked++
  }
 }
}
console.log('Verified 3D + 2D direction and original collision line for '+checked+' rounds')
`)
