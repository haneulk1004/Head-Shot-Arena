// Run with node tests/modules87.cjs
const edition=process.env.EDITION||'pc'
globalThis.Image=class{set src(v){}decode(){return Promise.resolve()}addEventListener(){}}
const html=require('fs').readFileSync(__dirname+'/../'+edition+'/index.html','utf8');globalThis.HSA929={edition}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{setProperty:()=>{},removeProperty:()=>{}},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
const location={hash:"#normal"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const zero=new THREE.Vector3()
for(let i=0;i<2000;i++){createExplosionDebris(zero,MATS.gear);flash915(zero,0xff0000,1)}
assert.equal(debris.length,32);assert(flashes915.length<=12)
for(let i=0;i<60;i++){cleanupObjects(debris,shards915);fade915()}
assert.equal(shards915.pool.length,32);assert(!flashes915.length&&flashPool915.pool.length<=12)
assert(!shards915.pool.some(m=>m.parent))
assert.equal(weapons.pistol.damage,38);assert.equal(weapons.rifle.damage,14)
const rng=Math.random;Math.random=()=>.7
weapons.pistol.ammo=2;spawnDrop(zero);assert.equal(drops[0].type,'ammo')
spawnDrop(zero);assert.equal(drops.length,1);Math.random=rng
clearField()
function mob(x,z,t='normal'){const e=acquireEnemy(t,x,z);enemies.push(e);return e}
player.group.position.set(0,0,0)
currentWeapon='knife';player.isMorphing=false;lastShotTime=0
for(let i=0;i<2;i++)mob(0,1).hp=1
shoot();assert.equal(enemies.length,0)
console.log('2000 blasts, pool limits, emergency supply and simultaneous hits OK')
gameTime=50
for(let i=0;i<5;i++){
 const e=wave920('normal',0,-3,6+i*3);enemies.push(e)
 assert.equal(e.role,roles920[i])
 if(i===0){e.updateAI(player);assert.equal(e.action.kind,'dash')}
 if(i===2){assert.equal(block920(e,'pistol'),.35);e.group.rotation.y=Math.PI;assert.equal(block920(e,'pistol'),1.5);assert.equal(block920(e,'bomb'),1)}
 if(i===1||i>2){
  e.updateAI(player);assert(e.aim920)
  const n=e.aim920.wind
  isPaused=true;e.updateAI(player);assert.equal(e.aim920.t,1);isPaused=false
  for(let k=1;k<n;k++)e.updateAI(player)
  if(i===1)assert.equal(enemyBolts[0].damage,15)
  if(i===3)assert(e.expired920)
  if(i===4)assert(enemies.some(m=>m.role==='drone'))
 }
 clearField();assert(!e.role&&!e.aim920&&!e.badge920.visible)
}
console.log('5 roles, warnings, pause, damage angles, summon and cleanup OK')
isPaused=false;currentWeapon='pistol';showLevelUpScreen()
assert.equal(upgradeSession.items[0].type,'path_pistol')
upgradeSession.items[0].btn.onclick();timers.pop()()
assert.equal(ranks930.pistol,1)
rank930('pistol')
const a1=mob(1,0),a2=mob(3,0),a3=mob(5,0)
const shot=new THREE.Group();Object.assign(shot,{course:new THREE.Vector3(),velocity:new THREE.Vector3(1,0,0),damage:4,weaponType:'pistol'})
arm930(shot,'pistol');assert(!contact930(shot,a1));assert(!contact930(shot,a2));assert(shot.velocity.x>0)
const before=a1.hp;contact930(shot,a1);assert.equal(a1.hp,before)
rank930('rifle');rank930('rifle');shot.velocity.set(1.2,0,0);arm930(shot,'rifle')
assert.equal(shot.pierce930,2);assert.equal(shot.velocity.x,1.5)
rank930('bomb');rank930('bomb');split930(zero);assert.equal(bullets.length,3)
assert.equal(new Set(bullets.map(b=>b.target930)).size,3)
rank930('knife');rank930('knife');wave930();tick930();assert.equal(waves930.length,1)
clearField();assert(!waves930.length&&!bullets.length)
assert.equal(ranks930.knife,2)
endGame();retryRun();assert(Object.values(ranks930).every(x=>x===0))
console.log('Upgrade card, four paths, targeting, field cleanup, retry OK')

`)
