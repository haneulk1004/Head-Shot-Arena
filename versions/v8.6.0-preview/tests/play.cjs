// Run with node tests/combat.cjs. Game logic and Three.js transforms run without GPU or audio.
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
assert.equal(player.group.parent,scene)
const alerts=[];AudioEngine.playHeartbeat=()=>alerts.push(hp)
hp=40;updateDangerState();simulateTick();assert.equal(warningTicks,92)
hp=20;updateDangerState();simulateTick();assert.equal(warningTicks,51)
hp=50;updateDangerState();simulateTick();assert.equal(isLowHp,false);assert.deepEqual(alerts,[40,20]);hp=100
keys.w=true
for(let i=0;i<220;i++){if(i===60)keys.w=false;simulateTick();player.rig.tick(isMoving)}
assert(player.group.position.z<0)
for(const w of ['knife','rifle','bomb','pistol']){changeWeapon(w);assert.equal(player.rig.type(),w)}
foundry.update(2000)
console.log('OK',enemies.length,player.group.position.z)
`)
