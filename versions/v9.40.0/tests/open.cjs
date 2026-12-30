// The game file is packed. This gives back the page text with its scripts unpacked, as the tests read them.
const fs=require('fs'),zlib=require('node:zlib')
module.exports=file=>{
 const page=fs.readFileSync(file,'utf8'),take=id=>page.match(new RegExp('<script type="text/plain" id="'+id+'">([^<]*)</script>\\n?'))
 const all=new Uint8Array(zlib.gunzipSync(Buffer.from(take('pack1260')[1],'base64'))),text=(a,b)=>Buffer.from(all.subarray(a,b)).toString('utf8')
 const n=new DataView(all.buffer,all.byteOffset).getUint32(0,true),head=JSON.parse(text(4,4+n));let at=4+n
 const [three,game]=head.code.map(k=>text(at,at+=k)),bins=[]
 for(const [len,w,st,d] of head.bins){
  const q=all.subarray(at,at+len),o=new Uint8Array(len),c=len/w/st;at+=len;let r=0
  for(let k=0;k<st;k++){let v=0;for(let i=0;i<c;i++){const x=w===2?q[r+i]|q[r+c+i]<<8:q[r+i];v=d?v+x:x;const p=(i*st+k)*w;o[p]=v;if(w===2)o[p+1]=v>>8}r+=c*w}
  bins.push(o)
 }
 globalThis.HSA1260={bins,str:k=>typeof k==='string'?atob(k):Buffer.from(bins[k]).toString('latin1'),of:(k,A)=>new A(bins[k].slice().buffer)}
 const at0=page.indexOf('<script type="text/plain" id="pack1260">')
 return '<script>'+three+'</script>\n'+page.slice(0,at0)+'<script>'+game+'</script>'
}
