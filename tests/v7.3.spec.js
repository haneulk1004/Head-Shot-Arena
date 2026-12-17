// V7.3: 기록/결과 화면, 스폰 거리, 보스 레이저, 모바일 레벨업 카드 검증
const { test, expect } = require('@playwright/test');
const path = require('path');

const THREE_LOCAL = path.join(__dirname, '..', 'node_modules', 'three', 'build', 'three.min.js');

test.beforeEach(async ({ page }) => {
  await page.route('**/three@0.128.0/build/three.min.js', (route) =>
    route.fulfill({ path: THREE_LOCAL, contentType: 'application/javascript' })
  );
});

test('시작 화면에 목표·조작 안내와 최고 기록이 보인다', async ({ page }) => {
  await page.goto('/index.html');
  await expect(page.locator('#start-screen')).toContainText('V7.3');
  await expect(page.locator('#start-objective')).toContainText('60초마다 보스');
  await expect(page.locator('#start-controls')).toContainText('1~4');
  await expect(page.locator('#start-best-record')).toContainText('최고 기록');
});

test('적 스폰 거리는 14~18이고 맵 경계 밖으로 나가지 않는다', async ({ page }) => {
  await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await page.goto('/index.html');
  const result = await page.evaluate(() => {
    startGame();
    enemies.length = 0;
    player.group.position.set(0, 0, 0);
    const distances = [];
    for (let i = 0; i < 8; i++) {
      spawnTimer = 100;
      spawnEnemy();
      const e = enemies[enemies.length - 1];
      distances.push(Math.hypot(e.group.position.x, e.group.position.z));
    }
    // 모서리에서도 경계 안쪽에 스폰되는지
    enemies.length = 0;
    player.group.position.set(43, 0, 43);
    const positions = [];
    for (let i = 0; i < 8; i++) {
      spawnTimer = 100;
      spawnEnemy();
      const e = enemies[enemies.length - 1];
      positions.push([e.group.position.x, e.group.position.z]);
    }
    return { distances, positions };
  });
  for (const d of result.distances) {
    expect(d).toBeGreaterThanOrEqual(13.9);
    expect(d).toBeLessThanOrEqual(18.1);
  }
  for (const [x, z] of result.positions) {
    expect(Math.abs(x)).toBeLessThanOrEqual(44);
    expect(Math.abs(z)).toBeLessThanOrEqual(44);
  }
});

test('게임오버 결과 화면 값과 최고 기록 저장이 동작한다', async ({ page }) => {
  await page.goto('/index.html');
  await page.evaluate(() => {
    startGame();
    score = 1234; killCount = 7; gameTime = 75; player.titanLevel = 1;
    endGame();
  });
  await expect(page.locator('#game-over')).toBeVisible();
  await expect(page.locator('#result-score')).toHaveText('1234');
  await expect(page.locator('#final-time')).toHaveText('01:15');
  await expect(page.locator('#result-kills')).toHaveText('7');
  await expect(page.locator('#result-stage')).toHaveText('HYBRID');
  await expect(page.locator('#result-record-badge')).toContainText('최고 기록 경신');

  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('head-shot-arena-best-v1'))
  );
  expect(saved).toEqual({ score: 1234, time: 75, kills: 7 });

  await page.reload();
  await expect(page.locator('#start-best-record')).toContainText('1234점');
  await expect(page.locator('#start-best-record')).toContainText('7처치');
});

test('보스 레이저는 예고 후 선상에 있을 때만 데미지를 준다', async ({ page }) => {
  await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await page.goto('/index.html');
  const result = await page.evaluate(() => {
    startGame();
    enemies.length = 0;
    spawnBoss();
    const boss = enemies.find((e) => e.type === 'boss');
    boss.group.position.set(0, 0, 0);
    player.group.position.set(10, 0, 0);
    hp = 100; lastDamageTime = 0;

    // 예고 단계: 아직 데미지 없음
    boss.laserTimer = 119;
    boss.updateAI(player);
    const telegraph = { state: boss.laserState, hp };

    // 발사 단계까지 진행: 선상에 서 있으면 피격
    for (let i = 0; i < 50; i++) boss.updateAI(player);
    const fired = { state: boss.laserState, hp, length: boss.laserLength };

    // 예고 중 옆으로 피하면 맞지 않음
    hp = 100; lastDamageTime = 0;
    player.group.position.set(10, 0, 0);
    boss.laserTimer = 119;
    boss.updateAI(player); // 조준 고정 (동쪽)
    player.group.position.set(10, 0, 10); // 선상 이탈
    for (let i = 0; i < 50; i++) boss.updateAI(player);
    const dodged = { hp };

    return { telegraph, fired, dodged };
  });
  expect(result.telegraph.state).toBe('telegraph');
  expect(result.telegraph.hp).toBe(100);
  expect(result.fired.state).toBe('firing');
  expect(result.fired.hp).toBeLessThan(100);
  expect(result.fired.length).toBeLessThanOrEqual(40);
  expect(result.dodged.hp).toBe(100);
});

test('360px 모바일에서 레벨업 카드 3장이 화면 안에 보인다', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/index.html');
  await page.evaluate(() => { startGame(); showLevelUpScreen(); });
  const cards = page.locator('.upgrade-card');
  await expect(cards).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    const box = await cards.nth(i).boundingBox();
    expect(box).not.toBeNull();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(360);
  }
});
