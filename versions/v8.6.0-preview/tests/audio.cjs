const fs=require('fs'),assert=require('node:assert/strict')
const text=fs.readFileSync(__dirname+'/../dist/index.html','utf8')
const shot=Function(text.slice(text.indexOf('function forgeShot('),text.indexOf('const shotBank='))+';return forgeShot')()
for (let mode of ['steel','dry','retro','press','arc','coil']){
 const mix=new Float32Array(3*32000)
 for(let [weapon,n,delay,start] of [['pistol',2,.6,0],['rifle',5,.18,1.45]]){
 let energy=0
 for(let j=0;j<Math.max(n,3);j++){
 const data=shot(mode,weapon,j%3-1)
 if(mode==='dry'||mode==='steel'){
  assert(data.length/32000<delay)
  assert(data.at(-1)===0)
  const power=a=>a.reduce((s,x)=>s+x*x,0)
  let tail=power(data.slice(32000*(weapon==='rifle'?.04:.06)))/power(data)
  console.log(weapon,j,'tail',tail.toFixed(5))
  assert(tail<.003)
 }
 if(j>=n)continue
 for(let i=0;i<data.length;i++){mix[i+Math.round((start+delay*j)*32000)]+=data[i];energy+=data[i]**2}
 }
 assert(energy>1)
 console.log(mode,weapon,Math.round(energy/n))
 }
 const peak=mix.reduce((v,x)=>Math.max(v,Math.abs(x)),0)
 console.log('peak',peak)
 assert(peak<.9)
}
