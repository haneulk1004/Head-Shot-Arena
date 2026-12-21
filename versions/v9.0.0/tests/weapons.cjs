// Run with node tests/weapons.cjs. Game logic and Three.js transforms run without GPU or audio.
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
AudioEngine.init=noop
const played=[],timers=[],channel={connect:noop,disconnect:noop}
AudioEngine.ctx={currentTime:0,destination:{},
 createBuffer:(channels,n,hz)=>{const data=Array.from({length:channels},()=>new Float32Array(n));return {data,hz,getChannelData:i=>data[i]}},
 createBufferSource:()=>({...channel,playbackRate:{},start(at){played.push([...weaponBuffers].find(([k,b])=>b===this.buffer)?.[0])}}),
 createGain:()=>({...channel,gain:{}})}
global.setTimeout=(fn,ms)=>{if(ms===1500)timers.push(fn)}
startGame()
assert.equal(weaponBuffers.size,12)
for(const {data,hz} of weaponBuffers.values()){
 assert.equal(hz,48000);assert.equal(data.length,2)
 for(const samples of data)assert(samples.some(x=>Math.abs(x)>.1))
}
function fire(w){currentWeapon=w;lastShotTime=0;shoot()}
for(let i=0;i<3;i++)fire('pistol')
for(let i=0;i<5;i++)fire('rifle')
assert.equal(weapons.rifle.ammo,95)
assert.deepEqual(played.splice(0),['pistol-shot','pistol-shot','pistol-shot','rifle1','rifle2','rifle3','rifle1','rifle2'])
fire('knife');assert(!played.includes('saber-hit'))
const e=acquireEnemy('melee',1,0);e.hp=10000;enemies.push(e)
fire('knife');assert.equal(played.filter(k=>k==='saber-hit').length,1)
enemies.length=0;played.length=0
for(const switchAway of [false,true]){
 fire('bomb');grenades[0].fuse=0
 if(switchAway)currentWeapon='rifle'
 updateGrenades();timers.shift()()
 assert.deepEqual(played.splice(0),['skull-unlock','skull-launch','skull-impact',...switchAway?[]:['skull-relock']])
}
AudioEngine.setVolume(0);fire('rifle');assert.equal(played.length,0)
console.log('All weapon playback tests passed')
`)
