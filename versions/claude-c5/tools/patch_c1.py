"""Apply the Claude C1 boss rework to a copy of V8.4.0 dist/index.html.

Usage: python3 patch_c1.py path/to/index.html
"""
import sys

path = sys.argv[1]
s = open(path, encoding='utf8').read()


def swap(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:80])
    s = s.replace(old, new)


# 1. Boss AI: the old tracking laser and live-aimed missiles hand over to bossTick.
start = s.index('                    this.laserTimer++;')
end = s.index('if(startRaid(this,player))return\n                _tempDir.subVectors', start)
old_block = s[start:end]
assert old_block.rstrip().endswith('return; \n                }'), old_block[-80:]
s = s[:start] + '                    bossTick(this,player)\n                    return\n                }\n\n                ' + s[end:]

# 2. Boss attack system, inserted before the Character class.
BOSS = r'''
// Claude C1 boss: the laser aims, then commits to a direction, then fires along that line.
// Missiles mark their landing spot first and fall where the mark is.
const bossBeamShape=new THREE.CylinderGeometry(1,1,1,6).rotateX(Math.PI/2).translate(0,0,.5)
const bossLines=[0,1,2].map(()=>{
 const m=new THREE.Mesh(bossBeamShape,new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}))
 m.renderOrder=3;return m
})
const bossPlan=[
 {walk:80,aim:50,lock:34,fire:10,fan:[0],beam:20,shots:3,gap:13,flight:56,rest:50},
 {walk:50,aim:36,lock:26,fire:10,fan:[-.6,0,.6],beam:18,shots:5,gap:13,flight:48,rest:30}
]
const BOSS_HIT_HALF=1,BOSS_BLAST=2,BOSS_SHELL=15,BOSS_REACH=40,BOSS_EYE=2.2,BOSS_RANGE=10
function beamReach(o,yaw){
 const sx=Math.sin(yaw),sz=Math.cos(yaw),pt={x:0,z:0}
 for(let d=1.5;d<=BOSS_REACH;d+=.3){
  pt.x=o.x+sx*d;pt.z=o.z+sz*d
  if(wallAt(pt)||Math.max(Math.abs(pt.x),Math.abs(pt.z))>MAP_LIMIT+1)return d
 }
 return BOSS_REACH
}
function onBeam(o,yaw,len,q){
 const dx=q.x-o.x,dz=q.z-o.z,sx=Math.sin(yaw),sz=Math.cos(yaw),along=dx*sx+dz*sz
 return along>-1&&along<=len&&Math.abs(dx*sz-dz*sx)<BOSS_HIT_HALF
}
function showLine(m,o,yaw,len,width,color,opacity){
 m.position.set(o.x,BOSS_EYE,o.z);m.rotation.set(0,yaw,0);m.scale.set(width,width,len)
 m.material.color.setHex(color);m.material.opacity=opacity
 if(!m.parent)scene.add(m)
}
function hideBossLines(){for(const m of bossLines)if(m.parent)scene.remove(m)}
function paintStripes(s,o){
 const mark=takeMark();mark.position.set(o.x,.06,o.z);mark.rotation.set(0,0,0)
 s.dirs.forEach((yaw,i)=>{
  const m=mark.children[i],len=s.lens[i]
  m.visible=true;m.geometry=markerPlane
  m.material.color.setHex(0xff3b1f);m.material.opacity=.22
  m.rotation.set(-Math.PI/2,yaw,0,'YXZ');m.scale.set(BOSS_HIT_HALF*2,len,1)
  m.position.set(Math.sin(yaw)*len/2,0,Math.cos(yaw)*len/2)
 })
 s.mark=mark
}
function launchShell(e,target,plan){
 const start=e.group.position.clone();start.y=5
 const goal=new THREE.Vector3(target.group.position.x,0,target.group.position.z)
 const mark=takeMark();mark.position.set(goal.x,.06,goal.z);mark.rotation.set(0,0,0)
 if(!ringShapes.has(BOSS_BLAST))ringShapes.set(BOSS_BLAST,new THREE.RingGeometry(BOSS_BLAST-.12,BOSS_BLAST,48))
 const [fill,edge]=mark.children
 for(const [m,geo,color,opacity] of [[fill,markerCircle,0xff3320,.16],[edge,ringShapes.get(BOSS_BLAST),0xff7b32,.95]]){
  m.visible=true;m.geometry=geo;m.material.color.setHex(color);m.material.opacity=opacity
  m.rotation.set(-Math.PI/2,0,0,'YXZ');m.position.set(0,0,0);m.scale.setScalar(1)
 }
 fill.scale.setScalar(.01)
 const mesh=missilePool.get();mesh.position.copy(start);scene.add(mesh)
 bossProjectiles.push({mesh,salvo:true,start,goal,mark,fill,edge,t:0,flight:plan.flight,life:plan.flight})
 AudioEngine.playEnemyAttack('missile','boss',start.x-target.group.position.x)
}
function dropShell(i){
 const p=bossProjectiles[i]
 scene.remove(p.mesh);missilePool.release(p.mesh)
 if(p.mark)giveMark(p.mark)
 bossProjectiles.splice(i,1)
}
function clearBossFx(e){
 hideBossLines()
 if(e.bp&&e.bp.mark)giveMark(e.bp.mark)
 e.bp=null
 for(let i=bossProjectiles.length-1;i>=0;i--)if(bossProjectiles[i].salvo)dropShell(i)
}
function bossTick(e,target){
 const plan=bossPlan[e.isPhase2?1:0],p=e.group.position,q=target.group.position
 const s=e.bp||(e.bp={state:'walk',t:0,dirs:[],lens:[],mark:null,shots:0})
 const go=state=>{s.state=state;s.t=0}
 const t=++s.t
 if(s.state==='walk'||s.state==='rest'){
  _tempDir.set(q.x-p.x,0,q.z-p.z)
  const d2=_tempDir.lengthSq(),far=d2>16,offscreen=d2>BOSS_RANGE*BOSS_RANGE
  // Close in quickly from off screen (still slower than the player), then fire only within view.
  if(far)p.addScaledVector(_tempDir.normalize(),offscreen?Math.max(e.speed,.08):e.speed)
  e.group.rotation.set(0,Math.atan2(q.x-p.x,q.z-p.z),0);e.animateWalk(far)
  if(t>=plan[s.state]&&!(s.state==='walk'&&offscreen))go(s.state==='walk'?'aim':'walk')
  return
 }
 e.animateWalk(false)
 if(s.state==='aim'){
  // Step back from a player hugging the boss so the beam stays readable and dodgeable.
  const gap=Math.hypot(q.x-p.x,q.z-p.z)
  if(gap<6&&gap>.01){
   p.x=Math.max(-MAP_LIMIT,Math.min(MAP_LIMIT,p.x-(q.x-p.x)/gap*e.speed))
   p.z=Math.max(-MAP_LIMIT,Math.min(MAP_LIMIT,p.z-(q.z-p.z)/gap*e.speed))
  }
  const yaw=Math.atan2(q.x-p.x,q.z-p.z)
  e.group.rotation.set(0,yaw,0)
  showLine(bossLines[0],p,yaw,Math.min(BOSS_REACH,Math.hypot(q.x-p.x,q.z-p.z)+3),.05+.04*t/plan.aim,0xff2a1a,.35+.25*Math.sin(t*.5))
  if(t>=plan.aim)go('lock')
  return
 }
 if(s.state==='lock'){
  if(t===1){
   const yaw=e.group.rotation.y
   s.dirs=plan.fan.map(a=>yaw+a);s.lens=s.dirs.map(d=>beamReach(p,d))
   hideBossLines();paintStripes(s,p)
   AudioEngine.playTone(1240,'square',.07,.09,'bossLock')
  }
  if(t===Math.round(plan.lock*.6))AudioEngine.playTone(1660,'square',.07,.1,'bossLock2')
  const blink=(t>>2)&1
  s.dirs.forEach((yaw,i)=>showLine(bossLines[i],p,yaw,s.lens[i],.09,blink?0xffe066:0xff3b1f,.85))
  for(const m of s.mark.children)if(m.visible)m.material.opacity=.22+.38*t/plan.lock
  if(t>=plan.lock)go('fire')
  return
 }
 if(s.state==='fire'){
  if(t===1){
   if(s.dirs.some((yaw,i)=>onBeam(p,yaw,s.lens[i],q)))dealDamageToPlayer(plan.beam)
   AudioEngine.playEnemyAttack('laser','boss',p.x-q.x)
   for(const m of s.mark.children)if(m.visible)m.material.color.setHex(0xffe9b0)
  }
  const fade=1-t/plan.fire
  s.dirs.forEach((yaw,i)=>showLine(bossLines[i],p,yaw,s.lens[i],.55*fade+.1,0xfff2c0,fade))
  if(t>=plan.fire){hideBossLines();giveMark(s.mark);s.mark=null;s.shots=0;go('salvo')}
  return
 }
 if(s.state==='salvo'){
  e.group.rotation.set(0,Math.atan2(q.x-p.x,q.z-p.z),0)
  if(t%plan.gap===1){launchShell(e,target,plan);s.shots++}
  if(s.shots>=plan.shots&&t%plan.gap===0)go('rest')
 }
}

        class Character {'''
