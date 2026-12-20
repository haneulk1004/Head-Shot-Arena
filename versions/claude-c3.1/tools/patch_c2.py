"""Apply the Claude C2 weapon-head upgrades on top of a Claude C1 dist/index.html.

Usage: python3 patch_c2.py path/to/index.html
"""
import sys

path = sys.argv[1]
s = open(path, encoding='utf8').read()


def swap(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)


# 1. Upgrade catalogue, state and helpers.
UPS = r'''        // Claude C2: each weapon head grows its own way. Two upgrades per head, two levels each.
        const HEAD_UPS={
         headshot:{weapon:'pistol',title:'헤드샷',icon:'🎯',desc:['치명타 확률 35%, 치명타 피해 2배','치명타 확률 50%, 치명타 피해 2.5배']},
         ricochet:{weapon:'pistol',title:'도탄',icon:'↯',desc:['명중한 탄이 근처 적 1기에게 튕깁니다','탄이 2번까지 튕깁니다']},
         pierce:{weapon:'rifle',title:'관통',icon:'➹',desc:['탄이 적 1기를 뚫고 지나갑니다','탄이 적 2기를 뚫고 지나갑니다']},
         drum:{weapon:'rifle',title:'대용량 탄창',icon:'▤',desc:['최대 탄약 +100, 보급 탄약 1.5배, 즉시 50발','최대 탄약 +200, 보급 탄약 2배, 즉시 50발']},
         deflect:{weapon:'knife',title:'탄 베기',icon:'⟋',desc:['휘두르면 주변의 적 탄을 지웁니다. 탄이 다가오면 스스로 휘두릅니다','지운 탄마다 가장 가까운 적에게 25 피해를 되돌려줍니다']},
         drain:{weapon:'knife',title:'흡수',icon:'✚',desc:['세이버로 처치하면 체력 3 회복','세이버로 처치하면 체력 6 회복']},
         chain:{weapon:'bomb',title:'연쇄 폭발',icon:'✸',desc:['스컬로 처치한 적이 터져 주변에 40% 피해','연쇄 폭발 범위가 넓어지고 피해 60%']},
         regrow:{weapon:'bomb',title:'빠른 재생',icon:'↻',desc:['머리 복귀 시간 30% 단축','머리 복귀 시간 60% 단축']}
        }
        const headUps=Object.fromEntries(Object.keys(HEAD_UPS).map(k=>[k,0]))
        const paintOrder=['gold','neon','plasma']
        let masteries=0,chainQueue=[],chainDepth=0
        const headOpen=w=>Object.keys(HEAD_UPS).filter(k=>HEAD_UPS[k].weapon===w&&headUps[k]<2)
        const headMastered=w=>Object.keys(HEAD_UPS).every(k=>HEAD_UPS[k].weapon!==w||headUps[k]===2)
        function headCard(k){
            const u=HEAD_UPS[k],lv=headUps[k],last=headOpen(u.weapon).length===1&&lv===1
            return {type:'head_'+k,title:u.title,icon:u.icon,desc:u.desc[lv]+(last?' 숙련 보상: 무기 도색 변경':''),tag:labels[u.weapon]+' Lv '+(lv+1)+'/2'}
        }
        function resetHeads(){
            for(const k in headUps)headUps[k]=0
            masteries=0;chainQueue.length=0;chainDepth=0;weapons.rifle.maxAmmo=300
        }
        function ricochet(b,from){
            let best=null,bd=81
            for(const e of enemies){
                if(e===from||e.hp<=0||b.struck.includes(e))continue
                const d=(e.group.position.x-from.group.position.x)**2+(e.group.position.z-from.group.position.z)**2
                if(d<bd){bd=d;best=e}
            }
            if(!best)return false
            b.bounces--;b.damage=Math.max(1,Math.floor(b.damage*.7))
            _tempVec.set(best.group.position.x-b.position.x,0,best.group.position.z-b.position.z).normalize()
            b.velocity.copy(_tempVec).multiplyScalar(.8);b.rotation.y=Math.atan2(_tempVec.x,_tempVec.z);b.life=40
            return true
        }
        function cutBolts(){
            let cut=0
            for(let k=enemyBolts.length-1;k>=0;k--){
                const bo=enemyBolts[k],p=bo.mesh.position
                if(Math.hypot(p.x-player.group.position.x,p.z-player.group.position.z)>=3.4)continue
                if(headUps.deflect>1){
                    let best=null,bd=144
                    for(const e of enemies){const d=e.group.position.distanceToSquared(p);if(e.hp>0&&d<bd){bd=d;best=e}}
                    if(best)hitEnemy(best,Math.floor(25*playerStats.damageMult),'knife')
                }
                retireBolt(bo);enemyBolts.splice(k,1);cut++
            }
            return cut
        }
        function boltIncoming(){
            return enemyBolts.some(bo=>Math.hypot(bo.mesh.position.x-player.group.position.x,bo.mesh.position.z-player.group.position.z)<3)
        }
        function runChains(){
            while(chainQueue.length){
                const c=chainQueue.shift(),big=headUps.chain>1,r=big?4.5:3.2
                const dmg=Math.floor(weapons.bomb.damage*playerStats.damageMult*(big?.6:.4))
                const boom=addMesh(scene,GEOS.sphere,new THREE.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.75}),{scale:r*.35,pos:[c.x,.8,c.z],castShadow:false})
                const grow=()=>{boom.scale.multiplyScalar(1.12);boom.material.opacity-=.08;if(boom.material.opacity>0)requestAnimationFrame(grow);else removeObject(boom)}
                grow();AudioEngine.playExplosion()
                chainDepth=c.depth
                for(const e of enemies.slice())if(e.hp>0&&Math.hypot(e.group.position.x-c.x,e.group.position.z-c.z)<r)hitEnemy(e,dmg,'bomb')
                chainDepth=0
            }
        }

        function showLevelUpScreen() {'''
