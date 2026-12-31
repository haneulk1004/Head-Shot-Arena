// Run with node run-tests.cjs   Runs every test in parallel processes and fails if any of them fails.
const {execFile}=require('node:child_process'),fs=require('fs'),os=require('os')
const hashes={'evolution990.cjs':['#evo1','#evo2','#evo3','#evo4'],'view922.cjs':['#boss','#titan','#volt','#nemesis']}
const runs=fs.readdirSync(__dirname+'/tests').filter(f=>f.endsWith('.cjs')&&f!=='open.cjs').flatMap(f=>(hashes[f]||[null]).map(h=>h?[f,h]:[f]))
const env={...process.env,EDITION:process.env.EDITION||'pc'},limit=Math.min(8,os.availableParallelism(),runs.length)
let next=0,open=limit,failed=0
function start(){
 if(next===runs.length){if(!--open)console.log(runs.length-failed+'/'+runs.length+' passed');return}
 const [file,...args]=runs[next++],name=[file,...args].join(' ')
 execFile(process.execPath,[__dirname+'/tests/'+file,...args],{cwd:__dirname,env,timeout:120000,maxBuffer:1<<26},(error,out,err)=>{
  if(error){failed++;process.exitCode=1;console.log('FAIL',name);console.log((out+err||error.message).slice(-2000))}
  else console.log('ok  ',name)
  start()
 })
}
for(let i=0;i<limit;i++)start()