swap('\n        class Character {', BOSS)

# 3. Salvo missiles fly on an arc to their mark and explode there.
swap('''            for (let i = bossProjectiles.length - 1; i >= 0; i--) {
                const p = bossProjectiles[i]; p.mesh.position.add(p.velocity); p.life--;''',
'''            for (let i = bossProjectiles.length - 1; i >= 0; i--) {
                const p = bossProjectiles[i]
                if(p.salvo){
                 const u=++p.t/p.flight
                 p.mesh.position.lerpVectors(p.start,p.goal,u);p.mesh.position.y=p.start.y*(1-u)+5*Math.sin(Math.PI*u)
                 p.fill.scale.setScalar(BOSS_BLAST*u);p.fill.material.opacity=.14+.3*u
                 if(u>.7)p.edge.material.color.setHex((p.t>>2)&1?0xffde80:0xff7b32)
                 if(p.t>=p.flight){
                  if(Math.hypot(player.group.position.x-p.goal.x,player.group.position.z-p.goal.z)<=BOSS_BLAST)dealDamageToPlayer(BOSS_SHELL)
                  createDust(p.goal);AudioEngine.playExplosion();dropShell(i)
                 }
                 continue
                }
                p.mesh.position.add(p.velocity); p.life--;''')

# 4. Reset and cleanup.
swap(" if(type==='boss'){\n  e.laserTimer=0;", " if(type==='boss'){\n  e.bp=null;e.laserTimer=0;")
swap(" if(e.type==='boss')fixedBossLamp.intensity=0", " if(e.type==='boss'){fixedBossLamp.intensity=0;clearBossFx(e)}")
swap(" for(const p of bossProjectiles.splice(0)){scene.remove(p.mesh);missilePool.release(p.mesh)}",
     " for(const p of bossProjectiles.splice(0)){scene.remove(p.mesh);missilePool.release(p.mesh);if(p.mark)giveMark(p.mark)}")

