#!/usr/bin/env node
// room-copy.mjs: give one clean room its copy of the remaster manual.
//
//   node docs/graphics/room/room-copy.mjs <room> <room checkout>
//   node docs/graphics/room/room-copy.mjs brasscap ~/projects/game-demos/brasscap-clean-room
//
// docs/graphics/ here is the one source. A room gets three files, and
// nothing is committed for it:
//   docs/REMASTER.md                         rooms/<room>.md, as it is
//   docs/REMASTER-MANUAL.md                  the manual, made to stand alone
//   .claude/skills/remaster-room/SKILL.md    room-skill.md, as it is
// Standing alone: a room does not hold the audit or the research notes,
// so every link to them becomes plain text and the State line says where
// they are. Re-run after the manual changes; never edit a room's copy.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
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

const sha = execFileSync('git', ['-C', graphics, 'log', '-1', '--format=%h', '--', 'REMASTER-MANUAL.md'], {
  encoding: 'utf8',
}).trim()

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
    `> **State:** a copy for this room, made from shard-showcase`,
    `> \`docs/graphics/REMASTER-MANUAL.md\` at \`${sha}\`. Never edit it here:`,
    `> fix the source and re-run its \`room/room-copy.mjs\`. This room's`,
    `> starting point is \`docs/REMASTER.md\`. The audit and the research`,
    `> notes this manual names (\`reference/...\`) are not in the room; they`,
    `> are in \`~/projects/games/wildshard/shard-showcase/docs/graphics/\`.`,
  ].join('\n'),
)
manual = swap(manual, '[docs/decisions.md](../decisions.md)', 'shard-showcase `docs/decisions.md`')
manual = swap(manual, 'The `look-loop` skill has', "Shard-showcase's `look-loop` skill has")
// Every other link points at the audit or a research note: keep its words.
manual = manual.replace(/\[([^\]]+)\]\((?!https?:)[^)\s]+\)/gu, '$1')
if (/\]\((?!https?:)/u.test(manual)) fail('a relative link survived')

const write = (path, text) => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
  console.log(`wrote ${path}`)
}
write(join(out, 'docs', 'REMASTER.md'), readFileSync(roomFile, 'utf8'))
write(join(out, 'docs', 'REMASTER-MANUAL.md'), manual)
// The two swaps lengthen a line each: reflow to this repo's 72 columns.
execFileSync('node', [resolve(graphics, '../../src/scripts/.kit/md-wrap.mjs'), join(out, 'docs', 'REMASTER-MANUAL.md')])
write(join(out, '.claude', 'skills', 'remaster-room', 'SKILL.md'), readFileSync(join(here, 'room-skill.md'), 'utf8'))
