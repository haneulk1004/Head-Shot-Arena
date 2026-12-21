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
const location={hash:"#upgrade"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
assert.equal(level,2)
assert.equal(isPaused,true)
countSecond();assert.equal(gameTime,0)
assert.deepEqual(upgradeSession.items.map(x=>x.type),['dmg','multi','heal'])
const [left,mid,right]=upgradeSession.items
assert(left.btn.innerHTML.includes('100% → 110%'))
assert(mid.btn.innerHTML.includes('−60%'))
mid.btn.onclick();right.btn.onclick()
assert(isPaused)
timers.pop()()
assert(playerStats.multishot)
assert.equal(playerStats.maxHp,100)
assert(!isPaused)
countSecond();assert.equal(gameTime,1)
gainExp(nextLevelExp)
assert(isPaused&&!upgradeSession.items.some(x=>x.type==='multi'))
assert.equal(new Set(upgradeSession.items.map(x=>x.type)).size,3)
const s=upgradeSession
s.items[0].btn.onclick();timers.pop()()
assert(!isPaused)
Object.assign(playerStats,defaultStats)
applyUpgrade('dmg');assert(moduleData('dmg')[4].includes('110% → 120%'))
applyUpgrade('spd');assert.equal(playerStats.fireRateMult,1.1)
applyUpgrade('move');assert.equal(playerStats.speed,.095)
hp=25;applyUpgrade('heal');assert.equal(hp,80);assert.equal(playerStats.maxHp,110)
applyUpgrade('skin_neon');assert.equal(currentSkin,'neon')
score=9999;endGame();assert(resultEl('best').textContent.includes('기록 제외'))
retryRun();assert(isPaused&&level===2)
console.log('OK: upgrade preview, pause, selection lock, effects, replay')
`)
