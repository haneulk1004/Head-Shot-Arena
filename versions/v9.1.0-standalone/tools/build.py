from pathlib import Path
from base64 import b64encode
import re
base=Path(__file__).resolve().parent.parent
d=base.parent/'v9.1.0'/'dist'
def data(name,mime):
 return 'data:'+mime+';base64,'+b64encode((d/name).read_bytes()).decode()
s=(d/'index.html').read_text()
s=s.replace('const directTitan=', 'let directTitan=').replace('const directBoss=', 'let directBoss=')
s=s.replace('<nav>\n<button id="openLab">','''<nav>
<div id="play91"><button id="quickTitan" onclick="if(!preparing){directBoss=directTitan=true;startGame()}">몰튼 타이탄 연습</button>
<button id="quickBoss" onclick="if(!preparing){directBoss=true;directTitan=false;startGame()}">인페르노 연습</button></div>
<button id="openLab">''')
s=s.replace('</head>','''<style>
#start-screen #play91{position:absolute;display:flex;gap:8px;bottom:calc(100% + 9px);left:50%;transform:translateX(-50%)}
#start-screen #play91 button{background:#0c1a2bf2;border:1px solid #7392ac;color:#eafaff;height:clamp(33px,5vh,54px);width:clamp(130px,21vh,208px);font:700 clamp(13px,1.8vh,18px) system-ui;clip-path:none;border-radius:5px}
#start-screen #play91 #quickTitan{border-color:#ffac61;color:#ffbf80;background:#271714f5}
#start-screen #play91 button:hover{filter:brightness(1.4)}
#start-screen #play91:has(~ #launch8:disabled){opacity:.55;pointer-events:none}
</style></head>''')
s=s.replace("if(directBoss)document.getElementById('launch8')", "if(directBoss||directUpgrade)document.getElementById('play91').style.display='none'\nif(directBoss)document.getElementById('launch8')")
s=re.sub('<link rel="preload" as="image" [^>]+>','',s)
for css in ['weapons','upgrade']:
 s=re.sub('<link rel="stylesheet" href="'+css+r'.css[^>]+>',lambda m:'<style>'+(d/(css+'.css')).read_text()+'</style>',s)
for name in ['heads871.webp','siege.png']:
 s=s.replace('url('+name+')','url('+data(name,'image/'+name.split('.')[-1])+')')
import json
s=s.replace('function showLevelUpScreen(', 'const moduleImages91='+json.dumps({p.stem:data('modules/'+p.name,'image/webp') for p in (d/'modules').glob('*.webp')})+';\nfunction showLevelUpScreen(')
s=s.replace("modules/'+key+'.webp","'+moduleImages91[key]+'")
s=s.replace("const r=await fetch('arena-831.bin?v=882',{signal:AbortSignal.timeout(6500)})", "const r=await fetch('"+data('arena-831.bin','application/octet-stream')+"')")
(base/'index.html').write_text(s)
a=s.index("const notice=document.createElement('section')",s.index('function createRenderer()'))
b=s.index('throw error',a)+len('throw error')
s=s[:a]+'return flatArena()'+s[b:]
s=s.replace('function createRenderer(){',(base/'tools'/'flat91.js').read_text()+'\nfunction createRenderer(){')
s=s.replace('m.rotation.x=-pi/2;effects.add(m);return m','m.userData.flatMark=true;m.rotation.x=-pi/2;effects.add(m);return m').replace('parent.add(m);m.position.y=y;m.renderOrder=4','m.userData.flatMark=true;parent.add(m);m.position.y=y;m.renderOrder=4').replace("ball:group(effects)","ball:Object.assign(group(effects),{userData:{flatShot:true}})").replace('s.ball.visible=u>=0','s.ball.userData.flatShot=true;s.ball.visible=u>=0').replace('if(shell)shell.visible=k===1','if(shell)shell.userData.flatShot=true;if(shell)shell.visible=k===1').replace("m.rotation.order='YXZ';g.add(m)","m.userData.flatMark=true;m.rotation.order='YXZ';g.add(m)")
s=s.replace("if(!renderer.getContext)return\n renderer.render(scene,camera)","if(!renderer.getContext||renderer.flat)return\n renderer.render(scene,camera)")
(base/'index.html').write_text(s)