swap('        function showLevelUpScreen() {', UPS)

# 2. Card draw: one card for the head in use, one for another head, then anything.
start = s.index("            const options = [\n                { type: 'dmg'")
end = s.index("            for(const opt of picks) {", start)
s = s[:start] + r'''            const generic = [
                { type: 'dmg', title: '화력 강화', desc: '무기 데미지가 10% 증가합니다.', icon: '⚔️' },
                { type: 'spd', title: '연사 속도', desc: '공격 속도가 10% 빨라집니다.', icon: '⚡' },
                { type: 'move', title: '기동성 강화', desc: '이동 속도가 5% 빨라집니다.', icon: '🏃' },
                { type: 'heal', title: '응급 처치', desc: '체력을 50% 회복하고 최대 체력이 10 증가합니다.', icon: '❤️' }
            ];
            if (!playerStats.multishot) generic.push({ type: 'multi', title: '멀티샷', desc: '총알이 3갈래로 발사되지만 데미지가 60% 감소합니다.', icon: '∴' });
            const pickOne = list => list.splice(Math.floor(Math.random() * list.length), 1)[0];
            const picks = [];
            const mine = headOpen(currentWeapon);
            if (mine.length) picks.push(headCard(pickOne(mine)));
            const others = ['knife','pistol','rifle','bomb'].filter(w => w !== currentWeapon).flatMap(headOpen);
            if (others.length) picks.push(headCard(pickOne(others)));
            const rest = [...generic, ...mine.concat(others).map(headCard)];
            while (picks.length < 3 && rest.length) picks.push(pickOne(rest));

''' + s[end:]
swap("card.innerHTML = `<div class=\"card-icon\">${opt.icon}</div><div class=\"card-title\">${opt.title}</div>",
     "card.innerHTML = `<div class=\"card-icon\">${opt.icon}</div>${opt.tag?`<div class=\"card-tag\">${opt.tag}</div>`:''}<div class=\"card-title\">${opt.title}</div>")
swap("        .card-desc { font-size: 13px;",
     "        .card-tag { font-size: 12px; font-weight: 700; color: #00d2d3; margin-bottom: 6px; }\n        .card-desc { font-size: 13px;")

# 3. Applying a head upgrade; finishing both upgrades of a head repaints the weapon.
swap("            } else if (type === 'multi') {",
     r'''            } else if (type.startsWith('head_')) {
                const k = type.slice(5), w = HEAD_UPS[k].weapon; headUps[k]++;
                if (k === 'drum') { weapons.rifle.maxAmmo = 300 + 100 * headUps.drum; weapons.rifle.ammo = Math.min(weapons.rifle.ammo + 50, weapons.rifle.maxAmmo); updateAmmoUI(); }
                if (headMastered(w)) { currentSkin = paintOrder[masteries++ % paintOrder.length]; if (!isHeadless) player.setWeaponMesh(currentWeapon); }
            } else if (type === 'multi') {''')

