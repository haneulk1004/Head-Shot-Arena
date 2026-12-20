const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../dist/index.html','utf8')
const build=Function(src.slice(src.indexOf('function buildCue('),src.indexOf('const cueBank='))+';return buildCue')()
const cues=[...src.matchAll(/data-cue="([^"]+)"/g)].map(x=>x[1]).concat('hit1','hit2','fast1','fast2','heavy1','heavy2','fast','empty','beam','zap','step0','step1','step2')
const fingerprints=new Set()
for(const name of cues){
 const snd=build(name),peak=snd.reduce((a,b)=>Math.max(a,Math.abs(b)),0)
 assert(peak>.01&&peak<=.6,name)
 assert(Math.abs(snd.at(-1))<.001,name)
 fingerprints.add(require('crypto').createHash('sha256').update(snd).digest('hex'))
}
assert.equal(fingerprints.size,cues.length)
console.log('verified',cues.length,'unique sounds')
