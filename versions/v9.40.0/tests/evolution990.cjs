// Run with #evo1 to #evo4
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
assert(cut983.evo&&directBoss)
const rank=player.titanLevel,n=stageNumber,rewards=cut983.rewards.length
assert(!upgradeSession&&rewards)
assert(cut983.boss.pieces.length>0)
renderer.flat=true
frame983(100);frame983(540);frame983(1170)
assert.equal(player.titanLevel,rank)
if(n===4){
 // The final body is recharged in one piece: no before/after rebuild, and HP is still low until the core lands.
 assert(cut983.recharge&&!cut983.before&&cut983.unit.pieces.some(p=>p.isHead))
 assert(hp===cut983.hp&&hp<playerStats.maxHp)
}else assert(!cut983.recharge&&cut983.before.pieces.some(p=>p.isHead))
pause983();continue983();stepResume983(resume983)
const start990=cut983.last
frame983(start990+980)
assert.equal(player.titanLevel,Math.min(3,rank+1))
assert(!drops.some(d=>d.type==='boss_core'))
assert.equal(hp,playerStats.maxHp)
const saved=[player.titanLevel,playerStats.maxHp,playerStats.fireRateMult]
renderer.flat=false;frame983(start990+2000);frame983(start990+3100)
assert(!cut983)
assert.equal(1+upgradeSession.pending,rewards)
assert.deepEqual([player.titanLevel,playerStats.maxHp,playerStats.fireRateMult],saved)
for(const key of Object.keys(paths930)){
 currentWeapon=key;choices970[key]=n%3+1
 const unit=playerShot990(player.titanLevel)
 assert(unit.h>0&&Number.isFinite(unit.h))
 assert(unit.pieces.some(m=>m.isHead))
 assert(plate990(unit,160).filter(Boolean).length>=2)
}
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
if(n===4)assert(lastDamageTime>Date.now())
else {for(let i=0;i<106;i++)simulateTick();assert.equal(stageNumber,n+1);assert(lastDamageTime>Date.now())}
console.log(location.hash,'boss disassembly, absorption, pause, queued upgrades OK')
`)
