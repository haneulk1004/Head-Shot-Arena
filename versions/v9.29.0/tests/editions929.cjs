// Run with node tests/editions929.cjs   PC and Mobile must be the same game: same code, numbers, characters, stages.
const fs=require('fs'),assert=require('node:assert/strict'),read=e=>fs.readFileSync(__dirname+'/../'+e+'/index.html','utf8')
const pc=read('pc'),mobile=read('mobile')
for(const [e,s] of [['pc',pc],['mobile',mobile]]){
 assert(s.includes(`window.HSA929={edition:"${e}"}`));assert(s.includes('V9.29.0'));assert(!/packs:|https?:\/\/(?!www\.w3\.org)[^"' ]+\.(js|json|css)/.test(s.match(/<script id="edition929">.*?<\/script>/)[0]))
}
const same=s=>s.replace(/<script id="edition929">.*?<\/script>/,'').replace(/<title>.*?<\/title>/,'').replace(/(V9\.29\.0) (PC|Mobile)/g,'$1').replace(/#start-screen:before\{background:url\(data:image\/webp;base64,[A-Za-z0-9+\/=]+\)/,'')
assert.equal(same(pc)===same(mobile),true,'editions differ in more than name, switch and title picture')
// stage packs: load once, hold while missing, retry, continue
const src=pc.match(/const packs929=\(\(\)=>\{[\s\S]*?\n\}\)\(\)/)[0]
;(async()=>{
 let up=false,asked=0,now=0;const box={style:{}}
 const window={HSA929:{packs:{2:'s2'}}},performance={now:()=>now},resultEl=()=>box,fetch=async()=>{asked++;if(!up)throw Error('offline');return {ok:true,json:async()=>({titan:1})}}
 const p=new Function('window','performance','resultEl','fetch','location',src+';return packs929')(window,performance,resultEl,fetch,{hash:''});p.into={}
 assert(p.has(1)&&!p.has(2)&&p.has(3));now=3000;assert.equal(p.hold(2),true);await new Promise(setImmediate);assert.equal(asked,1)
 now=3100;assert.equal(p.hold(2),true);assert.equal(asked,1);up=true;now=6000;p.hold(2);await new Promise(r=>setTimeout(r,5));assert.equal(asked,2)
 assert.equal(p.hold(2),false);assert.equal(p.into.titan,1);await p.load(2);assert.equal(asked,2)
 console.log('editions929 ok')
})()
