"""Apply Claude C5 on top of a Claude C4 dist/index.html.

Level-up screen: colour per weapon head, head icons, level pips, mastery note, current build strip,
0.4 s input lock, keys 1 to 3, cards stacked on phones.
Weapon slots: head icons, Korean names, upgrade pips, ammo bars, the skull's return ring, and a
2 by 2 thumb cluster at the bottom right on portrait phones.
Usage: python3 patch_c5.py path/to/index.html
"""
import json
import sys

path = sys.argv[1]
s = open(path, encoding='utf8').read()


def swap(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)


ICON = {
    'knife': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M6 18L19 5"/><path d="M4 14l6 6"/><path d="M5 19l-2 2"/></svg>',
    'pistol': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 7h16v4h-6l-1.5 2.5h-3L7.5 19H4.5l1-6H3z"/><path d="M19 8h2"/></svg>',
    'rifle': '<svg viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 10h17l2-2h3v4h-7l-2 3h-3v-2H9l-2 5H4l1.5-5H2z"/></svg>',
    'bomb': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3a7 7 0 0 0-7 7v3l2 2v3h10v-3l2-2v-3a7 7 0 0 0-7-7z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="11" r="1.5"/><path d="M10 18v-2M12 18v-2M14 18v-2"/></svg>',
    'shared': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7.5 4.2v9.6L12 21l-7.5-4.2V7.2z"/><path d="M12 8v8M8 12h8"/></svg>',
}

# 1. Weapon slots: icons, Korean names, pips, ammo bars and the skull ring.
start = s.index('<div class="weapon-hud">')
end = s.index('''<div class="weapon-slot" id="slot-bomb" onclick="changeWeapon('bomb')"><span>4</span> SKULL</div>''', start)
end = s.index('</div>', end + 10) + len('</div>')
end = s.index('</div>', end) + len('</div>')
ring = ('<svg class="ws-ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/>'
        '<circle id="ring-bomb" cx="20" cy="20" r="18" style="stroke-dashoffset:0"/></svg>')


def slot(w, key, name, extra, active=False):
    return (f'<div class="weapon-slot{" active" if active else ""}" id="slot-{w}" onclick="changeWeapon(\'{w}\')" '
            f'role="button" aria-label="{key} {name}" style="--c:var(--w-{w})">'
            f'<b class="ws-key">{key}</b><i class="ws-icon">{ring if w == "bomb" else ""}{ICON[w]}</i>'
            f'<b class="ws-name">{name}</b><i class="ws-pips" id="pips-{w}"></i>{extra}</div>')


ammo = lambda w, n: f'<em class="ws-ammo"><i class="ws-bar"><i class="ws-fill" id="fill-{w}"></i></i><em class="ammo-count" id="ammo-{w}">{n}</em></em>'
s = s[:start] + ('<div class="weapon-hud" role="toolbar" aria-label="무기 머리 선택">\n                '
                 + slot('knife', 1, '세이버', '<em class="ws-state">무한</em>') + '\n                '
                 + slot('pistol', 2, '권총', ammo('pistol', 50), True) + '\n                '
                 + slot('rifle', 3, '라이플', ammo('rifle', 100)) + '\n                '
                 + slot('bomb', 4, '스컬', '<em class="ws-state" id="state-bomb">던지기</em>') + '\n            </div>') + s[end:]

# 2. Level-up screen markup.
swap('''<div id="levelup-screen" class="fullscreen-overlay">
        <h1 style="font-size: 40px; color:#00d2d3;">LEVEL UP!</h1>
        <p style="color:#fff;">SELECT UPGRADE MODULE</p>
        <div class="card-container" id="upgrade-cards"></div>
    </div>''',
     '''<div id="levelup-screen" class="fullscreen-overlay" role="dialog" aria-labelledby="lvl-title">
        <div class="lvl-pill" id="lvl-pill">LV 2</div>
        <h1 id="lvl-title">레벨 업</h1>
        <p class="lvl-sub">강화 하나를 고르세요<span class="lvl-keys">. 키보드 1, 2, 3으로도 고를 수 있습니다.</span></p>
        <div class="card-container" id="upgrade-cards"></div>
        <div id="build-strip"></div>
    </div>''')

