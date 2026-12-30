// Run with node tests/branches970.cjs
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
const location={hash:process.argv[2]||"#branches"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const flat=flatArena();flat.setSize(812,375)
const targets=[]
function dummy(x,z){const e=acquireEnemy('normal',x,z);e.maxHp=e.hp=9999;enemies.push(e);return e}
function take(i){
 assert.equal(upgradeSession.fork,currentWeapon)
 const b=upgradeSession.items[i-1].btn
 b.onclick();b.onclick();timers.pop()()
 assert.equal(choices970[currentWeapon],i);assert(!isPaused)
}
for(const key of ['pistol','knife','rifle','bomb'])for(let n=1;n<=3;n++){
 clearField();changeWeapon(key)
 if(!upgradeSession)practice970()
 take(n)
 const pcm=buildCue('fork970-'+key+n)
 assert(pcm.every(Number.isFinite)&&pcm.some(x=>x!==0))
 assert.equal(resultEl('tag950').textContent,branches970[key][n-1][0])
 for(let stage=0;stage<4;stage++){
  player.weaponMesh=player.rig.select(key,stage,true);player.rig.tick(false)
  scene.updateMatrixWorld(true);player.group.traverseVisible(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))
 }
 player.titanLevel=0;player.weaponMesh=player.rig.select(key,0,true)
 player.headGroup.visible=true;isHeadless=false;lastShotTime=0
 player.group.lookAt(0,0,1)
 const e=dummy(0,4),f=dummy(.5,5)
 shoot();flat.render(scene,camera)
 if(key==='knife'){
  assert.equal(waves930.length,[0,2,1,5][n])
  for(let i=0;i<24;i++)tick930()
  assert(e.hp<9999)
 }else if(key==='bomb'){
  const g=grenades[0];assert.equal(g.branch970,n);assert(isHeadless)
  for(let i=0;i<4;i++)dummy(1+i*.2,4)
  g.fuse=0;updateGrenades()
  if(n===1)assert.equal(ripples950.length,2)
  if(n===2)assert.equal(bullets.length,6)
  if(n===3){
   assert.equal(wells970.length,1)
   const dist=e.group.position.distanceTo(wells970[0].g.position)
   tickGravity970();assert(e.group.position.distanceTo(wells970[0].g.position)<dist)
   for(let j=0;j<61;j++)tickGravity970()
   assert.equal(wells970.length,0)
  }
 }else{
  const b=bullets[0];assert.equal(b.branch970,n);assert.equal(bullets.length,key==='pistol'&&n===2?2:1)
  if(key==='pistol'&&n===1)assert(b.damage>=68)
  if(key==='pistol'&&n===3)assert.equal(b.chain930,4)
  if(key==='rifle'&&n===2)assert.equal(b.pierce930,5)
  b.course.copy(e.group.position);contact930(b,e)
  if(key==='rifle'&&n===3)assert(f.hp<9999)
 }
}
endGame();retryRun()
assert.equal(upgradeSession.fork,'pistol');assert(Object.values(choices970).every(n=>n===0))
console.log('12 branch choices, 48 3D forms, cues, hits, gravity and practice reset OK')
`)
