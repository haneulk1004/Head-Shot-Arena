// Run with node tests/nemesis960.cjs
const html=require('fs').readFileSync(__dirname+'/../dist/index.html','utf8')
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
const location={hash:process.argv[2]||"#nemesis"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const boss=commander,ai=boss.battle,flat=flatArena(),p=player.group.position
flat.setSize(800,380)
assert.equal(stageNumber,4);assert.equal(player.titanLevel,3)
assert.equal(boss.hp,ragePractice?900:9000)
const seen=new Set()
function until(test){
 for(let i=0;i<550;i++){if(test(ai.state()))return;ai.step()}
 throw Error(JSON.stringify(ai.state()))
}
for(const r of (ragePractice?[.10]:[1,.75,.5,.25,.10])){
 boss.hp=r*9000;boss.armor914.sync()
 for(let j=0;j<5;j++){
  boss.group.position.set(0,0,-8);p.set(0,0,0);lastDamageTime=0;hp=240
  until(s=>s.locked)
  const state=ai.state();seen.add(state.k)
  flat.render(scene,camera);isPaused=true;ai.step();assert.deepEqual(ai.state(),state);isPaused=false
  until(s=>s.t===s.wind+22);assert.equal(hp,240)
  if(j%2)p.set(15,0,0)
  for(let i=0;i<22;i++)ai.step()
  flat.render(scene,camera)
  until(s=>s.serial!==state.serial)
  assert.equal(hp===240,!!(j%2),JSON.stringify(state))
 }
}
assert.equal(seen.size,4);assert.equal(ai.state().stage,4)
hitEnemy(boss,999999,'pistol');assert.equal(transferTicks,0)
assert(cut983?.evo);finish983()
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
assert(!ai.state().active)
for(let i=0;i<238;i++)tickOrbit960()
assert(orbit960.used)
p.set(0,0,0)
for(const n of [0,3,6]){
 const e=wave920('normal',0,-5,n)
 enemies.push(e);assert.equal(e.role,orbitalRoles[n/3])
 lastDamageTime=0;hp=240
 for(let j=0;j<80;j++)e.updateAI(player)
 if(!n)assert(enemyBolts.length>=2)
 else assert(hp<240)
 enemies.pop();releaseEnemy(e);assert(e.bodyGroup.visible)
}
endGame();retryRun();assert.equal(stageNumber,4)
console.log(location.hash,'4 heads, warnings, evasion, rage, orbital beam, 3 patrol types and retry OK')
`)
