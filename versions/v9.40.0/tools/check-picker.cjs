// From versions/v9.40.0 after installing the repo's Playwright dependencies:
// node tools/check-picker.cjs pc/index.html animated
// node tools/check-picker.cjs /path/to/candidate.html still
// Set CHANNEL=msedge to use Edge. This is a functional check, not a frame benchmark.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
const [file, mode] = process.argv.slice(2)
if (!file || !['animated', 'still'].includes(mode)) {
  throw Error('Expected a local game file and either animated or still')
}

async function main() {
  const browser = await chromium.launch({ channel: process.env.CHANNEL || undefined })
  try {
    const page = await browser.newPage({ reducedMotion: 'no-preference' })
    const errors = []
    page.on('pageerror', err => errors.push(err.message))
    await page.clock.install()
    await page.goto(pathToFileURL(file).href)
    await page.waitForFunction(() => typeof preparing !== 'undefined' && !preparing)
    const until = await page.evaluate(() => Date.now() + 2000)
    await page.clock.pauseAt(new Date(until))
    await page.locator('#launch8').evaluate(button => button.click())
    const picker = page.locator('#pick1228')
    assert(await picker.isVisible(), 'picker is hidden')
    const cards = picker.locator('.card')
    assert.equal(await cards.count(), 3)
    for (let i = 0; i < 3; i++) {
      const card = cards.nth(i)
      await card.evaluate(button => button.click())
      await card.evaluate(async el => {
        const pic = el.querySelector('.pic')
        const image = new Image()
        pic.initialURL = pic.style.backgroundImage
        if (!pic.initialURL.startsWith('url("')) throw Error('missing portrait')
        image.src = pic.initialURL.slice(5, -2)
        await image.decode()
      })
      let sawCanvas = false
      for (let second = 1; second <= 10; second++) {
        // Sample each simulated second without sleeping through the preview loop.
        await page.clock.fastForward(1000)
        const state = await picker.evaluate((root, index) => {
          const list = [...root.querySelectorAll('.card')]
          const selected = list[index]
          const pic = selected.querySelector('.pic')
          const css = getComputedStyle(pic)
          return {
            focus: selected.getAttribute('aria-checked') === 'true' &&
              getComputedStyle(selected).boxShadow !== 'none' &&
              root.querySelectorAll('[aria-checked=true]').length === 1,
            live: !!pic.querySelector('canvas'),
            still: !root.querySelector('canvas, .moving1231') &&
              css.backgroundImage === pic.style.backgroundImage &&
              css.transform === 'none' && css.animationName === 'none' &&
              pic.offsetWidth > 0 && pic.offsetHeight > 0,
            same: pic.style.backgroundImage === pic.initialURL
          }
        }, i)
        assert(state.focus, 'selection highlight missing')
        if (mode === 'still') {
          assert(state.still, 'unexpected motion or hidden portrait')
          assert(state.same, 'portrait changed')
        }
        sawCanvas ||= state.live
      }
      if (mode === 'animated') assert(sawCanvas, 'preview canvas never appeared')
      console.log('OK', i + 1, mode)
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
main().catch(err => { console.error(err.message); process.exitCode = 1 })
