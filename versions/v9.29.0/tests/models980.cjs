// Run with node tests/models980.cjs
const edition=process.env.EDITION||'pc'
const html=require('fs').readFileSync(__dirname+'/../'+edition+'/index.html','utf8');globalThis.HSA929={edition}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1])
const bundle={exports:{}}
new Function('module','exports',scripts.at(0))(bundle,bundle.exports)
const THREE=bundle.exports,assert=require('node:assert/strict')
const noop=()=>{},ctx0=new Proxy({createImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
function node(){const nodes={};return {setAttribute:noop,children:[],appendChild:noop,remove:noop,append(o){this.children.push(o)},style:{},classList:{add:noop,toggle:noop,remove:noop},addEventListener:noop,querySelector:k=>nodes[k]??=node(),getContext:()=>ctx0}}
const els={},document={getElementById:k=>els[k]??=node(),createElement:node,querySelector:node,querySelectorAll:()=>[],addEventListener:noop}
const innerWidth=1366,innerHeight=768,devicePixelRatio=1,matchMedia=()=>({matches:false}),addEventListener=noop,requestAnimationFrame=noop
THREE.WebGLRenderer=class{shadowMap={};domElement=node();setSize(){}setPixelRatio(){}render(s){s.updateMatrixWorld()}}
const window=globalThis;Object.assign(window,{innerWidth,innerHeight,addEventListener,devicePixelRatio,document,requestAnimationFrame})
document.body=node();document.body.appendChild=noop
global.setInterval=noop
const location={hash:process.argv[2]||"#branches"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop;startGame()
const costs=[],tris=[]
for(const key of ['knife','pistol','rifle','bomb'])for(let n=1;n<4;n++){
 choices970[key]=n
 for(let i=0;i<4;i++){
  player.rig.select(key,i,true);player.rig.tick(false)
  player.group.updateMatrixWorld(true)
  let meshes=0,total=0
  player.group.traverseVisible(m=>{
   if(!m.isMesh||!m.userData.batched)return
   meshes++
   const a=m.geometry.attributes
   total+=a.position.count/3
   if(m.material.vertexColors){
    assert.equal(a.color.count,a.position.count)
    assert(a.color.array.every(Number.isFinite))
   }
  })
  costs.push(meshes);tris.push(total)
  if(key==='pistol'&&n===2){
   const left=player.rig.muzzle(new THREE.Vector3(),-1),right=player.rig.muzzle(new THREE.Vector3(),1)
   assert(left.distanceTo(right)>.6)
  }
 }
}
console.log('Mean batched meshes',costs.reduce((a,b)=>a+b)/48,'mean triangles',tris.reduce((a,b)=>a+b)/48)
const before=JSON.stringify(choices970)
for(const id of ['forms','bodies'])labButton(id).children=Array.from({length:4},node)
const draw=createLab()
let now=100
draw(now)
for(let i=0;i<4;i++){
 labButton('forms').children[i].onclick()
 for(let j=0;j<4;j++){
  labButton('fork980').onclick()
  for(let k=0;k<6;k++)draw(now+=95)
  labButton('act').onclick()
  draw(now+=32)
  assert.equal(labButton('title980').textContent,j===3?'무기 진화 체험':branches970[['knife','pistol','rifle','bomb'][i]][j][0])
 }
}
assert.equal(JSON.stringify(choices970),before)
console.log('Lab 16 forms, firing, isolation OK')
`)
