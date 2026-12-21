// Static mesh integrity, navigation and combat tests for the production deck.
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
const V=THREE.Vector3,origin=new V(),f=facility
assert.equal(f.lots.length,16)
let triangles=0
for(const b of f.lots){
 assert(f.inside(b.x,b.z))
 b.root.traverse(m=>{
  if(!m.geometry)return
  for(const attr of Object.values(m.geometry.attributes))assert(attr.array.every(Number.isFinite))
  triangles+=m.geometry.attributes.position.count/3
 })
}
for(let i=-40;i<=40;i+=.25)for(const j of [-39,0,39]){
 assert(!f.inside(i,j,2.4)&&!f.inside(j,i,2.4))
}
for(const b of obstacles)assert(!f.inside(b.position.x,b.position.z,1.3))
let spawns=0
for(let x=-44;x<=44;x+=2)for(let z=-44;z<=44;z+=2){
 const p=f.push(new V(x,0,z))
 assert(!f.inside(p.x,p.z,.64))
 const t=Math.atan2(-p.x,-p.z)
 const b=f.spawn(p,t,11,1.9)||f.spawn(p,t,8,1.4)||f.spawn(p,t,6,1)
 assert(b,'no boss position for '+[x,z])
 assert.equal(f.ray(p,b,.6),1)
 spawns++
}
function travel(p,end){
 for(let i=0;i<1800;i++){
  if(p.distanceTo(end)<.25)return true
  const goal=f.waypoint(p,end)
  p.addScaledVector(goal.clone().sub(p).normalize(),.109)
  f.push(p)
 }
 return false
}
const pts=[origin]
for(const x of [-39,-19,0,19,39])for(const z of [-39,-18,0,18,39])pts.push(new V(x,0,z))
for(let i=0;i<pts.length;i++)for(let j=0;j<pts.length;j+=4){
 const p=pts[i].clone()
 assert(travel(p,pts[j]),'route '+pts[i].toArray()+' -> '+pts[j].toArray()+' at '+p.toArray())
}
const left=new V(-18,0,-8),right=new V(-4,0,-8)
assert(f.ray(left,right)<1)
player.group.position.copy(right)
const unit88=acquireEnemy('normal',left.x,left.z)
enemies.push(unit88)
const startAmmo=weapons.pistol.ammo
autoAimAndShoot()
assert.equal(weapons.pistol.ammo,startAmmo)
assert(!startRaid(unit88,player))
for(let i=0;i<650&&!unit88.action;i++){unit88.updateAI(player);f.push(unit88.group.position)}
assert(unit88.action)
assert.equal(f.ray(unit88.group.position,right),1)
for(let i=0;i<3;i++)f.update(i*100)
console.log('OK: 16 platforms, '+triangles+' triangles, '+spawns+' boss positions, bypass and cover')
`)
