// Run with node tests/survival86.cjs. Game logic and Three.js transforms run without GPU or audio.
const html=require('fs').readFileSync(__dirname+'/../dist/index.html','utf8')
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
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const now=Date.now
let clock=now()+60000
Date.now=()=>clock
for(let n=0;n<59;n++)countSecond()
assert(!bossActive)
player.group.position.set(21,0,-22)
countSecond()
assert(bossActive&&commander)
const boss=commander, fight=boss.battle,subject=player.group.position
const here=subject.clone()
spawnBoss()
assert.equal(enemies.length,1)
function run(ticks){
 for(let j=0;j<ticks;j++){clock+=17;boss.updateAI(player)}
}
run(60+42)
assert(fight.blocked())
assert.equal(fight.state().k,0)
assert(subject.equals(here))
const yaw=boss.group.rotation.y
subject.x+=2
run(10);assert.equal(boss.group.rotation.y,yaw)
isPaused=true
const frozen=fight.state()
run(50);assert.deepEqual(fight.state(),frozen)
isPaused=false
subject.copy(here)
run(104)
assert.equal(hp,88)
assert.equal(fight.state().hits,1)
function next(){
 const prev=fight.state().serial
 for(let i=0;i<1300;i++){
  run(1)
  if(fight.state().serial!==prev)return
 }
 throw Error("boss stalled")
}
next();assert.equal(fight.state().k,1)
for(const [ratio,phase,steps] of [[.7,1,[2,3]],[.4,2,[0,2,1,3]],[.15,3,[4,2,4,3]]]){
 boss.hp=boss.maxHp*ratio
 for(const expected of steps){
  hp=100;next()
  assert.equal(fight.state().k,expected)
  assert.equal(fight.state().stage,phase)
  assert(boss.group.position.toArray().every(Number.isFinite))
 }
}
run(124);hitEnemy(boss,9999,'rifle')
assert(!bossActive&&!commander&&!fight.state().active&&!fight.blocked())
assert.equal(records.boss,1);assert.equal(drops.length,1)
assert.equal(drops[0].type,'boss_core')
clock+=18000;isPaused=false
for(let i=0;i<205;i++)simulateTick()
assert.equal(stageNumber,2)
assert.equal(player.titanLevel,1)
assert(!shells86.some(m=>m.visible))
assert.equal(drops.length,0)
for(let i=0;i<60;i++)countSecond()
assert.equal(commander,boss)
assert.notEqual(boss.battle,fight)
assert.equal(boss.battle,boss.titan91)
assert(!fight.state().active)
assert.equal(boss.battle.state().stage,0)
assert.equal(boss.battle.state().k,0)
run(111);endGame();retryRun()
assert(!bossActive&&!commander&&!fight.state().active)
assert.equal(player.titanLevel,0)
assert.equal(nextBossTimer,60)
Date.now=now
console.log('OK - timed spawn, aim lock, damage, pause, thresholds, combos, core, pool and retry')
`)
