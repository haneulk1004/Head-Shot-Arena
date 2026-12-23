// Node from site root. Writes transparent atlas to standard output using ImageMagick.
const html=require('fs').readFileSync('dist/index.html','utf8')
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
const size=384,W=size*8,rgb=Buffer.alloc(W*W*4),depth=new Float32Array(W*W).fill(-1000)
for(let i=0;i<4;i++)for(let k982=0;k982<4;k982++)for(let n=0;n<4;n++){
 const idx=i*16+k982*4+n,ox=idx%8*size,oy=Math.floor(idx/8)*size
 const scale=size/[1.98,2.38,3.01,3.09][i]*(k982===2&&n===2?.86:1)
 const group=new THREE.Group(),bodyGroup=new THREE.Group(),headGroup=new THREE.Group()
 group.add(bodyGroup);bodyGroup.add(headGroup)
 const rig=arenaRig({group,bodyGroup,headGroup,preview:true,branch980:n,spawnMorphParticles(){}})
 rig.select(['knife','pistol','rifle','bomb'][k982],i,true);rig.tick(false)
 group.rotation.set(.205,.71,0);group.updateMatrixWorld(true)
 const box=new THREE.Box3()
 headGroup.traverseVisible(o=>{if(o.isMesh&&o.userData.batched)box.expandByObject(o)})
 const offsetX=Math.min(size*.455,size*.972-box.max.x*scale)
 const offsetY=Math.max(size*.04+box.max.y*scale,size*.78+[.86,1.22,1.69,1.69][i]*scale)
 bodyGroup.children[2].visible=false
 group.traverseVisible(m=>{
 if(!m.isMesh||!m.userData.batched)return
 const a=m.geometry.attributes,v=new THREE.Vector3()
 function project(j){v.fromBufferAttribute(a.position,j).applyMatrix4(m.matrixWorld);return [ox+offsetX+v.x*scale,oy+offsetY-v.y*scale,v.z]}
 for(let k=0;k<a.position.count;k+=3){
 const [x,y,z]=project(k),[X,Y,Z]=project(k+1),[u,w,t]=project(k+2),D=(X-x)*(w-y)-(Y-y)*(u-x)
 if(D>=0)continue
 v.fromBufferAttribute(a.normal,k).transformDirection(m.matrixWorld)
 const intensity=m.material.isMeshBasicMaterial?1:.49+.55*Math.max(0,v.y*.73+v.z*.56-v.x*.4)
 for(let j=Math.floor(Math.min(y,Y,w));j<=Math.max(y,Y,w);j++)for(let l=Math.floor(Math.min(x,X,u));l<=Math.max(x,X,u);l++){
 if(l<ox||l>=ox+size||j<oy||j>=oy+size)continue
 const q=((l-x)*(w-y)-(j-y)*(u-x))/D,r=((j-y)*(X-x)-(l-x)*(Y-y))/D
 if(q<0||r<0||q+r>1)continue
 const d=z+(Z-z)*q+(t-z)*r,o=j*W+l
 if(d<depth[o])continue
 depth[o]=d
 rgb[o*4+3]=255;for(let c=0;c<3;c++)rgb[o*4+c]=Math.min(255,255*intensity*a.color.array[k*3+c])
 }
 }
 })
}
process.stdout.write(require('child_process').execFileSync('convert',['-size',W+'x'+W,'-depth','8','rgba:-','-resize','1536x1536','-quality','90','webp:-'],{input:rgb,maxBuffer:4e6}))
`)
