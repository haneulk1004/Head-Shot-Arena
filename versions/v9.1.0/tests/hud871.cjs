// Weapon HUD integration with game logic and mocked rendering.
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
const [blade,hand,auto,skull]=ammoSlots871
assert.deepEqual(ammoSlots871.map(x=>x.count.textContent),['∞','40','100','READY'])
assert.equal(hand.fill.style.width,'40%')
assert.equal(auto.el.querySelector('.capacity').textContent,'/ 300')
const flags={}
auto.el.classList.toggle=(name,on)=>flags[name]=on
selectHead871('rifle')
assert(auto.selected&&!hand.selected)
for(const [n,low,critical,empty] of [[91,false,false,false],[90,true,false,false],[31,true,false,false],[30,false,true,false],[1,false,true,false],[0,false,false,true]]){
 weapons.rifle.ammo=n;updateAmmoUI()
 assert.equal(auto.count.textContent,n?String(n):'EMPTY')
 assert.deepEqual([flags.low,flags.critical,flags['no-ammo']],[low,critical,empty])
}
function supply(){
 const box=new THREE.Group()
 box.type='ammo';box.createTime=Date.now();box.position.copy(player.group.position)
 scene.add(box);drops.push(box);cleanupObjects(drops)
}
supply()
assert.equal(auto.count.textContent,'15');assert.equal(auto.gain.textContent,'+15')
assert.equal(hand.count.textContent,'50');assert.equal(hand.gain.textContent,'+10')
weapons.rifle.ammo=298;weapons.pistol.ammo=99;updateAmmoUI()
supply()
assert.equal(auto.gain.textContent,'+2');assert.equal(hand.gain.textContent,'+1')
assert.equal(auto.fill.style.width,'100%')
const callbacks=[]
global.setTimeout=(fn,ms)=>{if(ms===1500)callbacks.push(fn)}
selectHead871('bomb');player.isMorphing=false;lastShotTime=0
selectHead871('bomb')
assert.equal(skull.count.textContent,'투척 중')
grenades[0].fuse=0;updateGrenades()
assert.equal(skull.count.textContent,'복귀 중')
selectHead871('knife')
callbacks.shift()()
assert.equal(skull.count.textContent,'READY')
assert(blade.selected)
endGame();retryRun()
assert.equal(hand.selected,true)
assert.deepEqual(ammoSlots871.map(x=>x.count.textContent),['∞','40','100','READY'])
console.log('OK: thresholds, real pickup deltas, skull, switching, restart')
`)
