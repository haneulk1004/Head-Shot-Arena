// Run with node tests/volt940.cjs
const edition=process.env.EDITION||'pc'
globalThis.Image=class{set src(v){}decode(){return Promise.resolve()}addEventListener(){}}
const html=require('fs').readFileSync(__dirname+'/../'+edition+'/index.html','utf8');globalThis.HSA929={edition}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{setProperty:()=>{},removeProperty:()=>{}},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelector:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
const location={hash:process.argv[2]||"#volt"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const boss=commander, battle=boss.battle,flat=flatArena(),p=player.group.position
flat.setSize(1280,720)
assert.equal(stageNumber,3);assert.equal(player.titanLevel,2)
assert.equal(resultEl('boss-name').textContent,'볼트 레비아탄')
const seen=new Set()
function until(pred){
 for(let i=0;i<550;i++){
  if(pred(battle.state()))return
  battle.step()
 }
 throw Error(JSON.stringify(battle.state()))
}
for(const ratio of [1,.7,.4,.15]){
 if(ragePractice&&ratio!==.15)continue
 boss.hp=ratio*boss.maxHp;boss.armor914.sync()
 for(let round=0;round<4;round++){
  boss.group.position.set(0,0,-5);p.set(0,0,0);lastDamageTime=0;hp=200
  until(q=>q.locked)
  const q=battle.state()
  isPaused=true;battle.step();assert.deepEqual(battle.state(),q);isPaused=false
  flat.render(scene,camera)
  until(v=>v.t===24+q.wind)
  assert.equal(hp,200)
  if(q.k===2)assert(p.z<0)
  if(round%2)p.set(9,0,0)
  battle.step()
  flat.render(scene,camera)
  until(v=>v.serial>q.serial)
  assert.equal(200-hp,round%2?0:[15,24,20,16,22][q.k])
  seen.add(q.k)
 }
}
if(!ragePractice)assert.equal(seen.size,5)
assert.equal(battle.state().stage,3)
function meshes(){
 let count=0;scene.traverse(m=>{if(m.isMesh)count++});return count
}
const startCount=meshes(),initial=battle.state().serial,begin=performance.now()
for(let i=0;i<18000;i++){
 hp=200;lastDamageTime=0;p.set(0,0,0)
 battle.step()
 if(i%60===0)scene.updateMatrixWorld()
}
const ms=performance.now()-begin
assert(battle.state().serial-initial>90)
assert.equal(meshes(),startCount)
console.log('18000 ticks',Math.round(ms),'ms, cycles',battle.state().serial-initial,'meshes',startCount,meshes())
assert.equal(tickGrid940(),1);assert(!grid940.g.visible)
bossActive=false;hp=200;p.set(0,0,0);lastDamageTime=0
for(let i=0;i<233;i++)assert.equal(tickGrid940(),1)
assert.equal(hp,200);assert.equal(tickGrid940(),.74);assert.equal(hp,192)
p.x=5;assert.equal(tickGrid940(),1);bossActive=true;tickGrid940();assert(!grid940.g.visible)
hitEnemy(boss,999999,'rifle');assert(!battle.state().active);assert.equal(transferTicks,1)
endGame();retryRun();assert.equal(stageNumber,3);assert.equal(commander.maxHp,6000)
console.log(location.hash,'OK',Array.from(seen),'floor, telegraphs, hits, evasion, pause, retry')
`)
