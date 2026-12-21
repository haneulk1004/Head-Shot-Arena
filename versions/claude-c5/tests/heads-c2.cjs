// Run with node tests/heads-c2.cjs. Claude C2 weapon-head upgrades and the level-up card draw.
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
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
obstacles.length=0
let time=1e6;Date.now=()=>time
const timers=[];global.setTimeout=(fn,ms)=>timers.push(ms)
function foe(type,x,z){const e=acquireEnemy(type,x,z);enemies.push(e);return e}
function clear(){
 for(const e of enemies.splice(0))releaseEnemy(e)
 for(const b of bullets.splice(0)){bulletPool.release(b);scene.remove(b)}
 for(const b of enemyBolts.splice(0))retireBolt(b)
 resetHeads();Object.assign(playerStats,defaultStats);isPaused=false;isHeadless=false
 player.group.position.set(0,0,0);player.group.rotation.set(0,0,0);player.group.updateMatrixWorld(true)
 player.isMorphing=false;hp=100;time+=5000;lastShotTime=0
}
const hurt=e=>e.maxHp-e.hp
// Card draw: first card for the head in use, second for another head, never a paint card.
const made=[],make0=document.createElement
document.createElement=()=>{const n=make0();made.push(n);return n}
const tagOf=n=>(n.innerHTML.match(/card-tag">([^<]+)/)||[])[1]||''
for(const w of ['knife','pistol','rifle','bomb'])for(let round=0;round<40;round++){
 clear();currentWeapon=w;made.length=0
 showLevelUpScreen()
 assert.equal(made.length,3)
 assert(tagOf(made[0]).startsWith(labels[w]),'first card is for '+w)
 assert(tagOf(made[1])&&!tagOf(made[1]).startsWith(labels[w]),'second card is another head')
 assert(made.every(n=>!n.innerHTML.includes('무기 도색</div>')))
 assert.equal(new Set(made.map(n=>n.innerHTML)).size,3)
 made[round%3].onclick();assert.equal(isPaused,true,'cards ignore input for 0.4 s') // Claude C5 input lock
 time+=500;made[round%3].onclick();assert.equal(isPaused,false)
}
clear();for(const k in headUps)headUps[k]=2;playerStats.multishot=true;made.length=0
showLevelUpScreen();assert.equal(made.length,3);assert(made.every(n=>!tagOf(n)),'all heads maxed leaves the shared cards')
document.createElement=make0
// Headshot: pistol crits more often and harder.
const realRandom=Math.random;Math.random=()=>.45
clear();let e=foe('melee',0,5);hitEnemy(e,20,'pistol');assert.equal(hurt(e),20)
clear();headUps.headshot=2;e=foe('melee',0,5);hitEnemy(e,20,'pistol');assert.equal(hurt(e),50)
clear();headUps.headshot=2;e=foe('melee',0,5);hitEnemy(e,20,'rifle');assert.equal(hurt(e),20,'headshot is pistol only')
Math.random=()=>.9
// Fire one shot of the current weapon at the first target and let bullets fly.
function volley(weapon,target){
 currentWeapon=weapon;lastShotTime=0;shoot(target)
 for(let i=0;i<90;i++)updateBullets()
}
// Ricochet: the pistol shot jumps to a nearby enemy.
for(const level of [0,1]){
 clear();headUps.ricochet=level
 const a=foe('melee',0,5),b=foe('melee',2.6,7)
 volley('pistol',a)
 assert(hurt(a)>0);assert.equal(hurt(b)>0,level>0,'ricochet level '+level)
}
// Pierce: the rifle shot passes through enemies in a line.
for(const level of [0,1,2]){
 clear();headUps.pierce=level
 const line=[5,9,13,17].map(z=>foe('melee',0,z))
 volley('rifle',line[0])
 assert.deepEqual(line.map(x=>hurt(x)>0),line.map((x,i)=>i<=level),'pierce level '+level)
}
// Drum: bigger magazine at once.
clear();weapons.rifle.ammo=100;applyUpgrade('head_drum')
assert.equal(weapons.rifle.maxAmmo,400);assert.equal(weapons.rifle.ammo,150)
// Deflect: the saber swings at incoming bolts and, at level 2, sends damage back.
function bolt(x,z){const b=makeBolt(0);b.mesh.position.set(x,1,z);b.dir.set(-1,0,0);b.life=50;scene.add(b.mesh);enemyBolts.push(b);return b}
clear();currentWeapon='knife';bolt(2,0);autoAimAndShoot();assert.equal(enemyBolts.length,1,'no deflect without the upgrade')
clear();currentWeapon='knife';headUps.deflect=1;bolt(2,0);autoAimAndShoot();assert.equal(enemyBolts.length,0,'level 1 cuts the bolt')
clear();currentWeapon='knife';headUps.deflect=2;e=foe('melee',0,8);bolt(2,0);autoAimAndShoot()
assert.equal(enemyBolts.length,0);assert.equal(hurt(e),25,'level 2 returns 25 damage')
// Drain: saber kills heal.
clear();headUps.drain=2;hp=50;e=foe('normal',0,1);hitEnemy(e,9999,'knife');assert.equal(hp,56);isPaused=false
clear();hp=50;e=foe('normal',0,1);hitEnemy(e,9999,'knife');assert.equal(hp,50);isPaused=false
// Chain: skull kills explode, and weak neighbours can carry the chain on.
clear();headUps.chain=1
const first=foe('normal',0,5),next=foe('normal',2.5,5),onward=foe('melee',5,5),far=foe('melee',12,5)
hitEnemy(first,9999,'bomb');runChains();isPaused=false
assert(next.hp<=0,'neighbour takes the blast');assert.equal(hurt(onward),60,'chain carries on');assert.equal(hurt(far),0)
clear();e=foe('normal',0,5);const n2=foe('melee',2,5);hitEnemy(e,9999,'bomb');runChains();isPaused=false;assert.equal(hurt(n2),0,'no chain without the upgrade')
// Regrow: the head comes back sooner.
for(const [level,ms] of [[0,1500],[2,600]]){
 clear();headUps.regrow=level;currentWeapon='bomb';timers.length=0
 const t=foe('melee',0,3);player.group.rotation.set(0,0,0);player.group.updateMatrixWorld(true)
 shoot(t);assert(isHeadless)
 for(let i=0;i<300&&grenades.length;i++)updateGrenades()
 assert.equal(grenades.length,0);assert(timers.includes(ms),'regrow '+level+' '+timers)
 isPaused=false
}
// Mastery: finishing both upgrades of a head repaints the weapon.
clear();currentSkin='default';currentWeapon='pistol'
for(const k of ['headshot','headshot','ricochet'])applyUpgrade('head_'+k)
assert.equal(currentSkin,'default');applyUpgrade('head_ricochet');assert.equal(currentSkin,'gold')
// Retry clears every head.
headUps.pierce=2;weapons.rifle.maxAmmo=500;isGameOver=true;retryRun()
assert(Object.values(headUps).every(v=>v===0));assert.equal(weapons.rifle.maxAmmo,300);assert.equal(currentSkin,'default')
Math.random=realRandom
console.log('OK - card draw, headshot, ricochet, pierce, drum, deflect, drain, chain, regrow, mastery, retry')
`)
