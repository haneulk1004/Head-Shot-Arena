const {test,expect}=require('@playwright/test')
const path=require('node:path')
test.beforeEach(async ({page})=>{
  await page.route('**/three@0.128.0/build/three.min.js', route=>route.fulfill({
    path:path.join(__dirname,'../node_modules/three/build/three.min.js'),
    contentType:'application/javascript'
  }))
})
test('모션 체험이 일반 게임에 영향을 주지 않는다',async({page})=>{
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/index.html')
  await page.click('#openLab')
  await page.click('#walk')
  await page.click('#slow')
  await page.click('#bodies button:last-child')
  await page.click('#forms button:last-child')
  await page.click('#act')
  await page.click('#hit')
  await expect(page.locator('#slow')).toHaveAttribute('aria-pressed','true')
  await page.click('#leave')
  await page.getByText('GAME START',{exact:true}).click()
  await expect(page.locator('#game-timer')).not.toHaveText('00:00',{timeout:10000})
  expect(await page.evaluate(()=>[player.titanLevel, currentWeapon, score,hp])).toEqual([0,'pistol',0,100])
  expect(errors).toEqual([])
})
test('주사율과 방향에 관계없이 1초 이동 거리가 같다',async({page})=>{
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0})
  await page.goto('/index.html')
  const results=await page.evaluate(()=>{
    const distances=[]
    obstacles.length=0
    for(const hz of [30,60,90,120,144]){
      for(const diagonal of [false,true]){
        player.group.position.set(0,0,0)
        resetClock()
        keys.w=true
        keys.a=diagonal
        for(let i=0;i<=hz;i++)advanceWorld(i*1000/hz)
        distances.push(player.group.position.length())
      }
    }
    return distances
  })
  for(const distance of results)expect(distance).toBeCloseTo(5.4,5)
})
