// Run with node tests/modules87.cjs
const edition=process.env.EDITION||'pc'
globalThis.Image=class{set src(v){}decode(){return Promise.resolve()}addEventListener(){}}
const html=require('fs').readFileSync(__dirname+'/../'+edition+'/index.html','utf8');globalThis.HSA929={edition}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{setProperty:noop},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
const location={hash:"#normal"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
// The boss comes 60 seconds after the last one, or up to 30 later while the goals are unfinished.
function callBoss(){let n=0;while(!bossActive&&n<91){countSecond();n++}assert(bossActive,'no boss after 91 seconds');return n}
const rng=Math.random
Math.random=()=>.2
spawnDrop(new THREE.Vector3(12,0,0))
Math.random=rng
const item=drops[0]
callBoss()
hitEnemy(commander,99999,'rifle')
assert(cut983?.evo);finish983()
assert.equal(nextBossTimer,60)
assert.equal(resultEl('goalNote932').textContent,'보스 출현까지 60')
assert.deepEqual([level,exp,nextLevelExp],[5,188,505])
const real=Date.now
Date.now=()=>real()+10000
for(let n=2;n<=5;n++){
 assert(isPaused)
 assert.equal(resultEl('module-level').textContent,'LV. 0'+n)
 countSecond()
 const btn=upgradeSession.items[0].btn
 btn.onclick();btn.onclick();timers.pop()()
 if(n===3){assert.equal(upgradeSession.fork,"pistol");assert.equal(upgradeSession.pending,2);upgradeSession.items[1].btn.onclick();timers.pop()();assert.equal(choices970.pistol,2)}
}
assert(!isPaused&&!upgradeSession)
assert.equal(nextBossTimer,60)

Date.now=real
const first=facility
const oldBarrels=obstacles.slice()
const count=score,gun=currentWeapon,ammo=weapons.pistol.ammo
enemies.push(acquireEnemy('normal',0,6))
simulateTick();countSecond()
assert.equal(resultEl('transfer90').style.display,'block')
assert.equal(nextBossTimer,60)
assert.equal(player.titanLevel,1)
for(let i=0;i<105;i++)simulateTick()
assert.equal(resultEl('transfer90').style.display,'none')
assert.equal(stageNumber,2)
assert.equal(first.district.parent,null)
assert.equal(facility.district.parent,scene)
assert.deepEqual([score,currentWeapon,weapons.pistol.ammo,level,exp,records.boss],[count,gun,ammo,5,188,1])
assert(!enemies.length&&!drops.length&&!bullets.length&&!enemyBolts.length)
assert(oldBarrels.every(b=>!b.parent))
assert.equal(obstacles.length,6)
assert.equal(player.group.position.length(),0)

const V=THREE.Vector3,origin=new V(),f=facility
assert.equal(f.lots.length,16)
assert.equal(f.lots.filter(x=>x.key==="shield").length,4)
let triangles=0
for(const b of f.lots){
 assert(f.inside(b.x,b.z))
 b.root.traverse(m=>{
  if(!m.geometry)return
  for(const attr of Object.values(m.geometry.attributes))assert(attr.array.every(Number.isFinite))
  triangles+=m.geometry.attributes.position.count/3
 })
}
for(let i=-40;i<=40;i+=.25)for(const j of [-39,0,39]){
 assert(!f.inside(i,j,2.4)&&!f.inside(j,i,2.4))
}
for(const b of obstacles)assert(!f.inside(b.position.x,b.position.z,1.3))
let spawns=0
for(let x=-44;x<=44;x+=2)for(let z=-44;z<=44;z+=2){
 const p=f.push(new V(x,0,z))
 assert(!f.inside(p.x,p.z,.64))
 const t=Math.atan2(-p.x,-p.z)
 const b=f.spawn(p,t,11,1.9)||f.spawn(p,t,8,1.4)||f.spawn(p,t,6,1)
 assert(b,'no boss position for '+[x,z])
 assert.equal(f.ray(p,b,.6),1)
 spawns++
}
function travel(p,end){
 for(let i=0;i<1800;i++){
  if(p.distanceTo(end)<.25)return true
  const goal=f.waypoint(p,end)
  p.addScaledVector(goal.clone().sub(p).normalize(),.109)
  f.push(p)
 }
 return false
}
const pts=[origin]
for(const x of [-39,-17,0,17,39])for(const z of [-39,-18,0,18,39])pts.push(new V(x,0,z))
for(let i=0;i<pts.length;i++)for(let j=0;j<pts.length;j+=4){
 const p=pts[i].clone()
 assert(travel(p,pts[j]),'route '+pts[i].toArray()+' -> '+pts[j].toArray()+' at '+p.toArray())
}

assert(f.ray(new V(-18,0,-13),new V(-4,0,-13))<1)
assert.equal(f.ray(new V(-18,0,-8),new V(-4,0,-8)),1)
for(let i=0;i<59;i++)countSecond()
assert(!bossActive)
callBoss();assert(bossActive);assert.equal(commander.battle,commander.titan91)
hitEnemy(commander,99999,'rifle')
assert(cut983?.evo);finish983()
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
assert.equal(transferTicks,100)
for(let i=0;i<106;i++)advanceTransfer()
assert.equal(player.titanLevel,2)
assert.equal(stageNumber,3);assert.equal(transferTicks,0)
assert.equal(facility.district.name,"Substation")
callBoss()
assert.equal(commander.battle,commander.volt940);assert.equal(commander.maxHp,6000)
hitEnemy(commander,99999,"rifle")
assert(cut983?.evo);finish983()
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
for(let i=0;i<106;i++)advanceTransfer()
assert.equal(stageNumber,4);assert.equal(player.titanLevel,3);assert.equal(facility.district.name,"Robot Graveyard")
assert.equal(choices970.pistol,2)
callBoss()
assert.equal(commander.battle,commander.nem960);assert.equal(commander.maxHp,9000)
hitEnemy(commander,99999,"rifle")
assert(cut983);finish983()
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
for(let i=0;i<106;i++)advanceTransfer()
assert.equal(stageNumber,5);assert.equal(player.titanLevel,3)
callBoss()
assert.equal(commander.battle,commander.ice5);assert.equal(commander.maxHp,9000);assert.equal(commander.hybrid.stage,5)
finish983();const glacier=commander
hitEnemy(glacier,99999,"rifle");assert(bossActive&&glacier.battle.state().dying,'the last hit starts the fall')
hitEnemy(glacier,99999,"rifle");assert.equal(records.boss,4)
for(let i=0;i<400&&bossActive;i++)simulateTick()
assert(!bossActive);assert.equal(records.boss,5);if(cut983)finish983()
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
assert.equal(transferTicks,0);assert.equal(stageNumber,5);assert.equal(iceWall936.list.length,0)
callBoss();assert.equal(commander.battle,commander.ice5);assert.equal(commander.hp,9000)
endGame();retryRun()
assert.equal(stageNumber,1);assert.equal(facility,first)
assert(!f.district.parent&&first.district.parent===scene)
assert.equal(player.titanLevel,0)
assert.equal(choices970.pistol,0)
callBoss()
assert.equal(commander.battle,commander.inferno86)
assert(!commander.titan91.state().active)
console.log('OK - 5 stages, carry, retry, '+spawns+' spawns, '+triangles+' triangles')
`)
