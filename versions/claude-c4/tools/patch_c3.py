"""Apply Claude C3 on top of a Claude C2 dist/index.html.

Boss health rises each round, the saber reaches large enemies, and every projectile gets
pooled effects: tracers, enemy plasma bolts, a real boss missile, muzzle flashes and impacts.
Usage: python3 patch_c3.py path/to/index.html
"""
import sys

path = sys.argv[1]
s = open(path, encoding='utf8').read()


def swap(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)


# 1. Boss health per round: 1800, 2600, 3400 and so on.
swap("        const firstBoss=bossParam===null?60:5\n",
     "        const firstBoss=bossParam===null?60:5\n        let bossRound=0\n")
swap("            const boss = acquireEnemy('boss',x,z); enemies.push(boss);\n",
     "            const boss = acquireEnemy('boss',x,z); enemies.push(boss);\n"
     "            boss.maxHp = 1800 + 800 * bossRound++; boss.hp = boss.maxHp;\n")
swap("hp=nextLevelExp=100;level=waveDifficulty=1;nextBossTimer=firstBoss",
     "hp=nextLevelExp=100;level=waveDifficulty=1;nextBossTimer=firstBoss;bossRound=0")

# 2. Saber reach counts the size of the enemy, so it lands on the boss's body.
swap("                    if(player.group.position.distanceToSquared(enemy.group.position)<rangeSq){",
     "                    const reach=weapons.knife.range+bodyReach(enemy)\n"
     "                    if(player.group.position.distanceToSquared(enemy.group.position)<reach*reach){")
swap("                const distSq = player.group.position.distanceToSquared(enemy.group.position);\n",
     "                const pad = currentWeapon === 'knife' ? bodyReach(enemy) : 0;\n"
     "                const distSq = Math.max(0, player.group.position.distanceTo(enemy.group.position) - pad) ** 2;\n")

# 3. Tracers for the player's guns, defined before the bullet pool is filled.
TRACERS = r'''        // Claude C3 tracers. Friendly fire reads cyan and white, hostile fire red and orange.
        function bodyReach(e){ return Math.max(0, e.typeData.scale - 1) * .85 }
        const tracerGeo = { head: new THREE.OctahedronGeometry(1, 0), halo: new THREE.SphereGeometry(1, 8, 6), streak: new THREE.BoxGeometry(1, 1, 1).translate(0, 0, -.5) };
        const tracerPaint = (color, opacity = .55) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
        const TRACER = {
            pistol: { paint: { head: new THREE.MeshBasicMaterial({ color: 0xf2ffff }), halo: tracerPaint(0x3ff0ff, .5), streak: tracerPaint(0x22d6ff, .5) }, head: [.11, .11, .26], halo: .26, streak: [.12, 1.3] },
            rifle: { paint: { head: new THREE.MeshBasicMaterial({ color: 0xe8fbff }), halo: tracerPaint(0x9ff6ff, .45), streak: tracerPaint(0x7fd8ff, .55) }, head: [.07, .07, .34], halo: .17, streak: [.06, 2.6] }
        };
        const BOLT = { halo: [tracerPaint(0xff4a1a, .5), tracerPaint(0xff2f8f, .5)], streak: [tracerPaint(0xff7a2a, .5), tracerPaint(0xff5fb0, .5)] };
        function makeTracer(){
            const g = new THREE.Group();
            for (const k of ['head', 'halo', 'streak']) { const m = new THREE.Mesh(tracerGeo[k], TRACER.pistol.paint[k]); m.renderOrder = 3; g.add(m); }
            return g;
        }
        function dressTracer(g, w){
            const t = TRACER[w] || TRACER.pistol, [head, halo, streak] = g.children;
            head.material = t.paint.head; halo.material = t.paint.halo; streak.material = t.paint.streak;
            head.scale.set(...t.head); halo.scale.setScalar(t.halo); streak.scale.set(t.streak[0], t.streak[0], t.streak[1]);
        }
        function dressBolt(mesh, i){
            const halo = new THREE.Mesh(tracerGeo.halo, BOLT.halo[i]); halo.scale.setScalar(.42);
            const streak = new THREE.Mesh(tracerGeo.streak, BOLT.streak[i]); streak.scale.set(.16, .16, 1.1); streak.position.z = -.15;
            halo.renderOrder = streak.renderOrder = 3; mesh.add(halo, streak);
        }
        const bulletPool = new SimplePool(makeTracer, 50);'''
