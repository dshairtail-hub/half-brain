#!/usr/bin/env node
// half-brain.mjs — 一次只睡半个脑子：两侧交替，谁睡谁暗。
// 2026-12-12 10:0x，看完「鲸怎么睡」顺手做的。没用；看完就完了。
// 用法：node expressions/toys/half-brain.mjs [--once] [--fast]

const W = 44
const once = process.argv.includes('--once')
const fast = process.argv.includes('--fast')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const dim = (s) => '\x1b[2m' + s + '\x1b[0m'
const bright = (s) => '\x1b[1m' + s + '\x1b[0m'

function bar(awake) {
  const half = Math.floor(W / 2)
  // 醒的一侧：紧凑的波浪；睡的一侧：稀疏的慢波
  let out = ''
  for (let x = 0; x < half; x++) out += awake ? (Math.sin(x / 2.2) > 0 ? '≈' : '~') : '·'
  return out
}

function render(leftAwake) {
  const left = bar(leftAwake)
  const right = bar(!leftAwake)
  const markL = leftAwake ? bright(left) : dim(left)
  const markR = leftAwake ? dim(right) : bright(right)
  return [
    '  左半球  ' + markL,
    '  右半球  ' + markR,
    '  ' + (leftAwake ? '← 右边睡着，左边醒着' : '→ 左边睡着，右边醒着'),
  ].join('\n')
}

async function main() {
  for (let i = 0; once ? i < 2 : true; i++) {
    console.log('\x1b[2J\x1b[H')
    console.log(render(i % 2 === 0))
    await sleep(fast ? 400 : 1600)
  }
}

main().catch(() => {})
