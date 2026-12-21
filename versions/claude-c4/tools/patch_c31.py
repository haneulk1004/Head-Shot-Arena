"""Apply Claude C3.1 on top of a Claude C3 dist/index.html.

Tracers and shell casings take their direction from the actual flight or facing vector, not from
player.group.rotation.y, which lookAt() leaves mirrored for targets behind the player. Tails are shorter.
Usage: python3 patch_c31.py path/to/index.html
"""
import sys

path = sys.argv[1]
s = open(path, encoding='utf8').read()


def swap(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)


# 1. Point each tracer along its velocity.
swap("                    bullet.rotation.y = player.group.rotation.y + (startAngle + (step * i));\n", "")
swap("                    bullet.velocity = _tempDir.clone().multiplyScalar(speed);",
     "                    bullet.velocity = _tempDir.clone().multiplyScalar(speed);\n"
     "                    bullet.rotation.set(0, Math.atan2(bullet.velocity.x, bullet.velocity.z), 0);")

# 2. Eject casings to the side the player actually faces.
swap("                createShell(player.group.position, player.group.rotation.y);",
     "                player.group.getWorldDirection(_tempDir);\n"
     "                createShell(player.group.position, Math.atan2(_tempDir.x, _tempDir.z));")

# 3. Shorter, slimmer tails.
swap("head: [.11, .11, .26], halo: .26, streak: [.12, 1.3] }", "head: [.11, .11, .26], halo: .26, streak: [.09, .42] }")
swap("head: [.07, .07, .34], halo: .17, streak: [.06, 2.6] }", "head: [.07, .07, .34], halo: .17, streak: [.05, .7] }")
swap("streak.scale.set(.16, .16, 1.1); streak.position.z = -.15;", "streak.scale.set(.13, .13, .45); streak.position.z = -.15;")

# 4. Version label.
swap('Head-Shot Arena Survival · Claude C3', 'Head-Shot Arena Survival · Claude C3.1')
swap('<div id="mast8"><b>Claude C3</b>', '<div id="mast8"><b>Claude C3.1</b>')

open(path, 'w', encoding='utf8').write(s)
print('patched', len(s))