# 4. Headshot: pistol crits more often and harder.
swap("            const isCrit = Math.random() < 0.2;\n            const actualDamage = isCrit ? damage * 1.5 : damage;",
     "            const sharp = weaponType === 'pistol' ? headUps.headshot : 0;\n"
     "            const isCrit = Math.random() < 0.2 + 0.15 * sharp;\n"
     "            const actualDamage = isCrit ? damage * (1.5 + 0.5 * sharp) : damage;")

# 5. Kill effects: saber drain and skull chain explosions.
swap("            if (enemy.hp <= 0) {",
     "            if (enemy.hp <= 0) {\n"
     "                if (weaponType === 'knife' && headUps.drain) { hp = Math.min(hp + 3 * headUps.drain, playerStats.maxHp); document.getElementById('hp').innerText = Math.floor(hp); updateDangerState(); }\n"
     "                if (weaponType === 'bomb' && headUps.chain && chainDepth < 3) chainQueue.push({ x: enemy.group.position.x, z: enemy.group.position.z, depth: chainDepth + 1 });")
swap("updateGrenades(); if(isPaused", "updateGrenades(); runChains(); if(isPaused")

# 6. Skull regrow time.
swap("}, 1500);", "}, 1500 * (1 - .3 * headUps.regrow));")

# 7. Bullets: pistol ricochet and rifle pierce.
swap("                    bullet.weaponType = currentWeapon;",
     "                    bullet.weaponType = currentWeapon;\n"
     "                    bullet.bounces = currentWeapon === 'pistol' ? headUps.ricochet : 0;\n"
     "                    bullet.pierce = currentWeapon === 'rifle' ? headUps.pierce : 0;\n"
     "                    bullet.struck = [];")
swap("if (distSq < (1.5 * enemy.typeData.scale)**2) { hitEnemy(enemy, b.damage, b.weaponType); hit = true; break; }",
     r'''if (distSq < (1.5 * enemy.typeData.scale)**2) {
                            if (b.struck && b.struck.includes(enemy)) continue;
                            hitEnemy(enemy, b.damage, b.weaponType); hit = true;
                            if (b.struck) b.struck.push(enemy);
                            if (b.pierce > 0) { b.pierce--; b.damage = Math.max(1, Math.floor(b.damage * .8)); hit = false; }
                            else if (b.bounces > 0 && ricochet(b, enemy)) hit = false;
                            break;
                        }''')

# 8. Rifle drum: bigger ammo pickups.
swap("weapons.rifle.ammo = Math.min(weapons.rifle.ammo + 15, weapons.rifle.maxAmmo)",
     "weapons.rifle.ammo = Math.min(weapons.rifle.ammo + Math.round(15 * (1 + .5 * headUps.drum)), weapons.rifle.maxAmmo)")

# 9. Saber deflect: cut bolts on every swing, and swing by itself at incoming bolts.
swap("if(contact)playWeapon('saber-hit',.52,.12);",
     "if(contact)playWeapon('saber-hit',.52,.12);\n"
     "                if(headUps.deflect&&cutBolts()&&!contact)playWeapon('saber-hit',.4,.06);")
swap("            if (nearestEnemy) {",
     "            if (!nearestEnemy && currentWeapon === 'knife' && headUps.deflect && !player.isMorphing && boltIncoming()) { shoot(null); return; }\n"
     "            if (nearestEnemy) {")

# 10. Retry resets every head.
swap("currentSkin='default';weapons.pistol.ammo=40;weapons.rifle.ammo=100",
     "currentSkin='default';resetHeads();weapons.pistol.ammo=40;weapons.rifle.ammo=100")

# 11. Version label and page description.
swap('Head-Shot Arena Survival · Claude C1', 'Head-Shot Arena Survival · Claude C2')
swap('<div id="mast8"><b>Claude C1</b>', '<div id="mast8"><b>Claude C2</b>')
swap('This build reworks the boss so its laser locks onto a line before firing and its missiles mark their landing spots on the floor.',
     'Level-up cards grow each weapon head its own way, such as ricochet, pierce, bolt-cutting saber swings and chain explosions, and the boss laser locks onto a line before it fires.')

open(path, 'w', encoding='utf8').write(s)
print('patched', len(s))
