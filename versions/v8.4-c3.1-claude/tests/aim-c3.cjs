// Run with node tests/aim-c3.cjs. Tracers point along their flight in every direction.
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
const nose=new THREE.Vector3(),bad=[]
for(const weapon of ['pistol','rifle'])for(const multi of [false,true])for(let deg=0;deg<360;deg+=15){
 for(const b of bullets.splice(0)){bulletPool.release(b);scene.remove(b)}
 playerStats.multishot=multi
 const a=deg*Math.PI/180,foe=acquireEnemy('melee',Math.sin(a)*8,Math.cos(a)*8);enemies.push(foe)
 player.group.position.set(0,0,0);player.group.lookAt(foe.group.position);player.group.updateMatrixWorld(true)
 currentWeapon=weapon;lastShotTime=0;time+=1000;shoot(foe)
 for(const b of bullets){
  b.updateMatrixWorld(true);nose.set(0,0,1).transformDirection(b.matrixWorld)
  const fly=b.velocity.clone().normalize()
  if(nose.dot(fly)<.999)bad.push(weapon+(multi?'x3':'')+' '+deg+'deg dot '+nose.dot(fly).toFixed(2))
 }
 enemies.splice(0).forEach(releaseEnemy)
}
playerStats.multishot=false
assert.deepEqual(bad,[],'tracers misaligned:\n'+bad.slice(0,12).join('\n'))
console.log('OK - tracers point along their flight for pistol and rifle, single and multishot, all 24 directions')
`)
