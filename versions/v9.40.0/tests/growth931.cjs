// node tests/growth931.cjs "#growth" or "#normal"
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
const saved={},localStorage={getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v};const location={hash:process.argv[2]||"#growth",reload:noop};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
startGame()
const key='headshot.survival.best.v1'
saved[key]='197'
const practice=location.hash==='#growth'
assert.equal(practice930,practice)
assert(Object.values(ranks930).every(r=>r===(practice?2:0)))
score=24680;endGame()
assert.equal(saved[key],practice?'197':'24680')
assert.equal(resultEl('best').textContent.includes('기록 제외'),practice)
retryRun()
assert(Object.values(ranks930).every(r=>r===(practice?2:0)))
if(practice){
 endGame();resultEl('home').onclick();assert.equal(location.hash,'')
}else{
 endGame();practice930=true;retryRun()
 score=30000;endGame();assert.equal(saved[key],'24680')
}
retryRun()
const mob=(x,z)=>{
 const e=acquireEnemy('normal',x,z);e.hp=1000;enemies.push(e);return e
}
for(const rank of [1,2])for(let i=0;i<16;i++){
 clearField();ranks930.knife=rank
 const a=i*Math.PI/8,x=Math.sin(a),z=Math.cos(a)
 player.group.position.set(0,0,0);player.group.lookAt(new THREE.Vector3(5*x,0,5*z))
 wave930()
 const w=waves930[0]
 if(rank===2)for(let t=0;t<16;t++)tick930()
 const front=mob(1.8*x,1.8*z),rear=mob(-1.2*x,-1.2*z)
 tick930()
 const yaw=w.mesh.rotation.y
 assert(w.dir.dot(new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)))>.999999)
 assert(front.hp<1000&&rear.hp===1000)
}
console.log('Record isolation, retry, home, and 32 directional hit cases OK')
`)
