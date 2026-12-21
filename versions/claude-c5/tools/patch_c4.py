"""Apply Claude C4 on top of a Claude C3.1 dist/index.html.

1. Enemies and the boss start attacks only while they are on screen; portrait screens pull the camera back.
2. After each beam the boss vents for about a second: it takes double damage and auto-aim targets it.
3. Combat respects prefers-reduced-motion, live effects are capped, and camera recoil follows the real facing.
Usage: python3 patch_c4.py path/to/index.html
"""
import sys

path = sys.argv[1]
s = open(path, encoding='utf8').read()


def swap(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)


# 1a. Camera distance fits the screen shape, and a shared on-screen test.
swap("camera.position.set(0, 17, 14);\n        camera.lookAt(0, 0, 0);\n",
     "camera.position.set(0, 17, 14);\n        camera.lookAt(0, 0, 0);\n"
     "        // Claude C4: portrait screens see less to the sides, so the camera stands further back.\n"
     "        let camFar = 1;\n"
     "        function fitCamera(){ camFar = Math.min(1.45, Math.max(1, .9 / (camera.aspect || 1))); }\n"
     "        fitCamera();\n"
     "        const _ndc = new THREE.Vector3();\n"
     "        // True when a ground position is inside the visible frame, with a margin so attackers are clearly in view.\n"
     "        function onScreen(p, margin = .05){\n"
     "            camera.updateMatrixWorld();\n"
     "            _ndc.set(p.x, 1, p.z).project(camera);\n"
     "            return _ndc.z < 1 && Math.abs(_ndc.x) <= 1 - margin && Math.abs(_ndc.y) <= 1 - margin;\n"
     "        }\n")
swap("window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();",
     "window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); fitCamera();")
swap("_tempVec.y += 17; _tempVec.z += 14;", "_tempVec.y += 17 * camFar; _tempVec.z += 14 * camFar;")
swap("camera.position.set(0,17,14);camera.lookAt(player.group.position)",
     "camera.position.set(0,17*camFar,14*camFar);camera.lookAt(player.group.position)")

# 1b. No attack starts from outside the frame.
swap(" if(e.attackCooldown>0||d>plan.range||Math.max(Math.abs(p.x),Math.abs(p.z))>MAP_LIMIT)return false",
     " if(e.attackCooldown>0||d>plan.range||Math.max(Math.abs(p.x),Math.abs(p.z))>MAP_LIMIT)return false\n"
     " if(!onScreen(p))return false")
swap("  const d2=_tempDir.lengthSq(),far=d2>16,offscreen=d2>BOSS_RANGE*BOSS_RANGE",
     "  const d2=_tempDir.lengthSq(),far=d2>16,offscreen=d2>BOSS_RANGE*BOSS_RANGE||!onScreen(p,.02)")

# 2. Vent: a punish window after every beam.
swap("walk:80,aim:50,lock:34,fire:10,", "walk:80,aim:50,lock:34,fire:10,vent:72,")
swap("walk:50,aim:36,lock:26,fire:10,", "walk:50,aim:36,lock:26,fire:10,vent:54,")
swap("  if(t>=plan.fire){hideBossLines();giveMark(s.mark);s.mark=null;s.shots=0;go('salvo')}",
     "  if(t>=plan.fire){hideBossLines();giveMark(s.mark);s.mark=null;s.shots=0;go('vent')}\n"
     "  return\n"
     " }\n"
     " if(s.state==='vent'){\n"
     "  // The core overheats after the beam: it glows, steams and takes double damage until the salvo.\n"
     "  if(t===1){\n"
     "   s.lamp=fixedBossLamp.color.getHex();fixedBossLamp.color.setHex(0xffc35a);fixedBossLamp.intensity=6\n"
     "   showDamageText(p,'약점 노출',true)\n"
     "  }\n"
     "  if(t%4===1)spawnFx('burst',p.x,2.4,p.z,0xffc070,1.1+.25*Math.sin(t*.4),8,.25,.55)\n"
     "  if(t%6===1)spawnFx('smoke',p.x+(Math.random()-.5)*1.6,5.2,p.z+(Math.random()-.5)*1.6,0xd8d2c8,.45,26,2,.45)\n"
     "  if(t>=plan.vent){fixedBossLamp.color.setHex(s.lamp);fixedBossLamp.intensity=3;go('salvo')}")
swap("            const sharp = weaponType === 'pistol'",
     "            if (enemy.type === 'boss' && enemy.bp && enemy.bp.state === 'vent') damage *= 2;\n"
     "            const sharp = weaponType === 'pistol'")
swap("            if (!nearestEnemy && currentWeapon === 'knife' && headUps.deflect",
     "            const ventBoss = enemies.find(e => e.type === 'boss' && e.hp > 0 && e.bp && e.bp.state === 'vent');\n"
     "            if (ventBoss && player.group.position.distanceTo(ventBoss.group.position) - (currentWeapon === 'knife' ? bodyReach(ventBoss) : 0) < weapons[currentWeapon].range) nearestEnemy = ventBoss;\n"
     "            if (!nearestEnemy && currentWeapon === 'knife' && headUps.deflect")
swap(" if(e.bp&&e.bp.mark)giveMark(e.bp.mark)",
     " if(e.bp&&e.bp.state==='vent'&&e.bp.lamp!==undefined)fixedBossLamp.color.setHex(e.bp.lamp)\n"
     " if(e.bp&&e.bp.mark)giveMark(e.bp.mark)")

# 3. Reduced motion, an effect cap, and recoil along the real facing.
swap("function spawnFx(kind,x,y,z,color,size,life,grow=1,opacity=1){\n const m=takeFx(kind)",
     "const calmQuery=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null\n"
     "const calmMotion=()=>!!(calmQuery&&calmQuery.matches)\n"
     "const FX_CAP=160\n"
     "function spawnFx(kind,x,y,z,color,size,life,grow=1,opacity=1){\n"
     " if(calmMotion()){if(kind==='smoke')return null;grow=Math.min(grow,0);if(kind!=='ring')size*=.7}\n"
     " if(fxLive.length>=FX_CAP){const old=fxLive.shift();scene.remove(old);fxFree[old.fxKind].push(old)}\n"
     " const m=takeFx(kind)")
swap("function sparkBurst(x,y,z,friendly,n){\n",
     "function sparkBurst(x,y,z,friendly,n){\n if(particles.length>220)return\n if(calmMotion())n=Math.min(n,2)\n")
swap("camera.position.x += (Math.random()-0.5)*0.5; camera.position.z += (Math.random()-0.5)*0.5;",
     "if (!calmMotion()) { camera.position.x += (Math.random()-0.5)*0.5; camera.position.z += (Math.random()-0.5)*0.5; }")
swap("            _tempDir.set(0, 0, _recoilOffset.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), player.group.rotation.y);\n            _tempVec.add(_tempDir);",
     "            if (!calmMotion()) { player.group.getWorldDirection(_tempDir); _tempVec.addScaledVector(_tempDir, _recoilOffset.z); }")

# 4. Version label and page description.
swap('Head-Shot Arena Survival · Claude C3.1', 'Head-Shot Arena Survival · Claude C4')
swap('<div id="mast8"><b>Claude C3.1</b>', '<div id="mast8"><b>Claude C4</b>')
swap('the boss laser locks onto a line before it fires,',
     'the boss laser locks onto a line before it fires and then vents its core for a punish window,')

open(path, 'w', encoding='utf8').write(s)
print('patched', len(s))
