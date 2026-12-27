// Run with node tests/mobile941.cjs
const edition=process.env.EDITION||'mobile'
const html=require('fs').readFileSync(__dirname+'/../'+edition+'/index.html','utf8');globalThis.HSA929={edition}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},events:{},addEventListener(k,f){this.events[k]=f},querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelector:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=812,innerHeight=375,devicePixelRatio=1,matchMedia=q=>({matches:q.includes("pointer: coarse")}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
const location={hash:process.argv[2]||"#normal"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
assert(mobile941)
const evt=(identifier,clientX,clientY)=>({cancelable:true,preventDefault:noop,changedTouches:[{identifier,clientX,clientY}]})
const input=touchArea.events, pos=player.group.position
input.touchstart(evt(7,92,244));input.touchmove(evt(7,94,244));simulateTick()
assert.equal(pos.x,0)
input.touchmove(evt(7,152,164));simulateTick()
assert(Math.abs(pos.x-playerStats.speed*.6)<1e-6)
assert(Math.abs(pos.z+playerStats.speed*.8)<1e-6)
for(const key of ['rifle','knife','pistol','bomb']){
 document.getElementById('slot-'+key).events.touchstart(evt(9,752,329))
 assert.equal(currentWeapon,key);assert.equal(moveTouchId,7)
}
input.touchend(evt(9));assert.equal(moveTouchId,7)
input.touchcancel(evt(7));assert.equal(moveTouchId,null)
const last=pos.clone();simulateTick();assert(last.equals(pos))
input.touchstart(evt(2,85,200));input.touchmove(evt(2,102,200));simulateTick()
assert(pos.x>last.x&&pos.x-last.x<playerStats.speed)
resize941();assert.equal(moveTouchId,null);assert.equal(steering941.x,0)
readDirection({key:'w',code:'KeyW',preventDefault:noop},true)
const z=pos.z;simulateTick();assert(pos.z<z);clearDirections()
input.touchstart(evt(4,45,95));input.touchmove(evt(4,80,70))
gainExp(nextLevelExp);assert(isPaused);assert.equal(moveTouchId,null)
input.touchstart(evt(1,100,100));assert.equal(moveTouchId,null)
const original=ratio941
for(let j=1;j<100;j++)tune941(j*50)
assert(ratio941<original)
console.log('OK mobile steering, speed, multitouch weapon switch, cancellation, resize, keyboard, level pause, adaptive resolution')
`)
