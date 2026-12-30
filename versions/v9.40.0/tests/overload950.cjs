// Run with node tests/overload950.cjs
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
const location={hash:process.argv[2]||"#overload"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
if(directVolt){
 assert.equal(player.titanLevel,2)
 hitEnemy(commander,99999,'rifle')
assert(cut983?.evo);finish983()
 while(upgradeSession){upgradeSession.items[0].btn.onclick();timers.pop()()}
 assert.equal(transferTicks,100);for(let i=0;i<106;i++)advanceTransfer()
}
assert.equal(player.titanLevel,3)
assert.equal(stageNumber,directVolt?4:3)
if(directVolt){
 assert.equal(choices970.pistol,1)
 assert.equal(resultEl('tag950').textContent,'매그넘')
 // Isolate the original unbranched Overlord checks below.
 reset930()
}
assert(playerStats.maxHp>=240)
const max=playerStats.maxHp
player.applyBossSkin();assert.equal(playerStats.maxHp,max)
assert.equal(player.titanLevel,3)
const sound=buildCue('ascend950')
assert(sound.length>10000&&sound.every(Number.isFinite))
const flat=flatArena();flat.setSize(812,375)
const root950=new THREE.Group(),bodyGroup=new THREE.Group(),headGroup=new THREE.Group();root950.add(bodyGroup);bodyGroup.add(headGroup)
const testRig=arenaRig({group:root950,bodyGroup,headGroup,preview:true})
function equip(key){
 currentWeapon=key
 player.weaponMesh=player.rig.select(key,3,true)
 player.rig.tick(false);scene.updateMatrixWorld(true)
 updateAmmoUI()
 assert.equal(resultEl('tag950').textContent,titles950[key])
 lastShotTime=0
}
for(const key of ['knife','pistol','rifle','bomb']){
 testRig.select(key,3,true);testRig.strike();labTime+=100;testRig.tick(true)
 root950.updateMatrixWorld(true);root950.traverseVisible(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 equip(key)
 player.group.traverseVisible(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 flat.render(scene,camera)
}
clearField()
equip('knife');shoot();assert.equal(waves930.length,3)
assert.equal(waves930.filter(w=>w.mesh.visible).length,1)
for(let n=0;n<12;n++)tick930()
assert.equal(waves930.filter(w=>w.mesh.visible).length,3)
clearField();equip('pistol')
playerStats.multishot=false
shoot();assert.equal(bullets.length,1)
assert(bullets[0].pierce930>=2&&bullets[0].tier===3)
function dummy(x,z){
 const e=acquireEnemy('normal',x,z);e.hp=e.maxHp=5000;enemies.push(e);return e
}
const d=dummy(0,3)
assert.equal(contact930(bullets[0],d),false)
const damaged=d.hp;contact930(bullets[0],d);assert.equal(d.hp,damaged)
clearField();equip('rifle')
const base=weapons.rifle.rate/playerStats.fireRateMult
let old=Infinity
for(let i=0;i<5;i++){
 lastShotTime=0;shoot()
 const rate=cooldown950(Date.now());assert(rate>=base&&rate<=old);old=rate
}
assert.equal(old,base);assert.equal(bullets.length,5);assert(cooldown950(Date.now()+600)>base)
clearField();equip('bomb')
const first=dummy(3,5),second=dummy(5,7)
player.group.lookAt(0,0,1);shoot()
assert(isHeadless&&!player.headGroup.visible)
updateGrenades();assert(grenades[0].velocity.x>0)
for(let j=0;j<55&&grenades.length;j++)updateGrenades()
assert.equal(grenades.length,0);assert.equal(ripples950.length,2)
const before=first.hp+second.hp
for(let j=0;j<20;j++)updateGrenades()
assert(first.hp+second.hp<before);assert.equal(ripples950.length,0)
endGame();assert(resultEl('loadout').textContent.includes('오버로드'))
retryRun();assert.equal(player.titanLevel,directVolt?2:3)
console.log(location.hash,'OK - evolution, rig, audio, triple slash, piercing, rate cap, homing, chain damage and reset')
`)
