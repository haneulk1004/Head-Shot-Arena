async function bootBossLab(){
 const panel=document.createElement('section')
 panel.id='raid86'
 panel.innerHTML=`<style>
 #raid86{position:fixed;inset:0;z-index:99999;pointer-events:none;color:#e0edff;font:600 clamp(12px,1vw,16px) system-ui;text-align:center;background:linear-gradient(#050e1de8,transparent 22%,transparent 74%,#050e1df7)}
 #raid86 button,#raid86 a{pointer-events:auto;cursor:pointer;font:inherit;background:#102039ea;border:1px solid #425573;border-radius:8px;color:#dae7ff;text-decoration:none;padding:.6em .9em}
 #raid86 button:hover,#raid86 button[aria-pressed=true]{background:#66f5db;color:#061729}
 #raid86 header,#raid86 nav{display:flex;align-items:center;gap:6px;justify-content:center;flex-wrap:wrap}
 #raid86 header{padding:1em 4vw;justify-content:space-between}
 #raid86 b{font:900 1.08em monospace;color:#68f6de;letter-spacing:.08em}
 #raid86 footer{position:absolute;bottom:3%;width:100%}
 #raid86 h2{font-size:1.5em;margin:0 0 .3em;color:#ffbd71}
 #raid86 p{margin:.4em 0 .8em;text-shadow:0 1px 4px black}
 #raid86 progress{width:min(340px,65vw);height:6px;accent-color:#ff874b}
 #raid86 output{font-variant-numeric:tabular-nums}
 @media(max-width:640px),(max-height:520px){#raid86 button,#raid86 a{padding:.45em}#raid86 header{padding:5px}#raid86 b{font-size:11px}#raid86 footer{bottom:5px}#raid86 h2{font-size:14px}#raid86 p{margin:3px}#raid86 nav{gap:3px}}
 </style><header><b>V8.8.3 / BOSS LAB</b><output>준비 중</output><div><button id="mute86">소리 켜기</button> <a href="./">생존 모드로</a></div></header>
 <h2>보스 무기 조립 중</h2><progress max="1" value="0"></progress>
 <footer><p></p><nav></nav></footer>`
 document.body.appendChild(panel)
 const el=s=>panel.querySelector(s)
 document.getElementById('start-screen').style.display='none'
 clearInterval(timerInterval)
 await loadSamples().catch(console.error)
 const fight=bossFight86()
 isGameStarted=true
 touchArea.style.pointerEvents='auto'
 let paused=false,muted=true,prev=0,acc=0
 const volume=AudioEngine.masterVol||.4
 AudioEngine.masterVol=0
 el('#mute86').onclick=()=>{
  AudioEngine.init();muted=!muted;AudioEngine.masterVol=muted?0:volume
  el('#mute86').textContent=muted?'소리 켜기':'소리 끄기'
  if(!muted)soundFX('jab')
 }
 const buttons=['전체 연계',...arsenal86,'일시정지'].map((name,i)=>{
  const btn=document.createElement('button');btn.textContent=name;el('nav').append(btn)
  btn.onclick=()=>{
   clearDirections()
   if(i===6)paused=!paused
   else{fight.choose(i-1);paused=false}
   buttons[6].textContent=paused?'계속하기':'일시정지'
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===6?paused:j===fight.state().manual+1))
   btn.blur()
  }
  return btn
 })
 buttons[0].setAttribute('aria-pressed',true)
 let speed=1
 const slow=document.createElement('button')
 slow.textContent='0.5×';slow.setAttribute('aria-pressed','false')
 slow.onclick=()=>{
  speed=speed===1?.5:1
  slow.setAttribute('aria-pressed',String(speed===.5));slow.blur()
 }
 el('nav').append(slow)
 const entry=['#gatling','#cannon','#blade','#missile','#skull'].indexOf(location.hash)
 if(entry>=0)buttons[entry+1].click()
 const tip=['탄막 사이로 이동','착탄 원 밖으로 이동','돌진 경로와 회전 범위 이탈','폭격 지점 사이로 이동','돌아오는 머리까지 옆으로 피하기']
 const mode=matchMedia('(pointer:coarse)').matches?'왼쪽 드래그':'WASD · 방향키'
 window.addEventListener('blur',clearDirections)
 function frame(now){
  requestAnimationFrame(frame)
  if(document.hidden||paused){prev=now;return}
  acc+=speed*Math.min(100,now-(prev||now));prev=now
  while(acc>=1000/60){fight.step();acc-=1000/60}
  const {stage,k,t,manual,hits,avoid,wind,end,damaged}=fight.state(),a=t-42-wind
  const phase=t<42?'조립':a<0?'예고':a<end?'공격':'냉각'
  const action=['총열 회전','포신 충전','칼날 전개','발사대 전개','분리 준비']
  const firing=['연사','포격',a<25?'돌진':'회전 참격',a<36?'낙하':'착탄',a<40?'투척':'회수']
  const status=t<42?phase:a<0?action[k]:a<end?firing[k]:k===4?'재결합':phase
  el('h2').textContent=arsenal86[k]+'  /  '+status+(damaged?' · 피격':'')
  el('progress').value=t<42?t/42:a<0?1+a/wind:a<end?a/end:1
  el('output').textContent=(manual<0?'HP '+['100–70','70–40','40–15','15–0'][stage]+'%':'반복 훈련')+'　회피 '+avoid+' · 피격 '+hits
  el('p').textContent=mode+' 이동　/　'+tip[k]
  const zoom=Math.max(1,1.02/camera.aspect)
  camera.position.set(0,22*zoom,1+16*zoom);camera.lookAt(0,0,1)
  player.rig.tick(keys.w!==keys.s||keys.a!==keys.d)
  foundry.update(now);facility.update(now);renderer.render(scene,camera)
 }
 requestAnimationFrame(frame)
}
