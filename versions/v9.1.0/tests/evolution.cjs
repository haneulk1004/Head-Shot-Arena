// Run with node tests/combat.cjs. Game logic and Three.js transforms run without GPU or audio.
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
let time=10000
Object.defineProperty(performance,'now',{value:()=>time,configurable:true})
const timers=[]
global.setTimeout=(fn,ms)=>{if(ms===1500)timers.push(fn)}
startGame()
const tick=ms=>{time+=ms;player.rig.tick(false);player.group.updateMatrixWorld(true)}
function inspect(){
 let count=0
 player.group.traverseVisible(n=>{
   assert(n.matrixWorld.elements.every(Number.isFinite))
   if(n.isMesh)count++
 })
 assert(count>5)
}
function switchTo(w){
 changeWeapon(w)
 for(let i=0;i<10;i++){tick(40);inspect()}
 assert(!player.isMorphing)
 assert.equal(player.rig.type(),w)
}
const skulls=[]
for(let stage=0;stage<3;stage++){
 if(stage)player.applyBossSkin()
 assert.equal(player.titanLevel,stage)
 for(let i=0;i<13;i++){tick(80);inspect()}
 for(const skin of Object.keys(WEAPON_SKINS)){
  currentSkin=skin
  for(const id of ['knife','pistol','rifle','bomb']){
   switchTo(id)
   lastShotTime=0
   shoot()
   if(id==='pistol'||id==='rifle'){
     const b=bullets.at(-1)
     assert.equal(b.weaponType,id)
     assert(b.position.distanceTo(player.rig.muzzle(new THREE.Vector3()))<1e-6)
     assert(b.position.y>player.headGroup.position.y)
     assert.equal(b.course.y,1.4)
     updateBullets()
   }
   if(id==='bomb'){
     const g=grenades.at(-1)
     assert(!player.headGroup.visible)
     const sizes=g.skullVisual.children.map(n=>n.geometry.attributes.position.count)
     assert(sizes.length>1)
     if(skin==='default')skulls.push(sizes.reduce((a,b)=>a+b,0))
     switchTo('pistol')
     assert(player.headGroup.visible)
     assert.deepEqual(g.skullVisual.children.map(n=>n.geometry.attributes.position.count),sizes)
     g.fuse=0;updateGrenades();timers.shift()()
     assert(!isHeadless)
   }
   for(let i=0;i<8;i++){tick(55);inspect()}
  }
 }
}
assert(new Set(skulls).size===3)
console.log('48 stage/skin/weapon combinations, 3 skull variants, socket and flight tests OK',skulls)
for(const [id,n] of [['forms',4],['bodies',3]])labButton(id).children=Array.from({length:n},node)
const renderLab=createLab()
let at=1,frames=0
renderer.render=(world,cam)=>{
 world.updateMatrixWorld(true)
 assert.equal(world.children.filter(o=>o.isGroup&&o.visible).length,3)
 world.traverseVisible(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 frames++
}
for(const button of labButton('forms').children){
 button.onclick()
 for(let j=0;j<12;j++)renderLab(at+=40)
 labButton('act').onclick()
 for(let j=0;j<12;j++)renderLab(at+=40)
}
assert.equal(frames,96)
console.log('96 preview frames OK')
`)
