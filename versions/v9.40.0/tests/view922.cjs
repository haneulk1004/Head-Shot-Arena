// The view lifts for a boss high on the screen; the camera and the fight stay untouched.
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
const location={hash:process.argv[2]||"#titan"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const boss=commander,p=player.group.position
document.getElementById('boss-hud').getBoundingClientRect=()=>({height:60,bottom:116})
camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
bossFraming=.74
let clock922=1000
function settle(x,z,X=0,Z=0){
 boss.group.position.set(x,0,z);p.set(X,0,Z)
 const eye=camera.position.clone(),turn=camera.quaternion.clone(),life=hp,health=boss.hp
 for(let i=0;i<300;i++)frameBoss922(clock922+=16)
 assert(camera.position.equals(eye)&&camera.quaternion.equals(turn))
 assert(hp===life&&boss.hp===health&&boss.group.position.x===x&&boss.group.position.z===z&&p.x===X&&p.z===Z)
 assert.equal(camera.projectionMatrix.elements[9],lift922.v)
 return lift922.v
}
const near=settle(0,-7),far=settle(0,-14)
assert(near>0&&far>near&&far<=.5,'lift '+near+' '+far)
assert.equal(settle(0,10),0);assert.equal(settle(-40,0),0)
assert(Math.abs(settle(20,-14,20,0)-far)<1e-6)
assert(lift922.v>0);endGame();retryRun();assert.equal(lift922.v,0);assert.equal(camera.projectionMatrix.elements[9],0)
console.log(location.hash,'boss framing: up, down, side, offset, untouched state, retry OK')
`)
