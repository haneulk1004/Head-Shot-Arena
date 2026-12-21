// Build the game's Float32 samples before publication. Run node tools/bank.cjs.
const fs=require('fs'),path=require('path')
const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8')
const build=Function(html.slice(html.indexOf('function buildCue('),html.indexOf('const cueBank='))+';return buildCue')()
const shot=Function(html.slice(html.indexOf('function forgeShot('),html.indexOf('const shotBank='))+';return forgeShot')()
const cues=Array.from(html.matchAll(/data-cue="([^"]+)"/g),m=>m[1]).concat('spin882','load882','unfold882','jaw882','latch882','dive881','hit1','hit2','fast1','fast2','heavy1','heavy2','fast','empty','beam','zap','step0','step1','step2')
const files=[]
function add(name,pcm){
 const header=Buffer.alloc(36)
 header.write(name,0,31,'ascii');header.writeUInt32LE(pcm.length,32)
 files.push(header,Buffer.from(pcm.buffer,pcm.byteOffset,pcm.byteLength))
}
for(const id of cues)add(id,build(id))
for(const w of ['pistol','rifle'])for(let i=-1;i<2;i++)add('steel'+w+i,shot('steel',w,i))
const bank=Buffer.concat(files)
const file=path.join(__dirname,'../dist/arena-831.bin')
if(process.argv.includes('--check'))require('assert').deepStrictEqual(fs.readFileSync(file),bank)
else fs.writeFileSync(file,bank)
console.log(files.length/2,'buffers',bank.length,'bytes')
