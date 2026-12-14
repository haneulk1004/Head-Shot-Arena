const { test, expect } = require('@playwright/test')

test('V7.2 적 5종 출현과 치유, 보스 단계 전환', async ({ page }) => {
  await page.addInitScript(() => { window.requestAnimationFrame = () => 0 })
  await page.goto('/Arena-V7.2.html')
  const result = await page.evaluate(() => {
    startGame()
    const original = Math.random
    try {
      for (const sample of [.9, .1, .3, .42]) {
        Math.random = () => sample
        spawnTimer = 100
        spawnEnemy()
      }
    } finally {
      Math.random = original
    }
    spawnBoss()
    const [normal, fast, melee, healer, boss] = enemies.slice(-5)
    normal.hp = 18
    healer.group.position.copy(normal.group.position)
    healer.updateAI(player)
    boss.hp = 1499
    boss.updateAI(player)
    return {
      models: [normal, fast, melee, healer, boss].map(e => e.hybrid.type),
      healed: normal.hp,
      phase: boss.isPhase2
    }
  })
  expect(result).toEqual({
    models: ['normal', 'fast', 'melee', 'healer', 'boss'],
    healed: 23,
    phase: true
  })
})
