// Run with node tests/fx-c3.cjs. Claude C3 boss rounds, saber reach and pooled projectile effects.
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
function clear(){
 for(const e of enemies.splice(0))releaseEnemy(e)
 for(const b of bullets.splice(0)){bulletPool.release(b);scene.remove(b)}
 clearFx();resetHeads();Object.assign(playerStats,defaultStats);isPaused=false;isHeadless=false
 player.group.position.set(0,0,0);player.group.rotation.set(0,0,0);player.group.updateMatrixWorld(true)
 player.isMorphing=false;hp=100;time+=5000;lastShotTime=0
}
const fxCount=()=>fxLive.length+Object.values(fxFree).reduce((a,l)=>a+l.length,0)
// Boss health rises each round and resets on retry.
clear()
const rounds=[0,1,2].map(()=>{spawnBoss();const b=enemies.find(e=>e.type==='boss');const hpNow=[b.hp,b.maxHp];hitEnemy(b,1e6,'barrel');isPaused=false;return hpNow})
assert.deepEqual(rounds,[[1800,1800],[2600,2600],[3400,3400]])
isGameOver=true;retryRun();clear();spawnBoss();assert.equal(enemies.find(e=>e.type==='boss').maxHp,1800,'retry restarts at round 1')
// The saber reaches the boss's body where the boss stops (4 units away), and auto-aim swings at it.
clear();currentWeapon='knife'
let boss=acquireEnemy('boss',0,4);enemies.push(boss)
autoAimAndShoot();assert(boss.hp<boss.maxHp,'saber hits the boss at 4 units')
clear();currentWeapon='knife';const grunt=acquireEnemy('normal',0,3);enemies.push(grunt);autoAimAndShoot()
assert.equal(grunt.hp,grunt.maxHp,'a normal-size enemy at 3 units stays out of saber reach')
// Tracers: pistol and rifle look different, a muzzle flash shows, impacts burst, and the pool does not grow.
clear();Math.random=(r=>()=>.9)(Math.random)
const target=acquireEnemy('melee',0,6);enemies.push(target)
currentWeapon='pistol';shoot(target)
const shot=bullets.at(-1)
assert.equal(shot.children.length,3);assert.equal(shot.children[2].scale.z,.42)
assert(fxLive.some(m=>m.fxKind==='flash'),'muzzle flash')
for(let i=0;i<20;i++){updateBullets();updateFx()}
assert(target.hp<target.maxHp)
currentWeapon='rifle';lastShotTime=0;time+=1000;shoot(target);assert.equal(bullets.at(-1).children[2].scale.z,.7)
for(let i=0;i<40;i++){updateBullets();updateFx()}
assert.equal(fxLive.length,0,'effects expire');const peak=fxCount()
for(let n=0;n<30;n++){currentWeapon=n%2?'rifle':'pistol';lastShotTime=0;time+=1000;shoot(target);for(let i=0;i<40;i++){updateBullets();updateFx()};if(target.hp<200)target.hp=target.maxHp}
assert(fxCount()<=peak+2,'effects come from the pool: '+fxCount()+' vs '+peak)
// Enemy bolts carry a halo and a streak, and burst on impact.
clear();const bo=makeBolt(0);assert.equal(bo.mesh.children.length,4)
bo.mesh.position.set(0,1,2);bo.dir.set(0,0,-1);bo.vy=0;bo.life=50;scene.add(bo.mesh);enemyBolts.push(bo)
for(let i=0;i<20;i++)updateEnemyBolts()
assert(hp<100,'bolt hits');assert(fxLive.some(m=>m.fxKind==='ring'),'impact ring on hit')
// The boss missile is a model that points along its flight path, smokes, and explodes in fire.
clear();boss=acquireEnemy('boss',0,-8);enemies.push(boss)
launchShell(boss,player,bossPlan[0]);const m=bossProjectiles.at(-1)
assert.equal(m.mesh.children.length,5)
let aligned=0,prev=m.mesh.position.clone()
for(let i=0;i<m.flight-1;i++){
 updateBossProjectiles();updateFx()
 const step=m.mesh.position.clone().sub(prev).normalize(),nose=new THREE.Vector3(0,0,1).applyQuaternion(m.mesh.quaternion)
 if(nose.dot(step)>.99)aligned++
 prev.copy(m.mesh.position)
}
assert.equal(aligned,m.flight-1,'nose follows the flight path')
assert(fxLive.some(m=>m.fxKind==='smoke'),'smoke trail')
updateBossProjectiles();assert(fxLive.some(m=>m.fxKind==='fire'),'fireball on landing')
isGameOver=true;retryRun();assert.equal(fxLive.length,0,'retry clears effects')
console.log('OK - boss rounds 1800/2600/3400, saber reach, tracers, flashes, impacts, bolts, missile model, pooling, retry')
`)
