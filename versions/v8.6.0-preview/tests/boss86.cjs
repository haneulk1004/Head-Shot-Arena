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
fight.choose(-1)
const seen=new Set()
for(let i=0;i<4400;i++){
 fight.step()
 const s=fight.state();seen.add(s.stage+'-'+s.k)
 if(!(i%10)){scene.updateMatrixWorld();fight.enemy.group.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))}
}
assert.equal(seen.size,13)
console.log('OK',seen)
`)
