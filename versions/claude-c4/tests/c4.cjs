// Run with node tests/c4.cjs. Claude C4 on-screen attacks, portrait camera, boss vent, reduced motion, effect cap and recoil.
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
AudioEngine.init=noop;AudioEngine.playTone=noop
startGame()
obstacles.length=0
let time=1e6;Date.now=()=>time
const P=player.group.position
function view(aspect){camera.aspect=aspect;camera.updateProjectionMatrix();fitCamera();camera.position.set(P.x,17*camFar,P.z+14*camFar);camera.lookAt(P)}
function clear(){
 for(const e of enemies.splice(0))releaseEnemy(e)
 for(const b of bullets.splice(0)){bulletPool.release(b);scene.remove(b)}
 clearFx();resetHeads();Object.assign(playerStats,defaultStats);isPaused=false;isHeadless=false;isGameOver=false
 P.set(0,0,0);player.group.rotation.set(0,0,0);player.group.updateMatrixWorld(true)
 player.isMorphing=false;hp=100;time+=5000;lastShotTime=0;currentWeapon='pistol'
}
function foe(type,x,z){const e=acquireEnemy(type,x,z);e.attackCooldown=0;enemies.push(e);return e}
// 1. Attacks start only on screen. Landscape: the bottom edge is about 10.4 units away.
clear();view(1366/768);assert.equal(camFar,1)
const tries=[[0,-12,true],[0,12,false],[0,9,true],[-13,0,true],[9,-10,true]]
for(const [x,z,ok] of tries){clear();view(1366/768);const e=foe('normal',x,z);assert.equal(startRaid(e,player),ok,'landscape '+x+','+z)}
// Portrait pulls the camera back and still blocks side attacks from out of view.
clear();view(9/16);assert.equal(camFar,1.45)
for(const [x,z,ok] of [[5,0,true],[11,0,false],[0,-12,true]]){clear();view(9/16);const e=foe('normal',x,z);assert.equal(startRaid(e,player),ok,'portrait '+x+','+z)}
// The boss never starts aiming from out of view.
clear();view(9/16);let boss=foe('boss',9.5,0)
for(let i=0;i<400;i++){time+=17;boss.updateAI(player);if(boss.bp.state==='aim'&&boss.bp.t===1)assert(onScreen(boss.group.position,.02),'boss aims on screen');if(boss.bp.state==='aim')break}
assert.equal(boss.bp.state,'aim','boss walked into view and aimed')
view(1366/768)
// 2. Vent: after the beam the boss takes double damage and auto-aim picks it over a nearer enemy.
Math.random=(r=>()=>.9)(Math.random)
clear();view(1366/768);boss=foe('boss',0,-9)
while(boss.bp?.state!=='vent'){time+=17;boss.updateAI(player)}
time+=17;boss.updateAI(player) // the vent starts on its first tick
assert.equal(fixedBossLamp.color.getHex(),0xffc35a)
let before=boss.hp;hitEnemy(boss,100,'rifle');assert.equal(before-boss.hp,200,'double damage while venting')
const near=foe('normal',3,0);near.updateAI=noop
autoAimAndShoot();assert(bullets.at(-1).velocity.z<-.5,'aims at the venting boss')
let ticks=1;while(boss.bp.state==='vent'){time+=17;boss.updateAI(player);ticks++}
assert.equal(ticks,bossPlan[0].vent);assert.equal(boss.bp.state,'salvo');assert.equal(fixedBossLamp.color.getHex(),0xff3300,'lamp restored')
before=boss.hp;hitEnemy(boss,100,'rifle');assert.equal(before-boss.hp,100,'normal damage after the vent')
lastShotTime=0;time+=1000;autoAimAndShoot();assert(bullets.at(-1).velocity.x>.5,'nearest enemy again after the vent')
// Killing the boss mid-vent restores the lamp colour.
clear();boss=foe('boss',0,-9);while(boss.bp?.state!=='vent'){time+=17;boss.updateAI(player)}
time+=17;boss.updateAI(player)
hitEnemy(boss,1e7,'rifle');isPaused=false;assert.equal(fixedBossLamp.color.getHex(),0xff3300)
// 3. Reduced motion: no smoke, no expanding effects, no hit shake; and a hard cap on live effects.
clear();calmQuery.matches=true
assert.equal(spawnFx('smoke',0,1,0,0xffffff,1,10),null)
const b=spawnFx('burst',0,1,0,0xffffff,1,10,2);updateFx();assert(b.scale.x<=.7+1e-9,'burst does not grow')
const cam=camera.position.clone();dealDamageToPlayer(1);assert(camera.position.equals(cam),'no shake')
calmQuery.matches=false;clearFx()
for(let i=0;i<400;i++)spawnFx('burst',0,1,0,0xffffff,.3,30)
assert.equal(fxLive.length,FX_CAP)
const pooled=fxLive.length+Object.values(fxFree).reduce((a,l)=>a+l.length,0);clearFx()
for(let i=0;i<400;i++)spawnFx('burst',0,1,0,0xffffff,.3,30)
assert.equal(fxLive.length+Object.values(fxFree).reduce((a,l)=>a+l.length,0),pooled,'capped effects come from the pool');clearFx()
// 4. Camera recoil follows the real facing, including targets behind the player.
for(const deg of [0,90,180,270]){
 clear();view(1366/768);const a=deg*Math.PI/180,t=foe('melee',Math.sin(a)*8,Math.cos(a)*8);t.updateAI=noop
 player.group.lookAt(t.group.position);player.group.updateMatrixWorld(true)
 const start=camera.position.clone();_recoilOffset.set(0,0,0);simulateTick();const calm=camera.position.clone()
 camera.position.copy(start);player.group.lookAt(t.group.position);player.group.updateMatrixWorld(true);_recoilOffset.set(0,0,5);simulateTick()
 const push=camera.position.clone().sub(calm);push.y=0;push.normalize()
 assert(push.dot(new THREE.Vector3(Math.sin(a),0,Math.cos(a)))>.9,'recoil along facing at '+deg)
}
console.log('OK - on-screen attacks (landscape and portrait), boss aims in view, vent x2 and priority aim, reduced motion, effect cap, recoil direction')
`)
