// Run with node tests/hud981.cjs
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
const location={hash:process.argv[2]||"#normal"};document.getElementById("launch8").lastChild={};const timers=[];const setTimeout=(fn,ms)=>{if(ms===290||ms===0)timers.push(fn)}
eval(scripts.at(-1)+'\n'+String.raw`
AudioEngine.init=noop
const hud=id=>document.getElementById(id)
const state={}
hud('top-hud').classList.toggle=(k,v)=>state[k]=v
startGame()
function verify(life,max,points){
 assert.equal(hud('hp').textContent,String(life))
 assert.equal(hud('max981').textContent,String(max))
 assert.equal(hud('life981').style.transform,'scaleX('+life/max+')')
 assert.equal(state.low981,life<=40)
 assert.equal(state.critical981,life<=20)
 assert.equal(hud('score').textContent,points)
}
verify(100,100,'0')
lastDamageTime=0;dealDamageToPlayer(60);verify(40,100,'0')
lastDamageTime=0;dealDamageToPlayer(20);verify(20,100,'0')
applyUpgrade('heal');verify(75,110,'0')
score=999900
const target=acquireEnemy('normal',1,2);enemies.push(target);hitEnemy(target,1e6,'rifle')
verify(75,110,'1,000,000')
player.applyBossSkin();verify(200,200,'1,000,000')
lastDamageTime=0;dealDamageToPlayer(250)
verify(0,200,'1,000,000')
retryRun();verify(100,100,'0')
assert.equal(hud("portrait982").icon982,4)
const positions=new Set()
for(let tier=0;tier<4;tier++){
 player.titanLevel=tier
 for(const key of ["knife","pistol","rifle","bomb"])for(let fork=0;fork<4;fork++){
  currentWeapon=key;choices970[key]=fork;updateAmmoUI()
  const st=hud("portrait982").style;positions.add(st.backgroundImage||st.backgroundPosition)
 }
}
assert.equal(positions.size,64)
console.log("64 portrait positions and retry OK")
console.log('HUD: warning, critical, heal, million, evolution, death and retry OK')
`)