# 3. Styles, added last so they win over the older rules.
CSS = r'''<style id="c5-ui">
:root{--w-knife:#3db4ff;--w-pistol:#f5b544;--w-rifle:#9fd35a;--w-bomb:#ff5d4f;--w-shared:#8e99a8;--c5-font:'Pretendard','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',system-ui,sans-serif}
#top-hud .weapon-hud{gap:10px;align-items:flex-start}
#top-hud .weapon-slot{box-sizing:border-box;position:relative;width:100px;height:136px;padding:26px 8px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(9,14,24,.9);border:1.5px solid #3a4658;border-radius:12px;color:var(--c);font-family:var(--c5-font);transform:none;opacity:1;transition:transform .12s,box-shadow .12s,border-color .12s}
#top-hud .weapon-slot.active{border:2px solid var(--c);background:color-mix(in srgb,var(--c) 18%,rgba(9,14,24,.92));transform:translateY(-4px);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 25%,transparent),0 8px 18px rgba(0,0,0,.45)}
#top-hud .weapon-slot.no-ammo{border:1.5px dashed #ff5d4f;opacity:1}
#top-hud .weapon-slot.no-ammo .ws-icon{opacity:.45}
#top-hud .weapon-slot .ws-key{position:absolute;top:7px;left:9px;margin:0;font:800 12px/1 var(--c5-font);color:#c5cfdb}
#top-hud .weapon-slot .ws-icon{position:relative;width:42px;height:42px;display:flex;align-items:center;justify-content:center}
#top-hud .weapon-slot .ws-icon>svg:not(.ws-ring){width:38px;height:38px}
#top-hud .weapon-slot .ws-name{font:700 13px/1.2 var(--c5-font);color:#e6edf5}
#top-hud .weapon-slot.active .ws-name{color:#fff;font-weight:900}
#top-hud .weapon-slot em,#top-hud .weapon-slot i{font-style:normal}
#top-hud .weapon-slot .ws-state{font:700 11px/1.2 var(--c5-font);color:#8d9bad}
#top-hud .weapon-slot .ws-ammo{display:flex;align-items:center;gap:6px;width:100%}
#top-hud .weapon-slot .ws-bar{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.14);overflow:hidden}
#top-hud .weapon-slot .ws-fill{display:block;height:100%;width:100%;background:var(--c);border-radius:3px}
#top-hud .weapon-slot .ammo-count{position:static;font:800 10px/1 var(--c5-font);color:#e6edf5;white-space:nowrap}
#top-hud .weapon-slot.no-ammo .ammo-count{color:#ff7d71}
#top-hud .weapon-slot .ws-ring{position:absolute;inset:0;width:42px;height:42px;transform:rotate(-90deg)}
.ws-ring circle{fill:none;stroke:rgba(255,255,255,.12);stroke-width:2.5}
.ws-ring circle+circle{stroke:var(--w-bomb);stroke-dasharray:113.1;stroke-linecap:round}
#slot-bomb.headless .ws-icon>svg:not(.ws-ring){width:24px;height:24px;opacity:.55}
#slot-bomb.headless .ws-state{color:#ff9a90}
.ws-pips,.uc-steps,.bs-item{display:flex;align-items:center;gap:4px}
.pip{display:block;width:8px;height:8px;border-radius:50%;border:1.5px solid var(--c);box-sizing:border-box}
.pip.on{background:var(--c)}
#levelup-screen{background:rgba(5,9,16,.86);gap:14px;font-family:var(--c5-font);color:#eef3f8}
#levelup-screen .lvl-pill{font:900 13px/1 var(--c5-font);letter-spacing:.2em;color:#0b1220;background:#3ee6f0;padding:5px 12px;border-radius:999px}
#levelup-screen h1{margin:0;font-size:46px;font-weight:900;font-style:normal;letter-spacing:0;color:#fff;-webkit-text-fill-color:#fff;background:none;text-shadow:none}
#levelup-screen .lvl-sub{margin:0 0 10px;font-size:15px;color:#b9c6d6}
#upgrade-cards.card-container{display:flex;gap:24px;margin:0;align-items:stretch}
.upgrade-card{all:unset;box-sizing:border-box;cursor:pointer;width:268px;min-height:300px;position:relative;background:#0e1726;border:2px solid var(--c);border:2px solid color-mix(in srgb,var(--c) 55%,transparent);border-radius:14px;padding:22px 22px 20px;display:flex;flex-direction:column;gap:12px;color:#eef3f8;font-family:var(--c5-font);text-align:left;box-shadow:0 18px 40px rgba(0,0,0,.5);transition:transform .15s,box-shadow .15s,border-color .15s,opacity .2s}
.upgrade-card:hover,.upgrade-card:focus-visible{transform:translateY(-6px);border-color:var(--c);box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 25%,transparent),0 18px 40px rgba(0,0,0,.5);outline:none}
.upgrade-card.is-now{border-color:var(--c)}
#upgrade-cards.locked .upgrade-card{opacity:.55;pointer-events:none}
.uc-band{position:absolute;top:0;left:0;right:0;height:6px;background:var(--c);border-radius:12px 12px 0 0}
.uc-key{position:absolute;top:18px;right:18px;width:28px;height:28px;border-radius:7px;border:1.5px solid #6f7f94;font:800 13px/1 var(--c5-font);color:#dfe7f1;display:flex;align-items:center;justify-content:center}
.uc-head{display:flex;align-items:center;gap:12px}
.uc-icon{flex:none;width:56px;height:56px;border-radius:50%;background:color-mix(in srgb,var(--c) 16%,transparent);color:var(--c);display:flex;align-items:center;justify-content:center}
.uc-icon svg{width:32px;height:32px}
.uc-meta{display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.card-tag,.card-kind{font-size:13px;font-weight:700;color:var(--c)}
.uc-now{font-size:11px;font-weight:800;color:#0b1220;background:var(--c);padding:2px 8px;border-radius:999px}
.upgrade-card .card-title{font-size:24px;font-weight:900;color:#fff;margin:0}
.upgrade-card .card-desc{font-size:14px;line-height:1.55;color:#c9d3df;text-align:left;margin:0;padding:0}
.upgrade-card .card-title,.upgrade-card .card-tag,.upgrade-card .card-kind{text-align:left}
.uc-foot{margin-top:auto;display:flex;flex-direction:column;gap:10px}
.uc-steps .pip{width:10px;height:10px;border-width:2px}
.uc-steps-label,.uc-note{font-size:12px;color:#9aa8ba}
.uc-lv{font-size:12px;font-weight:800;color:var(--c);margin-left:4px}
.uc-mastery{font-size:12px;font-weight:800;color:#fff;background:color-mix(in srgb,var(--c) 14%,transparent);border:1px solid color-mix(in srgb,var(--c) 50%,transparent);border-radius:8px;padding:6px 10px}
#build-strip{display:flex;align-items:center;gap:18px;margin-top:12px;background:rgba(10,16,27,.92);border:1px solid #263246;border-radius:12px;padding:12px 18px}
#build-strip .bs-label{font-size:13px;font-weight:700;color:#9aa8ba}
#build-strip .bs-item{gap:6px;color:var(--c)}
#build-strip .bs-item svg{width:20px;height:20px}
#build-strip .bs-name{font-size:13px;color:#e6edf5;margin-right:2px}
@media (max-width:780px){
 #top-hud .weapon-hud{gap:6px}
 #top-hud .weapon-slot{flex:1;width:auto;height:96px;padding:20px 4px 6px;gap:3px}
 #top-hud .weapon-slot .ws-icon,#top-hud .weapon-slot .ws-ring{width:30px;height:30px}
 #top-hud .weapon-slot .ws-icon>svg:not(.ws-ring){width:26px;height:26px}
 #top-hud .weapon-slot .ws-name{font-size:11px}
 #top-hud .weapon-slot .ws-state{font-size:10px}
}
@media (max-width:780px) and (orientation:portrait){
 #top-hud .weapon-hud{position:fixed;right:14px;bottom:calc(34px + env(safe-area-inset-bottom));width:168px;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #top-hud .weapon-slot{width:auto;height:80px;padding:8px 6px;justify-content:center;border-radius:14px}
 #top-hud .weapon-slot.active{transform:none}
 #top-hud .weapon-slot .ws-key{display:none}
 #top-hud .weapon-slot .ws-ammo .ws-bar{height:4px}
}
@media (max-width:600px){
 #levelup-screen{justify-content:flex-start;padding:56px 16px 20px;box-sizing:border-box;overflow:auto;gap:8px;background:rgba(5,9,16,.96)}
 #levelup-screen h1{font-size:32px}
 #levelup-screen .lvl-keys{display:none}
 #upgrade-cards.card-container{flex-direction:column;gap:12px;width:100%;max-width:420px}
 .upgrade-card{width:100%;min-height:0;display:grid;grid-template-columns:52px minmax(0,1fr);grid-template-areas:"icon meta" "icon title" "icon desc" "icon foot";column-gap:12px;row-gap:4px;padding:14px 14px 14px 12px;border-left:6px solid var(--c)}
 .upgrade-card:hover{transform:none}
 .uc-band,.uc-key{display:none}
 .uc-head{display:contents}
 .uc-icon{grid-area:icon;width:52px;height:52px}
 .uc-meta{grid-area:meta;flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px}
 .upgrade-card .card-title{grid-area:title;font-size:19px}
 .upgrade-card .card-desc{grid-area:desc;font-size:13px}
 .uc-foot{grid-area:foot;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px;margin-top:2px}
 .uc-mastery{padding:0;border:0;background:none;font-size:11px}
 #build-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 14px;width:100%;max-width:420px;box-sizing:border-box;margin-top:auto}
 #build-strip .bs-label{grid-column:1/-1}
 #build-strip .bs-item svg{display:none}
 #build-strip .bs-name{width:44px}
}
@media (prefers-reduced-motion:reduce){.upgrade-card,#top-hud .weapon-slot{transition:none}.upgrade-card:hover,.upgrade-card:focus-visible{transform:none}}
</style>
</head>'''
swap('</head>', CSS)