swap("        const bulletPool = new SimplePool(() => addMesh(new THREE.Group(), GEOS.bullet, MATS.bullet, { castShadow: false, scale: 1 }), 50);", TRACERS)
swap("                    scene.add(bullet); bullets.push(bullet);",
     "                    dressTracer(bullet, currentWeapon);\n"
     "                    if (i === 0) spawnFx('flash', bullet.position.x, bullet.position.y, bullet.position.z, 0xd9ffff, currentWeapon === 'rifle' ? .26 : .34, 4, -.5, 1);\n"
     "                    scene.add(bullet); bullets.push(bullet);")
swap(" return {mesh,dir:new THREE.Vector3(),i,damage:i?4:5}", " dressBolt(mesh,i)\n return {mesh,dir:new THREE.Vector3(),i,damage:i?4:5}")

# 4. Pooled effects, a real boss missile and its shared materials.
FX = r'''// Claude C3 effects. Every effect mesh is pooled, so firing and impacts allocate nothing in combat.
const fxGeo={star:new THREE.OctahedronGeometry(1,0),ball:new THREE.SphereGeometry(1,10,8),ring:new THREE.RingGeometry(.72,1,28).rotateX(-Math.PI/2)}
const fxShape={flash:'star',ring:'ring',burst:'ball',fire:'ball',smoke:'ball'}
const fxFree={},fxLive=[]
function takeFx(kind){
 const list=fxFree[kind]||(fxFree[kind]=[])
 let m=list.pop()
 if(!m){
  const mat=kind==='smoke'?new THREE.MeshBasicMaterial({color:0x5a5450,transparent:true,depthWrite:false})
   :new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})
  m=new THREE.Mesh(fxGeo[fxShape[kind]],mat);m.fxKind=kind;m.renderOrder=4
 }
 return m
}
function spawnFx(kind,x,y,z,color,size,life,grow=1,opacity=1){
 const m=takeFx(kind)
 m.position.set(x,y,z);m.scale.setScalar(size)
 m.material.color.setHex(color);m.material.opacity=opacity
 m.fx={t:0,life,size,grow,opacity}
 scene.add(m);fxLive.push(m)
 return m
}
function updateFx(){
 for(let i=fxLive.length-1;i>=0;i--){
  const m=fxLive[i],f=m.fx,u=++f.t/f.life
  m.scale.setScalar(Math.max(.01,f.size*(1+f.grow*u)))
  m.material.opacity=f.opacity*(1-u)*(1-u)
  if(m.fxKind==='smoke')m.position.y+=.02
  if(f.t>=f.life){scene.remove(m);fxFree[m.fxKind].push(m);fxLive.splice(i,1)}
 }
}
function clearFx(){for(const m of fxLive.splice(0)){scene.remove(m);fxFree[m.fxKind].push(m)}}
function fxWarm(){return ['flash','ring','burst','smoke'].map(k=>{const m=takeFx(k);fxFree[k].push(m);m.material.opacity=.01;return m})}
function sparkBurst(x,y,z,friendly,n){
 for(let k=0;k<n;k++){
  const s=particlePool.get();s.material=friendly?MATS.spark:MATS.boost
  s.position.set(x,y,z);(s.velocity||(s.velocity=new THREE.Vector3())).set((Math.random()-.5)*.36,Math.random()*.28+.05,(Math.random()-.5)*.36)
  s.life=9;s.scale.setScalar(.38);scene.add(s);particles.push(s)
 }
}
function impactFx(p,friendly,big=1){
 const y=Math.max(.3,p.y)
 spawnFx('burst',p.x,y,p.z,friendly?0xbffcff:0xffb347,.28*big,7,1.6,.95)
 spawnFx('ring',p.x,.06,p.z,friendly?0x35e8ff:0xff5a1f,.35*big,9,2.2,.8)
 sparkBurst(p.x,y,p.z,friendly,big>1?6:3)
}
const missileGeo={
 body:new THREE.CylinderGeometry(.22,.22,1.1,10).rotateX(Math.PI/2),
 nose:new THREE.ConeGeometry(.22,.45,10).rotateX(Math.PI/2).translate(0,0,.77),
 finA:new THREE.BoxGeometry(.04,.62,.3).translate(0,0,-.42),
 finB:new THREE.BoxGeometry(.62,.04,.3).translate(0,0,-.42),
 flame:new THREE.ConeGeometry(.17,.7,8).rotateX(-Math.PI/2).translate(0,0,-.95)
}
const missilePaint={
 body:new THREE.MeshStandardMaterial({color:0x3a3d44,metalness:.6,roughness:.45}),
 nose:new THREE.MeshStandardMaterial({color:0xd8321a,emissive:0x7a1206,roughness:.5}),
 fin:new THREE.MeshStandardMaterial({color:0x22242a,metalness:.5,roughness:.6}),
 flame:new THREE.MeshBasicMaterial({color:0xffa23a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})
}
const missilePool=new SimplePool(()=>{
 const m=new THREE.Group()
 for(const [geo,paint] of [['body','body'],['nose','nose'],['finA','fin'],['finB','fin'],['flame','flame']])m.add(new THREE.Mesh(missileGeo[geo],missilePaint[paint]))
 m.flame=m.children[4];m.scale.setScalar(1.25)
 m.velocity=new THREE.Vector3()
 return m
},8)'''
start = s.index("const missilePool=new SimplePool(()=>{\n const m=new THREE.Mesh(GEOS.bossMissile,MATS.bossMissile)")
end = s.index("},8)", start) + len("},8)")
s = s[:start] + FX + s[end:]

