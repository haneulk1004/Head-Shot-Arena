const fs=require('fs'),path=require('path')
const dir=path.resolve(process.argv[2]||__dirname+'/..')
const source=fs.readFileSync(dir+'/tests/stage90.cjs','utf8').split('const rng=')[0]
new Function('require','__dirname',source+`
let seed=92
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const center=new THREE.Vector3(),data=[],sizes=[]
for(let j=0;j<9;j++){
 const begin=performance.now()
 for(let i=0;i<1000;i++){
  createExplosionDebris(center,MATS.gear)
  cleanupObjects(debris,typeof shards915==='undefined'?undefined:shards915)
 }
 data.push(performance.now()-begin);sizes.push(debris.length)
}
clearField()
console.log('1000 blasts median ms, peak debris',data.sort((a,b)=>a-b)[4],Math.max(...sizes))
const samples=[],counts=[]
for(let j=0;j<12;j++){
 for(let i=0;i<36;i++)enemies.push(acquireEnemy('normal',(i%6)*3-9,Math.floor(i/6)*3-9))
 const t=performance.now()
 for(let i=0;i<150;i++){hp=100;simulateTick()}
 samples.push(performance.now()-t);clearField()
 counts.push(scene.children.length)
}
console.log('36 units x 150 ticks median ms, scene nodes after clear',samples.sort((a,b)=>a-b)[6],counts)
\x60)
`)(require,dir+'/tests')