# 4. Card data and rendering.
swap('''        function headCard(k){
            const u=HEAD_UPS[k],lv=headUps[k],last=headOpen(u.weapon).length===1&&lv===1
            return {type:'head_'+k,title:u.title,icon:u.icon,desc:u.desc[lv]+(last?' 숙련 보상: 무기 도색 변경':''),tag:labels[u.weapon]+' Lv '+(lv+1)+'/2'}
        }''',
     '''        function headCard(k){
            const u=HEAD_UPS[k],lv=headUps[k],last=headOpen(u.weapon).length===1&&lv===1
            return {type:'head_'+k,title:u.title,desc:u.desc[lv],weapon:u.weapon,level:lv,last,tag:labels[u.weapon]+' 강화'}
        }''')
JS = r'''
        // Claude C5 interface: colour and icon per weapon head, upgrade pips, ammo bars, the skull's return ring.
        const HEAD_COLOR={knife:'#3db4ff',pistol:'#f5b544',rifle:'#9fd35a',bomb:'#ff5d4f',shared:'#8e99a8'}
        const HEAD_ICON=''' + json.dumps(ICON, ensure_ascii=False) + r'''
        const HEAD_ORDER=['knife','pistol','rifle','bomb']
        const headLevel=w=>Object.keys(HEAD_UPS).filter(k=>HEAD_UPS[k].weapon===w).reduce((a,k)=>a+headUps[k],0)
        const pipsHtml=(n,total)=>Array.from({length:total},(_,i)=>'<i class="pip'+(i<n?' on':'')+'"></i>').join('')
        let regrowAt=0,regrowMs=0,skullShown='',lvReadyAt=0
        function refreshSlots(){
            for(const w of HEAD_ORDER){const el=document.getElementById('pips-'+w);if(el)el.innerHTML=pipsHtml(headLevel(w),4)}
            for(const w of ['pistol','rifle']){
                const W=weapons[w],fill=document.getElementById('fill-'+w),count=document.getElementById('ammo-'+w)
                if(fill&&fill.style)fill.style.width=Math.max(0,Math.min(100,100*W.ammo/W.maxAmmo))+'%'
                if(count&&W.ammo<=0)count.innerText='탄약 없음'
            }
        }
        function updateSkullSlot(){
            let text='던지기',p=1
            if(isHeadless){
                if(regrowAt){const left=Math.max(0,regrowMs-(Date.now()-regrowAt));p=1-left/regrowMs;text='복귀 '+(left/1000).toFixed(1)+'초'}
                else{text='날아가는 중';p=0}
            }
            const shown=text+'|'+p.toFixed(2)
            if(shown===skullShown)return
            skullShown=shown
            const label=document.getElementById('state-bomb'),ring=document.getElementById('ring-bomb')
            if(label)label.textContent=text
            if(ring&&ring.style)ring.style.strokeDashoffset=String(113.1*(1-p))
            const slotEl=document.getElementById('slot-bomb');if(slotEl)slotEl.classList.toggle('headless',isHeadless)
        }
        function cardHtml(opt,i){
            const w=opt.weapon
            const meta=w?'<span class="card-tag">'+opt.tag+'</span>'+(w===currentWeapon?'<span class="uc-now">지금 든 머리</span>':''):'<span class="card-kind">공용 강화</span>'
            const foot=w?'<span class="uc-steps"><span class="uc-steps-label">단계</span>'+pipsHtml(opt.level+1,2)+'<span class="uc-lv">Lv '+(opt.level+1)+'/2</span></span>'+(opt.last?'<span class="uc-mastery">숙련 보상: 무기 도색 변경</span>':'')
                :'<span class="uc-note">'+(opt.type==='multi'?'한 번만 고를 수 있습니다':'여러 번 고를 수 있습니다')+'</span>'
            return '<span class="uc-band"></span><span class="uc-key">'+(i+1)+'</span><span class="uc-head"><span class="uc-icon">'+HEAD_ICON[w||'shared']+'</span><span class="uc-meta">'+meta+'</span></span><span class="card-title">'+opt.title+'</span><span class="card-desc">'+opt.desc+'</span><span class="uc-foot">'+foot+'</span>'
        }
        function renderBuildStrip(){
            const strip=document.getElementById('build-strip')
            if(strip)strip.innerHTML='<span class="bs-label">현재 빌드</span>'+HEAD_ORDER.map(w=>'<span class="bs-item" style="--c:'+HEAD_COLOR[w]+'">'+HEAD_ICON[w]+'<span class="bs-name">'+labels[w]+'</span>'+pipsHtml(headLevel(w),4)+'</span>').join('')
        }
        window.addEventListener('keydown',e=>{
            const screen=document.getElementById('levelup-screen')
            if(!screen||screen.style.display!=='flex'||!/^[1-3]$/.test(e.key))return
            const card=document.querySelectorAll('#upgrade-cards .upgrade-card')[+e.key-1]
            e.preventDefault();e.stopImmediatePropagation()
            if(card)card.click()
        },true)

        function showLevelUpScreen() {'''
