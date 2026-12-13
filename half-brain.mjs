#!/usr/bin/env node
// half-brain.mjs — 一次只睡半个脑子：两侧交替，谁睡谁暗。
// 2026-12-12 10:0x，看完「鲸怎么睡」顺手做的。没用；看完就完了。
// 2026-12-13 18:2x 加了 --clock：白天两边都醒，夜里才轮流睡——更接近真的鲸。
// 用法：node expressions/toys/half-brain.mjs [--once] [--fast] [--clock]

const W = 44
const once = process.argv.includes('--once')
const fast = process.argv.includes('--fast')
const clock = process.argv.includes('--clock')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const dim = (s) => '\x1b[2m' + s + '\x1b[0m'
const bright = (s) => '\x1b[1m' + s + '\x1b[0m'

function bar(awake, asleepMark) {
  const half = Math.floor(W / 2)
  let out = ''
  for (let x = 0; x < half; x++) {
    if (!awake) out += asleepMark
    else out += Math.sin(x / 2.2) > 0 ? '≈' : '~'
  }
  return out
}

// i 是轮换序号；clock 模式下白天两边都醒
function stateAt(i) {
  if (!clock) return { leftAwake: i % 2 === 0, rightAwake: i % 2 !== 0, day: false }
  // 模拟 24 小时：每轮 = 1 小时，0–5 点与 22–23 点夜间
  const hour = i % 24
  const night = hour < 6 || hour >= 22
  if (!night) return { leftAwake: true, rightAwake: true, day: true, hour }
  const leftAwake = hour % 2 === 0
  return { leftAwake, rightAwake: !leftAwake, day: false, hour }
}

function render(i) {
  const { leftAwake, rightAwake, day, hour } = stateAt(i)
  const left = bar(leftAwake, '·')
  const right = bar(rightAwake, '·')
  const markL = leftAwake ? bright(left) : dim(left)
  const markR = rightAwake ? bright(right) : dim(right)
  const lines = []
  if (day) {
    lines.push('  左半球  ' + markL)
    lines.push('  右半球  ' + markR)
    lines.push('  ' + `白天（${String(hour).padStart(2, '0')}:00）两边都醒着`)
    return lines.join('\n')
  }
  lines.push('  左半球  ' + markL)
  lines.push('  右半球  ' + markR)
  const t = clock ? `夜间（${String(hour).padStart(2, '0')}:00）` : ''
  lines.push('  ' + t + (leftAwake ? '← 右边睡着，左边醒着' : '→ 左边睡着，右边醒着'))
  return lines.join('\n')
}

async function main() {
  // --once 给一屏样例：clock 模式跑满 24 小时，否则两个轮换各一眼
  const frames = once ? (clock ? 24 : 2) : Infinity
  const wait = once ? 120 : fast ? 400 : 1600
  for (let i = 0; i < frames; i++) {
    console.log('\x1b[2J\x1b[H')
    console.log(render(i))
    await sleep(wait)
  }
}

main().catch(() => {})
