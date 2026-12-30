// Test with #boss, #titan, #volt or #nemesis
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
const location={hash:process.argv[2]||"#nemesis"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
assert(cut983)
const b983=commander,initial=gameTime
frame983(100);frame983(950)
pause983()
assert(isPaused&&menu983)
countSecond();simulateTick();assert.equal(gameTime,initial)
ui983('sound983').oninput({target:{value:61}})
assert.equal(AudioEngine.masterVol,.61)
continue983()
stepResume983(resume983-1400);assert(isPaused)
pause983();assert(!resume983&&menu983);continue983()
stepResume983(resume983)
assert(!isPaused)
const base= cut983.last
renderer.flat=true;frame983(base+900)
renderer.flat=false;frame983(base+1600)
assert.equal(b983.group.parent,scene)
frame983(base+3500)
assert(!cut983&&!b983.battle.state().intro)
assert(lastDamageTime>Date.now())
countSecond();assert.equal(gameTime,initial+1)
pause983()
ui983('retry983').onclick();ui983('retry983').onclick()
assert(cut983&&!menu983)
ui983('skip983').onclick()
assert(!cut983&&canDrive941())
simulateTick()
console.log(location.hash,'cinema, pause, resume, grace, restart, skip OK')
`)