swap('\n        function showLevelUpScreen() {', JS)

swap("""                { type: 'dmg', title: '화력 강화', desc: '무기 데미지가 10% 증가합니다.', icon: '⚔️' },
                { type: 'spd', title: '연사 속도', desc: '공격 속도가 10% 빨라집니다.', icon: '⚡' },
                { type: 'move', title: '기동성 강화', desc: '이동 속도가 5% 빨라집니다.', icon: '🏃' },
                { type: 'heal', title: '응급 처치', desc: '체력을 50% 회복하고 최대 체력이 10 증가합니다.', icon: '❤️' }""",
     """                { type: 'dmg', title: '화력 강화', desc: '모든 무기의 피해가 10% 늘어납니다.' },
                { type: 'spd', title: '연사 속도', desc: '공격 속도가 10% 빨라집니다.' },
                { type: 'move', title: '기동성 강화', desc: '이동 속도가 5% 빨라집니다.' },
                { type: 'heal', title: '응급 처치', desc: '체력을 50% 회복하고 최대 체력이 10 늘어납니다.' }""")
swap("""generic.push({ type: 'multi', title: '멀티샷', desc: '총알이 3갈래로 발사되지만 데미지가 60% 감소합니다.', icon: '∴' });""",
     """generic.push({ type: 'multi', title: '멀티샷', desc: '총알이 3갈래로 나가지만 피해가 60% 줄어듭니다.' });""")
