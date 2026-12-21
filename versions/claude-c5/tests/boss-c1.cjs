// Run with node tests/boss-c1.cjs. Claude C1 boss: locked laser, marked missiles, phase pressure, cleanup.
const html=require('fs').readFileSync(__dirname+'/../dist/index.html','utf8')
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop;AudioEngine.playTone=noop
startGame()
obstacles.length=0
assert.equal(firstBoss,60)
let time=1e6;Date.now=()=>time
const P=player.group.position,hits=[]
dealDamageToPlayer=amount=>hits.push(amount)
const liveMarks=new Set(),take0=takeMark,give0=giveMark
takeMark=()=>{const m=take0();liveMarks.add(m);return m}
giveMark=m=>{liveMarks.delete(m);give0(m)}
function arena(phase2){
 for(const e of enemies.splice(0))releaseEnemy(e)
 P.set(0,0,0);hits.length=0
 const boss=acquireEnemy('boss',0,-10);enemies.push(boss)
 if(phase2){boss.isPhase2=true;boss.speed=.055}
 return boss
}
function step(boss){time+=1000/60;camera.position.set(P.x,17*camFar,P.z+14*camFar);camera.lookAt(P);boss.updateAI(player);updateBossProjectiles()}
// Run one attack cycle. The boss is placed at distance d when it starts aiming.
// strafe is the player's sideways speed from the lock onwards (0 = standing still).
function cycle({phase2=false,d=10,strafe=0,wall=false}={}){
 const boss=arena(phase2)
 let ticks=0,yawLock=null,yawFire=null,stage='',safeX=0
 while(boss.bp?.state!=='aim'){step(boss);ticks++}
 boss.group.position.set(0,0,-d);P.set(0,0,0)
 if(wall)obstacles.push({type:'wall',position:{x:0,z:-d/2},rotation:{y:0}})
 for(let n=0;n<600;n++){
  step(boss);ticks++
  const s=boss.bp
  if(s.state==='lock'&&s.t===1)yawLock=s.dirs[0]
  if(s.state==='fire'&&s.t===1)yawFire=s.dirs[0]
  // Dodge like a player: at the lock, head for the nearest safe spot beside the marked lines,
  // hold there through the shot, then keep strafing through the missile salvo.
  if(strafe&&s.state==='lock'&&s.t===1){
   const o=boss.group.position
   safeX=0
   while(s.dirs.some((yaw,i)=>onBeam(o,yaw,s.lens[i],{x:safeX,z:P.z})))safeX+=.05
   safeX+=.15
  }
  if(strafe&&(s.state==='lock'||s.state==='fire'))P.x=Math.min(safeX,P.x+strafe)
  else if(strafe&&(s.state==='salvo'||s.state==='rest'||stage))P.x+=strafe
  if(s.state==='rest')stage='rest'
  if(stage&&s.state==='walk'&&!bossProjectiles.length)break
 }
 obstacles.length=0
 return {boss,ticks,hits:[...hits],yawLock,yawFire}
}
// Phase 1: standing still takes the beam and every shell; strafing avoids all of it.
let r=cycle()
assert.deepEqual(r.hits,[20,15,15,15],'phase 1 standing')
assert.equal(r.yawLock,r.yawFire,'direction is fixed between lock and fire')
for(const d of [4,10,20])assert.deepEqual(cycle({d,strafe:.09}).hits,[],'phase 1 strafe at '+d)
assert.deepEqual(cycle({strafe:.045}).hits,[],'phase 1 strafe without head')
// Phase 2: three-way beam and five shells, still avoidable at every range.
r=cycle({phase2:true})
assert.deepEqual(r.hits,[18,15,15,15,15,15],'phase 2 standing')
for(const d of [4,8,12,20])assert.deepEqual(cycle({phase2:true,d,strafe:.09}).hits,[],'phase 2 strafe at '+d)
assert.deepEqual(cycle({phase2:true,d:8,strafe:.045}).hits,[],'phase 2 strafe without head')
// Phase 2 must press harder than phase 1 (standing damage per second over a full cycle).
const rate=c=>c.hits.reduce((a,b)=>a+b,0)/c.ticks*60
const p1=rate(cycle()),p2=rate(cycle({phase2:true}))
console.log('standing damage per second','phase1',p1.toFixed(1),'phase2',p2.toFixed(1))
assert(p2>p1*1.4)
// A wall between boss and player cuts the beam but not the arcing shells.
assert.deepEqual(cycle({wall:true}).hits,[15,15,15],'wall blocks the beam')
// Pause freezes the attack clock.
let boss=arena(false);for(let i=0;i<20;i++)step(boss)
const frozen=boss.bp.t;isPaused=true;step(boss);assert.equal(boss.bp.t,frozen);isPaused=false
// Killing the boss mid-salvo removes lines, shells and marks.
boss=arena(false)
while(!(boss.bp?.state==='salvo'&&boss.bp.shots===2))step(boss)
assert(bossProjectiles.some(p=>p.salvo))
hitEnemy(boss,1e6,'barrel')
assert.equal(bossProjectiles.length,0)
assert(bossLines.every(m=>!m.parent))
assert.equal(liveMarks.size,0)
// Retry after a run ends also leaves nothing behind.
isPaused=false // the boss kill opened the level-up cards
boss=arena(false)
while(!(boss.bp?.state==='lock'))step(boss)
for(let i=0;i<60;i++)step(boss)
isGameOver=true;retryRun()
assert.equal(bossProjectiles.length,0);assert(bossLines.every(m=>!m.parent));assert.equal(liveMarks.size,0)
console.log('OK - locked beam, marked shells, phase 2 pressure, walls, pause and cleanup')
`)
