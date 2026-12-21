// Run with node tests/combat.cjs. Game logic and Three.js transforms run without GPU or audio.
const html=require('fs').readFileSync(__dirname+'/../dist/boss.html','utf8')
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
eval(scripts.at(-1)+'\n'+String.raw`
const fight=bossFight86()
for(let i=0;i<5;i++){
 fight.choose(i)
 for(let t=0;t<265;t++)fight.step()
 assert.equal(fight.state().hits,1,'hit '+i)
 fight.choose(i)
 for(let t=0;t<262;t++){keys.d=t>42&&t<(i===0?76:140);keys.s=i===0&&t>42&&t<83;fight.step()}
 assert.equal(fight.state().hits,0,'dodge '+i)
 assert.equal(fight.state().avoid,1)
}
// Head transitions, launch transforms and mid-flight cancellation.
keys.d=keys.s=false
const world=name=>scene.getObjectByName(name).getWorldPosition(new THREE.Vector3())
const run=n=>{for(let j=0;j<n;j++)fight.step()}
const ready=id=>{fight.choose(id);run(42+fight.state().wind)}
ready(0)
for(let j=0;j<7;j++)assert(world('Tracer '+j).distanceTo(world('Muzzle '+(j%6)))<1e-6)
const fragments=scene.getObjectByName('Magma impacts')
assert.equal(fragments.instanceColor.count,126)
assert(fragments.instanceColor.array.some(x=>x>.9))
const mag=scene.getObjectByName('Magma core'),tail=scene.getObjectByName('Ember tails')
assert.equal(mag.count,7)
assert(mag.geometry.attributes.color.count===mag.geometry.attributes.position.count)
for(let j=0;j<6;j++)assert(scene.getObjectByName('Port flare '+j).visible)
run(26);assert.equal(mag.count,14)
run(27);assert.equal(mag.count,21);assert.equal(tail.count,21)
for(const m of [mag,tail])assert(m.instanceMatrix.array.every(Number.isFinite))
ready(1)
assert(!mag.visible&&!tail.visible)
assert(world('Cannon shell 0').distanceTo(world('Cannon bore'))<1e-6)
const before=world('Cannon bore')
run(5);assert(world('Cannon bore').z<before.z-.2)
ready(4)
assert(!scene.getObjectByName('Cannon shell 0').visible)
const head=scene.getObjectByName('Inferno Skull'),coupling=scene.getObjectByName('Inferno coupling')
run(40)
assert(head.position.length()>3&&coupling.visible&&!fight.enemy.hybrid.head.visible)
assert.equal(head.parent.children.filter(x=>x.visible&&x.name.startsWith('Inferno ')).length,2)
run(40);assert(head.position.length()<.00001)
run(1);fight.choose(2);run(121);assert(!head.visible)
fight.choose(0);run(1);assert.equal(fight.enemy.hybrid.trunk.rotation.x,0)
// Hold position until lock, then step across the edge. No damage until touchdown.
for(const offset of [1.62,1.64]){
 fight.choose(3)
 keys.d=keys.s=false
 for(let i=0;i<42;i++)fight.step()
 const center=player.group.position.clone()
 player.group.position.x+=offset
 const rocket=scene.getObjectByName('Inferno missile')
 const target=scene.getObjectByName('Impact target')
 assert(target.visible)
 assert.equal(target.scale.x,1.63)
 for(let j=0;j<107;j++)fight.step()
 assert.equal(fight.state().hits,0)
 assert(rocket.visible&&rocket.position.y<.7)
 assert.equal(target.position.x,center.x)
 assert(rocket.quaternion.toArray().every(Number.isFinite))
 fight.step()
 assert.equal(fight.state().hits,offset<1.63?1:0)
 assert(!rocket.visible&&!target.visible)
}
fight.choose(-1)
const seen=new Set()
for(let i=0;i<4400;i++){
 fight.step()
 const s=fight.state();seen.add(s.stage+'-'+s.k);if(s.k===3&&s.t===42)assert.equal(s.count,[1,1,3,5][s.stage])
 if(!(i%10)){scene.updateMatrixWorld();fight.enemy.group.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))}
}
assert.equal(seen.size,13)
console.log('OK',seen)
`)