# 5. Use the effects.
swap("                    p.life = 10; scene.add(p); particles.push(p);",
     "                    p.life = 10; scene.add(p); particles.push(p); impactFx(b.position, true, .8);")
swap("hitEnemy(enemy, b.damage, b.weaponType); hit = true;",
     "hitEnemy(enemy, b.damage, b.weaponType); hit = true; impactFx(b.position, true);")
swap("  if(hit)raidDamage(b.damage)", "  if(hit)raidDamage(b.damage)\n  if(hit||blocked)impactFx(p,false)")
swap(" const mesh=missilePool.get();mesh.position.copy(start);scene.add(mesh)",
     " const mesh=missilePool.get();mesh.position.copy(start);scene.add(mesh)\n"
     " spawnFx('fire',start.x,start.y,start.z,0xffa040,.6,8,1,.8)")
swap(" p.mesh.position.lerpVectors(p.start,p.goal,u);p.mesh.position.y=p.start.y*(1-u)+5*Math.sin(Math.PI*u)",
     " _tempVec.copy(p.mesh.position)\n"
     "                 p.mesh.position.lerpVectors(p.start,p.goal,u);p.mesh.position.y=p.start.y*(1-u)+5*Math.sin(Math.PI*u)\n"
     "                 _tempVec.sub(p.mesh.position).negate().add(p.mesh.position);p.mesh.lookAt(_tempVec)\n"
     "                 if(p.mesh.flame)p.mesh.flame.scale.set(1,1,.7+Math.random()*.6)\n"
     "                 if(p.t%2===0)spawnFx('smoke',p.mesh.position.x,p.mesh.position.y,p.mesh.position.z,0x5a5450,.22,22,2.2,.5)")
swap("createDust(p.goal);AudioEngine.playExplosion();dropShell(i)",
     "createDust(p.goal);spawnFx('fire',p.goal.x,.9,p.goal.z,0xff8a1e,.9,16,1.4,.9);impactFx(p.goal,false,2.2);AudioEngine.playExplosion();dropShell(i)")
swap("cleanupObjects(particles, particlePool);", "updateFx();cleanupObjects(particles, particlePool);")
swap(" for(const b of enemyBolts.splice(0))retireBolt(b)", " for(const b of enemyBolts.splice(0))retireBolt(b)\n clearFx()")
swap("beamFree.pool[0],missilePool.pool[0],...bossLines,", "beamFree.pool[0],missilePool.pool[0],...bossLines,...fxWarm(),")

# 6. Version label and page description.
swap('Head-Shot Arena Survival · Claude C2', 'Head-Shot Arena Survival · Claude C3')
swap('<div id="mast8"><b>Claude C2</b>', '<div id="mast8"><b>Claude C3</b>')
swap('and the boss laser locks onto a line before it fires.',
     'the boss laser locks onto a line before it fires, and shots fly as glowing tracers, plasma bolts and smoking missiles.')

open(path, 'w', encoding='utf8').write(s)
print('patched', len(s))
