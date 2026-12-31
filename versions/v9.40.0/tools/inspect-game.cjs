// From versions/v9.40.0: node tools/inspect-game.cjs show1231 fillSummary ranks930
// Literal, case-sensitive OR search. Line numbers refer to the unpacked test view.
// Reports the first hit per term per line without dumping embedded assets.
const path = require('node:path')
const openGame = require('../tests/open.cjs')
const terms = [...new Set(process.argv.slice(2))]
if (!terms.length || terms.some(term => !term || term.length > 120)) {
  console.error('Usage: node tools/inspect-game.cjs TERM [TERM ...] (1-120 characters each)')
  process.exitCode = 2
} else {
  const html = openGame(path.join(__dirname, '../pc/index.html'))
  const found = new Set()
  let line = 1
  let start = 0
  while (start < html.length) {
    const next = html.indexOf('\n', start)
    const end = next < 0 ? html.length : next
    const row = html.slice(start, end)
    for (const term of terms) {
      const at = row.indexOf(term)
      if (at < 0) continue
      found.add(term)
      const lo = Math.max(0, at - 60)
      const hi = Math.min(row.length, at + term.length + 100)
      const excerpt = (lo ? '…' : '') + row.slice(lo, hi).trim() + (hi < row.length ? '…' : '')
      console.log(JSON.stringify({ term, line, column: at + 1, excerpt }))
    }
    start = end + 1
    line++
  }
  for (const term of terms) {
    if (!found.has(term)) {
      console.error('Not found:', term)
      process.exitCode = 1
    }
  }
}
