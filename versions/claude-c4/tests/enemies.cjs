// Run with node tests/enemies.cjs. Game logic and Three.js transforms run without GPU or audio.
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
assert.equal(isGameStarted,false)
AudioEngine.init=noop;AudioEngine.playTone=noop
startGame()
obstacles.length=0
// Claude C4: attacks start only on screen, so put the camera in its play position.
camera.position.set(0,17,14);camera.lookAt(0,0,0)
const sounded=[],pans=[]
const channel=()=>({connect:noop,disconnect:noop})
AudioEngine.ctx={currentTime:1,destination:{},
 createGain:()=>({...channel(),gain:{}}),
 createDynamicsCompressor:()=>({...channel(),threshold:{},knee:{},ratio:{},attack:{},release:{}}),
 createBuffer:(ch,n)=>({getChannelData:()=>new Float32Array(n)}),
 createStereoPanner:()=>{let pan={};pans.push(pan);return {...channel(),pan}},
 createBufferSource:()=>({...channel(),playbackRate:{},stop:noop,start(){
   const id=[...cueBank].find(([k,v])=>this.buffer===v)?.[0]
   if(hostileCues.has(id)||/^(hit|fast|heavy)/.test(id))sounded.push(id)
 }})
}
for(const [type,key] of [['normal','hit'],['fast','fast'],['melee','heavy']]){
 for(let i=0;i<4;i++){
  AudioEngine.ctx.currentTime+=.18
  AudioEngine.playEnemyHit(type,false)
  AudioEngine.playEnemyHit(type,false)
 }
 assert.deepEqual(sounded.splice(0),[key,key+'1',key+'2',key])
}
AudioEngine.playEnemyAttack('burst','normal',-9)
AudioEngine.playEnemyAttack('burst','normal',9)
assert.deepEqual(sounded,['burst','burst'])
assert(pans[0].value<0&&pans[1].value>0)
AudioEngine.setVolume(0);AudioEngine.playEnemyAttack('dash','fast',1)
assert.equal(sounded.length,2);AudioEngine.setVolume(40)
const origin=player.group.position
let time=1e6
const DateMock=Date.now
Date.now=()=>time
function unit(type,d=9){
 origin.set(0,0,0);hp=100
 const bot=new Character(0xffffff,0,-d,false,type)
 enemies.push(bot);return bot
}
function reset(){
 while(enemies.length){const e=enemies.pop();clearWarning(e);removeObject(e.group)}
 while(enemyBolts.length)removeObject(enemyBolts.pop().mesh)
 time+=2000
}
for(const type of ['normal','melee','fast','healer']){
 for(const dodge of [false,true]){
  sounded.length=0;const e=unit(type),moves=new Set()
  e.updateAI(player)
  assert(e.action&&e.action.mark.parent===scene)
  isPaused=true;e.updateAI(player);assert.equal(e.action.t,0);isPaused=false
  let bolts=0
  for(let t=0;t<220;t++){
   time+=17
   if(e.action){
    moves.add(e.action.kind)
    const before=enemyBolts.length
    e.updateAI(player)
    if(enemyBolts.length>before){
     bolts+=enemyBolts.length-before
     assert(enemyBolts.at(-1).mesh.position.y>.55)
    }
   }
   if(dodge)origin.x+=.09
   updateEnemyBolts()
  }
  console.log(type,[...moves],hp,bolts)
  if(!dodge){
   assert.equal(moves.size,2);assert(hp<100)
   assert.deepEqual(sounded,{normal:['burst','burst','fan'],melee:['slam','quake'],fast:['dash','cross'],healer:['pulse','droneFan']}[type])
  }
  else assert.equal(hp,100)
  assert(!e.action);assert(!e.isAttacking)
  reset()
 }
}
let e=unit('normal',2);e.updateAI(player);assert.equal(e.action.kind,'jab')
let warning=e.action.mark;hitEnemy(e,1000);assert.equal(warning.parent,null);assert.equal(enemies.length,0)
reset()
const ally=unit('melee',8),drone=unit('healer',9)
ally.hp-=25;drone.updateAI(player);assert.equal(ally.hp,80)
drone.updateAI(player);assert.equal(drone.action.kind,'pulse')
reset()
const boss=unit('boss')
for(let i=0;i<300;i++)boss.updateAI(player) // Claude C4 adds a 72-tick vent before the salvo
assert(bossProjectiles.length>0)
assert(sounded.includes('laser')&&sounded.includes('missile'))
Date.now=DateMock
console.log('OK')
`)
