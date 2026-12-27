// CI smoke：跑一遍 --once --clock，确认 24 帧、白天/夜间都出现
import { execFileSync } from 'node:child_process'

const out = execFileSync(process.execPath, ['half-brain.mjs', '--once', '--clock'], { encoding: 'utf8' })
const frames = out.split('\x1b[2J').length - 1
if (frames !== 24) {
  console.error('expected 24 frames, got', frames)
  process.exit(1)
}
if (!out.includes('白天') || !out.includes('夜间')) {
  console.error('missing day or night frames')
  process.exit(1)
}
console.log('ok frames=' + frames + ' len=' + out.length)