swap("""            for(const opt of picks) {
                const card = document.createElement('div'); card.className = 'upgrade-card';
                card.innerHTML = `<div class="card-icon">${opt.icon}</div>${opt.tag?`<div class="card-tag">${opt.tag}</div>`:''}<div class="card-title">${opt.title}</div><div class="card-desc">${opt.desc}</div>`;
                card.onclick = () => applyUpgrade(opt.type); container.appendChild(card);
            }
            document.getElementById('levelup-screen').style.display = 'flex';""",
     """            picks.forEach((opt, i) => {
                const card = document.createElement('button'); card.type = 'button';
                card.className = 'upgrade-card' + (opt.weapon === currentWeapon ? ' is-now' : '');
                if (card.style && card.style.setProperty) card.style.setProperty('--c', HEAD_COLOR[opt.weapon || 'shared']);
                card.innerHTML = cardHtml(opt, i);
                card.onclick = () => { if (Date.now() < lvReadyAt) return; applyUpgrade(opt.type); };
                container.appendChild(card);
            });
            const pill = document.getElementById('lvl-pill'); if (pill) pill.textContent = 'LV ' + level;
            renderBuildStrip();
            // Ignore input for 0.4 s so a tap or key meant for the fight does not pick a card.
            lvReadyAt = Date.now() + 400; container.classList.toggle('locked', true);
            setTimeout(() => container.classList.toggle('locked', false), 400);
            document.getElementById('levelup-screen').style.display = 'flex';""")

