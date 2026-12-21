// Run with node tests/titan91.cjs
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
const location={hash:"#titan"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const titan=commander, battle=titan.battle
assert.equal(stageNumber,2)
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
assert.equal(battle.state().stage,0)
assert.equal(stageNumber,2)
Date.now=real
console.log('Titan: phase boundaries, rage cycle, locked aim, evasion, shield, pause, death and reuse OK')
`)
