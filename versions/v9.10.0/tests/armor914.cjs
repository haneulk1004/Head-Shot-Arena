// node tests/armor914.cjs "#boss" or "#titan"
const html=require('fs').readFileSync(__dirname+'/../dist/index.html','utf8')
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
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
const boss=commander, titan=stageNumber===2, battle=boss.battle, damage=boss.armor914
const root=boss.group.getObjectByName('Reactor armor')
const flat=flatArena();flat.setSize(1366,768)
const count=()=>{let n=0;scene.traverseVisible(m=>{if(m.userData.debris914){assert(m.position.toArray().every(Number.isFinite));n++}});return n}
const plates=()=>root.children.filter(m=>m.isMesh&&m.children.length===2&&m.visible)
const tick=()=>{battle.step();tickBurst86()}
function prepare(){
 hp=200;boss.group.position.set(0,0,-4);player.group.position.set(0,0,0)
}
function next(){
 const serial=battle.state().serial
 for(let i=0;i<540&&battle.state().serial===serial;i++)tick()
 assert.equal(battle.state().serial,serial+1)
}
prepare()
if(location.hash.startsWith('#rage-')){
 assert.equal(titan,location.hash==='#rage-titan')
 assert.equal(boss.hp/boss.maxHp,.15)
 assert.equal(damage.phase,3);assert.equal(battle.state().stage,3)
 assert.equal(plates().length,0)
 next();assert.equal(battle.state().k,titan?1:2)
 console.log(location.hash,'rage OK')
 process.exit(0)
}
assert.equal(plates().length,8)
const rng=Math.random
for(const [fraction,phase,num] of [[.70,1,8],[.40,2,4],[.15,3,0]]){
 for(let j=0;!battle.blocked()&&j<180;j++)tick()
 assert(battle.blocked())
 const old=battle.state()
 boss.hp=boss.maxHp*fraction+1;damage.sync();assert.equal(damage.phase,phase-1)
 Math.random=()=>.51;hitEnemy(boss,1,'pistol');Math.random=rng
 assert.equal(damage.phase,phase);assert.equal(plates().length,num)
 assert(plates().every(m=>m.children[0].visible))
 assert.equal(count(),phase===1?0:4)
 flat.render(scene,camera)
 assert.equal(battle.state().k,old.k)
 boss.hp+=5;damage.sync();assert.equal(damage.phase,phase)
 isPaused=true;battle.step();isPaused=false;assert.deepEqual(battle.state(),old)
 next();assert.equal(battle.state().stage,phase)
 assert.equal(battle.state().k,(titan?[0,1,2,0]:[0,2,0,4])[phase])
 if(phase===2){prepare();next();assert.equal(battle.state().k,titan?1:2)}
 prepare()
}
next()
assert.equal(battle.state().k,titan?1:2)
hitEnemy(boss,99999,'rifle')
assert.equal(rupture,42);assert(!root.visible);assert(count()>=4)
assert.equal(drops.filter(d=>d.type==='boss_core').length,1)
finish983()
for(let j=0;j<42;j++){tickBurst86();flat.render(scene,camera)}
assert.equal(count(),0)
while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
endGame();retryRun()
assert.equal(commander,boss);assert.equal(damage.phase,0);assert.equal(plates().length,8)
assert.equal(root.visible,true)
boss.hp=boss.maxHp*.12;damage.sync();assert.equal(count(),8);assert.equal(plates().length,0)
endGame();assert.equal(count(),0)
console.log(location.hash, 'armor, timing, combo, healing, death, retry, burst damage OK')
`)
