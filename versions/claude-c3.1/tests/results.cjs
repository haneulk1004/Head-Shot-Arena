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
startGame()
renderer.getContext=noop
resultEl('figure').clientWidth=460
resultEl('figure').clientHeight=510
for(let stage=0;stage<3;stage++)for(const id of Object.keys(weapons)){
 player.titanLevel=stage
 changeWeapon(id)
 const target=acquireEnemy('normal',1,1)
 enemies.push(target)
 hitEnemy(target,1000,id)
 assert.equal(records.by[id].damage,55)
 assert.equal(records.normal,1)
 const boss=acquireEnemy('boss',4,3)
 enemies.push(boss)
 hitEnemy(boss,9999,'barrel')
 assert.equal(records.boss,1)
 assert.equal(score,200)
 endGame()
 portrait.paint(endedAt+1000)
 assert.equal(resultEl('final-score').textContent,'200')
 assert(resultEl('loadout').textContent.endsWith(labels[id]))
 resultEl('detailToggle').onclick()
 assert.equal(resultEl('breakdown').hidden,false)
 assert(resultEl('breakdown').innerHTML.includes('50%'))
 retryRun()
 assert(isGameStarted&&!isGameOver&&!isPaused)
 assert.equal(score+gameTime+records.normal+records.boss+player.titanLevel+enemies.length+drops.length,0)
 assert.equal(player.rig.type(),'pistol')
 assert.equal(obstacles.filter(o=>o.type==='barrel').length,6)
 assert.equal(hp,100)
}
endGame()
assert(!resultEl('breakdown').innerHTML.includes('NaN'))
console.log('OK - 12 forms, damage caps, boss, barrel, retry and zero kills')
`)
