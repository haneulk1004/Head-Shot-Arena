// Run with node tests/titan91.cjs
const edition=process.env.EDITION||'pc'
const html=require('fs').readFileSync(__dirname+'/../'+edition+'/index.html','utf8');globalThis.HSA929={edition}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelector:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
const location={hash:process.argv[2]||"#titan"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const titan=commander, battle=titan.battle
assert.equal(stageNumber,2)
if(toolPractice){
 const tool=location.hash==='#press'?1:2
 assert.equal(battle.state().k,tool)
 const flat=flatArena();flat.setSize(1280,720)
 titan.group.position.set(0,0,-4);player.group.position.set(0,0,0)
 for(let j=0;j<232;j++){
  titan.updateAI(player)
  if(j%4===0)flat.render(scene,camera)
  assert.equal(battle.state().k,tool)
 }
 assert(battle.state().serial>=2)
 assert.equal(battle.state().hits,1)
 console.log(location.hash,'practice and flat rendering path OK')
 process.exit(0)
}
assert.equal(player.titanLevel,1)
assert.equal(battle,titan.titan91)
const real=Date.now
let now=real()+5000
Date.now=()=>now
function tick(n=1){
 while(n-->0){
  now+=17;titan.updateAI(player)
  assert(titan.group.position.toArray().every(Number.isFinite))
 }
}
function setup(){
 hp=200
 titan.group.position.set(0,0,-4)
 player.group.position.set(0,0,0)
}
function throughAttack(ratio,k,damage,dodge=false){
 setup()
 const state=battle.state()
 assert.equal(state.k,k)
 tick(state.intro+25)
 assert(battle.blocked())
 const locked=battle.state()
 titan.hp=titan.maxHp*ratio
 isPaused=true;tick(90);isPaused=false
 assert.deepEqual(battle.state(),locked)
 if(dodge)player.group.position.set(4,0,-5)
 const yaw=titan.group.rotation.y
 tick(locked.wind-1)
 assert.equal(hp,200);assert.equal(titan.group.rotation.y,yaw)
 if(k===0){
  const rounds=[0,1,2].map(i=>scene.getObjectByName('Molten Core '+i))
  const forward=new THREE.Vector3()
  assert(rounds.every(x=>x.children.length>=16&&!x.visible))
  for(let u=0;u<=56;u++){
   tick()
   for(let i=0;i<3;i++){
    const age=u-12*i, m=rounds[i]
    assert.equal(m.visible,age>=0&&age<32)
    if(m.visible){
     assert(m.position.toArray().every(Number.isFinite))
     if(age===0)assert(m.getWorldDirection(forward).y>0)
     if(age===30)assert(m.getWorldDirection(forward).y<0)
    }
   }
   if(u<32)assert.equal(hp,200)
   if(u===32)assert.equal(hp,dodge?200:182)
  }
  let scars=0;scene.traverseVisible(m=>{if(m.userData.scar911)scars++})
  assert.equal(scars,3)
 }
 if(k===1){
  assert(battle.state().extension>.24)
  tick(26)
  const die=scene.getObjectByName('Titan die'),print=scene.getObjectByName('Press fracture')
  assert(!print.visible)
  tick()
  assert(print.visible)
  scene.updateMatrixWorld(true)
  const contact=die.localToWorld(new THREE.Vector3(0,-.955,.28))
  assert(Math.abs(contact.y-.045)<.005,'die contact '+contact.y)
  assert(Math.hypot(contact.x-print.position.x,contact.z-print.position.z)<.03)
  assert(battle.state().extension<-.8)
  assert.equal(hp,dodge?200:176)
  tick(10)
  let jets=0;scene.traverseVisible(m=>{if(m.userData.mist913)jets++})
  assert(jets===8)
 }
 if(k===2){
  const spindle=scene.getObjectByName('Titan spindle')
  const phase=battle.state()
  assert(phase.heat>.9&&phase.sweep<-.9)
  tick(13)
  assert(Math.abs(battle.state().sweep)<.001)
  assert.equal(battle.state().heat,1)
  assert.equal(hp,dodge?200:178)
  const point=spindle.getWorldPosition(new THREE.Vector3())
  const size=spindle.getWorldScale(new THREE.Vector3()).y
  assert(Math.abs(point.y-1.25*size)<.01,'cutter height '+point.y)
  // the disc centre must sit on the locked cut line in front of the boss
  assert(Math.abs((point.x-titan.group.position.x)*Math.cos(yaw)-(point.z-titan.group.position.z)*Math.sin(yaw))<.05,'cut line')
  assert(point.distanceTo(titan.group.position)>4,'cut reach')
  assert(point.z>titan.group.position.z&&facility.ray(titan.group.position,point)===1)
  let traces=0;scene.traverseVisible(m=>{if(m.userData.cut913)traces++})
  assert(traces>0)
  isPaused=true;const snap=battle.state();tick(15);assert.deepEqual(battle.state(),snap);isPaused=false
  tick(12);assert(battle.state().sweep>.9)
  tick(19);assert(battle.state().heat<.3)
 }
 for(let j=0;j<180&&battle.state().serial===state.serial;j++)tick()
 assert.equal(battle.state().serial,state.serial+1)
 assert.equal(200-hp,dodge?0:damage)
 assert.equal(battle.state().hits-state.hits,dodge?0:1)
}
throughAttack(.7,0,18)
throughAttack(.4,1,24)
throughAttack(.15,2,22)
assert.equal(battle.state().stage,3)
for(const evade of [true,false]){
 throughAttack(.1,0,18,evade)
 throughAttack(.1,1,24,evade)
 throughAttack(.1,2,22,evade)
}
// After another cannon, target a lane that terminates at a shield.
throughAttack(.1,0,18,true)
titan.group.position.set(7.8,0,-2)
player.group.position.set(7.8,0,2)
tick(25);assert(battle.blocked())
player.group.position.set(7.8,0,7)
tick(75)
assert(titan.group.position.z<4.1)
assert.equal(hp,200)
hitEnemy(titan,99999,'rifle')
assert(!battle.state().active&&!battle.blocked())
assert.equal(drops.filter(x=>x.type==='boss_core').length,1)
tick(12);assert.equal(hp,200)
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
endGame();retryRun()
assert.equal(commander.battle,battle)
assert.equal(battle.state().hits,0)
scene.traverseVisible(m=>assert(!(m.userData.mist913||m.userData.bits913||m.userData.cut913||m.userData.diePrint)))
assert.equal(battle.state().heat,0)
assert.equal(battle.state().stage,0)
assert.equal(stageNumber,2)
Date.now=real
console.log('Titan: phase boundaries, rage cycle, locked aim, evasion, shield, pause, death and reuse OK')
`)
