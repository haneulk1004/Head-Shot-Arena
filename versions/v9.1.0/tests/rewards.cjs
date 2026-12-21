// Run with node tests/modules87.cjs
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
const location={hash:"#normal"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const rng=Math.random
Math.random=()=>.2
spawnDrop(new THREE.Vector3(12,0,0))
Math.random=rng
const item=drops[0]
for(let n=0;n<60;n++)countSecond()
hitEnemy(commander,99999,'rifle')
assert.equal(nextBossTimer,60)
assert.equal(resultEl('boss-timer-display').innerText.trim(),'NEXT BOSS IN: 60')
assert.deepEqual([level,exp,nextLevelExp],[5,188,505])
const real=Date.now
Date.now=()=>real()+10000
for(let n=2;n<=5;n++){
 assert(isPaused)
 assert.equal(resultEl('module-level').textContent,'LV. 0'+n)
 countSecond()
 const btn=upgradeSession.items[0].btn
 btn.onclick();btn.onclick();timers.pop()()
}
assert(!isPaused&&!upgradeSession)
assert.equal(nextBossTimer,60)
cleanupObjects(drops)
assert(drops.includes(item))
Date.now=real
for(let n=0;n<300;n++)cleanupObjects(drops)
assert(!drops.includes(item))
console.log('OK: four upgrades, timer, active drop lifetime')
`)
