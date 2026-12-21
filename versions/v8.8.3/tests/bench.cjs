// BASE=path/to/older.html node tests/bench.cjs compares CPU setup only, excluding GPU and device audio.
const html=require('fs').readFileSync(process.env.BASE||__dirname+'/../dist/index.html','utf8')
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=f=>{if(!f.name)queueMicrotask(f)}
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
eval(scripts.at(-1)+'\n'+String.raw`
assert.equal(isGameStarted,false)
AudioEngine.init=noop;AudioEngine.playTone=noop
obstacles.length=0
const sounded=[],pans=[]
const channel=()=>({connect:noop,disconnect:noop})
AudioEngine.ctx={currentTime:1,destination:{},
 createGain:()=>({...channel(),gain:{}}),
 createDynamicsCompressor:()=>({...channel(),threshold:{},knee:{},ratio:{},attack:{},release:{}}),
 createBuffer:(ch,n)=>({getChannelData:()=>new Float32Array(n)}),
 createStereoPanner:()=>{let pan={};pans.push(pan);return {...channel(),pan}},
 createBufferSource:()=>({...channel(),playbackRate:{},stop:noop,start(){
   const id=[...cueBank].find(([k,v])=>this.buffer===v)?.[0]
   if(hostileCues.has(id))sounded.push(id)
 }})
}
;(async()=>{
 const optimized=typeof warmScene==='function'
 if(optimized){
  const bytes=require('fs').readFileSync(__dirname+'/../dist/arena-831.bin')
  unpackBank(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length))
  await warmScene()
  assert.equal(enemies.length,0)
 }
 startGame()
 if(optimized){assert.equal(cueBank.size,60);for(const key of ['spin882','load882','unfold882','jaw882','latch882','dive881'])assert(cueBank.has(key));assert.equal(shotBank.size,6)}
 for(const kind of ['normal','fast','melee','healer','boss']){
  const t=performance.now()
  const e=optimized?acquireEnemy(kind,1,1):new Character(0xffffff,1,1,false,kind)
  console.log(kind,(performance.now()-t).toFixed(3))
  enemies.push(e)
 }
 for(const id of ['burst','fan','dash','slam','missile','gatling86','boss']){
  const t=performance.now();soundFX(id)
  console.log(id,(performance.now()-t).toFixed(3))
  assert(cueBank.has(id))
 }
 if(!optimized)return
 for(const e of enemies){
  e.hp=0;e.flashFrames=3;releaseEnemy(e)
  const next=acquireEnemy(e.type,4,6)
  assert.equal(next,e);assert.equal(next.hp,next.maxHp);assert.equal(next.flashFrames,0)
 }
 const unit=enemies[0]
 for(let i=0;i<100;i++){
  unit.chain=['fan','dash','slam','burst']
  beginMove(unit,player,i%4)
  const a=unit.action
  assert.equal(a.mark.children.filter(m=>m.visible).length,i%4<2?3:i%4===2?2:1)
  launchEnemyBolt(unit,a,0);retireBolt(enemyBolts.pop());clearWarning(unit)
 }
 assert.equal(markerFree.length,5);assert.equal(boltFree[0].length,20)
 console.log('100 reuse cycles OK')
})()
`)
