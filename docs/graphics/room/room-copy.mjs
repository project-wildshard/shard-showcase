#!/usr/bin/env node
// room-copy.mjs: give one clean room its copy of the remaster manual.
//
//   node docs/graphics/room/room-copy.mjs <room> <room checkout>
//   node docs/graphics/room/room-copy.mjs brasscap ~/projects/game-demos/brasscap-clean-room
//
// docs/graphics/ here is the one source. A room session may run on a
// machine that cannot see this checkout, so the room gets all of it, and
// nothing is committed for it:
//   docs/REMASTER.md                         rooms/<room>.md, as it is
//   docs/REMASTER-MANUAL.md                  the manual
//   docs/2026-12-02-graphics-audit.md        the audit, as it is
//   docs/reference/**                        every research note, as it is
//   .claude/skills/remaster-room/SKILL.md    room-skill.md, as it is
// The files sit in the room as they sit here, so their links to each
// other hold. Re-run after any of them changes; never edit a room's copy.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const graphics = resolve(here, '..')
const [room, target] = process.argv.slice(2)
const fail = (message) => {
  console.error(`room-copy: ${message}`)
  process.exit(2)
}
if (!room || !target) fail('usage: room-copy.mjs <room> <room checkout>')
const roomFile = join(here, 'rooms', `${room}.md`)
if (!existsSync(roomFile)) fail(`no room file: ${roomFile}`)
const out = resolve(target.replace(/^~(?=\/)/u, process.env.HOME ?? '~'))
if (!existsSync(join(out, 'package.json'))) fail(`not a room checkout: ${out}`)

const sha = execFileSync('git', ['-C', graphics, 'log', '-1', '--format=%h', '--', '.'], { encoding: 'utf8' }).trim()

/** Swap exactly one occurrence, so a reworded source fails loudly. */
const swap = (text, from, to) => {
  if (text.split(from).length !== 2) fail(`expected one "${from.slice(0, 40)}" in the manual`)
  return text.replace(from, to)
}

let manual = readFileSync(join(graphics, 'REMASTER-MANUAL.md'), 'utf8')
const state = /^> \*\*State:\*\*[^\n]*(?:\n> [^\n]*)*/mu
if (!state.test(manual)) fail('the manual has no State line')
manual = manual.replace(
  state,
  [
    `> **State:** a copy for this room, made from \`docs/graphics/\` on`,
    `> shard-showcase's main at \`${sha}\`. Never edit it here: fix the`,
    `> source and re-run its \`room/room-copy.mjs\`. This room's starting`,
    `> point is \`docs/REMASTER.md\`. The audit and every research note`,
    `> this manual names are copied beside it, in \`docs/\` and`,
    `> \`docs/reference/\`.`,
  ].join('\n'),
)
manual = swap(manual, '[docs/decisions.md](../decisions.md)', 'shard-showcase `docs/decisions.md`')
manual = swap(manual, 'The `look-loop` skill has', "Shard-showcase's `look-loop` skill has")
if (/\]\(\.\.\//u.test(manual)) fail('the manual links above docs/')

const write = (path, text) => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
  console.log(`wrote ${path}`)
}
write(join(out, 'docs', 'REMASTER.md'), readFileSync(roomFile, 'utf8'))
write(join(out, 'docs', 'REMASTER-MANUAL.md'), manual)
// The two swaps lengthen a line each: reflow to this repo's 72 columns.
execFileSync('node', [resolve(graphics, '../../src/scripts/.kit/md-wrap.mjs'), join(out, 'docs', 'REMASTER-MANUAL.md')])
for (const name of ['2026-12-02-graphics-audit.md']) {
  write(join(out, 'docs', name), readFileSync(join(graphics, name), 'utf8'))
}
// The notes: replace the room's folder whole, so a note removed here goes there too.
rmSync(join(out, 'docs', 'reference'), { recursive: true, force: true })
cpSync(join(graphics, 'reference'), join(out, 'docs', 'reference'), { recursive: true })
console.log(`wrote ${join(out, 'docs', 'reference')}/`)
write(join(out, '.claude', 'skills', 'remaster-room', 'SKILL.md'), readFileSync(join(here, 'room-skill.md'), 'utf8'))