# 5. Keep the slots up to date.
swap("""            document.getElementById('slot-rifle').classList.toggle('no-ammo', weapons.rifle.ammo <= 0);
        }""",
     """            document.getElementById('slot-rifle').classList.toggle('no-ammo', weapons.rifle.ammo <= 0);
            refreshSlots();
        }""")
swap("                 isHeadless = true; player.headGroup.visible = false; AudioEngine.playThrow();",
     "                 isHeadless = true; regrowAt = 0; player.headGroup.visible = false; AudioEngine.playThrow();")
swap("                    const thrownRound=round\n",
     "                    const thrownRound=round\n                    regrowAt=Date.now();regrowMs=1500 * (1 - .3 * headUps.regrow)\n")
swap("updateFx();cleanupObjects(particles, particlePool);", "updateSkullSlot();updateFx();cleanupObjects(particles, particlePool);")
swap("                if (headMastered(w)) {", "                refreshSlots();\n                if (headMastered(w)) {")
swap("            masteries=0;chainQueue.length=0;chainDepth=0;weapons.rifle.maxAmmo=300",
     "            masteries=0;chainQueue.length=0;chainDepth=0;weapons.rifle.maxAmmo=300;regrowAt=0;refreshSlots()")

# 6. Version label and description.
swap('Head-Shot Arena Survival · Claude C4', 'Head-Shot Arena Survival · Claude C5')
swap('<div id="mast8"><b>Claude C4</b>', '<div id="mast8"><b>Claude C5</b>')
swap('Level-up cards grow each weapon head its own way,', 'Colour-coded level-up cards with a build strip grow each weapon head its own way,')

open(path, 'w', encoding='utf8').write(s)
print('patched', len(s))