# 5. Review shortcut: #boss (or ?boss) brings the first boss at 5 s, #boss-2 (or ?boss=2) starts it in phase 2.
swap('        let nextBossTimer = 60; ',
     "        const bossParam=typeof location!=='object'?null:location.hash==='#boss-2'?'2':location.hash==='#boss'?'':new URLSearchParams(location.search).get('boss')\n"
     "        const firstBoss=bossParam===null?60:5\n"
     "        let nextBossTimer = firstBoss; ")
swap('hp=nextLevelExp=100;level=waveDifficulty=1;nextBossTimer=60', 'hp=nextLevelExp=100;level=waveDifficulty=1;nextBossTimer=firstBoss')
swap("'boss-timer-display':'NEXT BOSS IN: 60'", "'boss-timer-display':'NEXT BOSS IN: '+firstBoss")
swap("            const boss = acquireEnemy('boss',x,z); enemies.push(boss);",
     "            const boss = acquireEnemy('boss',x,z); enemies.push(boss);\n"
     "            if(bossParam==='2'){boss.hp=boss.maxHp*.49;document.getElementById('boss-hp-bar').style.width='49%'}")

# 6. Compile the new beam material during the title warmup to avoid a first-use hitch.
swap('beamFree.pool[0],missilePool.pool[0],', 'beamFree.pool[0],missilePool.pool[0],...bossLines,')

# 7. Version label.
swap('Head-Shot Arena Survival · V8.4.0 Remastered', 'Head-Shot Arena Survival · Claude C1')
swap('<div id="mast8"><b>V8.4.0</b>', '<div id="mast8"><b>Claude C1</b>')

swap('<title>Head-Shot Arena Survival · Claude C1</title>', '<title>Head-Shot Arena Survival · Claude C1</title>\n    '+'<meta name="claude:search" content="A browser 3D arena survival shooter where a small robot whose head is its weapon fights waves of rusty robots and a large boss. Move with WASD or arrow keys; the robot aims and fires on its own. This build reworks the boss so its laser locks onto a line before firing and its missiles mark their landing spots on the floor.">')
open(path, 'w', encoding='utf8').write(s)
print('patched', len(s))
