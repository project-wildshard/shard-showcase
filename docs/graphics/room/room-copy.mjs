#!/usr/bin/env node
// room-copy.mjs: give one clean room its copy of the graphics bible.
//
//   node docs/graphics/room/room-copy.mjs <room> <room checkout>
//   node docs/graphics/room/room-copy.mjs brasscap ~/projects/game-demos/brasscap-clean-room
//
// docs/graphics/ here is the one source. A room session may run on a
// machine that cannot see this checkout, so the room gets all of it, and
// nothing is committed for it:
//   docs/REMASTER.md                         rooms/<room>.md
//   docs/HOW-TO-GRAPHICS-BIBLE.md            the bible
//   docs/reference/**                        every research note the bible cites
//   .claude/skills/remaster-room/SKILL.md    room-skill.md
// Clean rooms stand alone: every copied text names no other room, no
// link leaves the room, and this repo is never named. Other rooms become
// a plain description ("the Western room"). The old manual and audit
// copies are removed. It fails, and writes nothing, if the bible cites a
// reference note that does not exist or a copy still points outside.
// Re-run after any of these files changes; never edit a room's copy.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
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

// The nine rooms, by slug, and what another room calls each one.
const ROOMS = [
  ['brasscap', ['Brasscap Mesa', 'Brasscap'], 'the Western room'],
  ['cratefall', ['Cratefall'], 'the industrial town room'],
  ['signal-dunes', ['Signal Dunes'], 'the dunes room'],
  ['driftwood', ['Driftwood'], 'the coast room'],
  ['mossgate', ['Mossgate'], 'the moss room'],
  ['nalati', ['Nalati'], 'the steppe room'],
  ['nine-dragon', ['Nine Dragon'], 'the neon city room'],
  ['pine-hollow', ['Pine Hollow'], 'the pine forest room'],
  ['sky-reach', ['Sky Reach'], 'the sky room'],
]
if (!ROOMS.some(([slug]) => slug === room)) fail(`unknown room: ${room}`)

/** Make one text stand alone in this room. `from` is its source path
 *  under docs/graphics/ (null: its links are already the room's). */
const standalone = (text, name, from = null) => {
  let t = text
  // a link that leaves what the room gets: keep the words, drop the link
  if (from) {
    t = t.replace(/\[([^\]]+)\]\(([^)\s#]+)(#[^)]*)?\)/gu, (whole, label, link) => {
      if (/^[a-z]+:/iu.test(link)) return whole
      const to = relative(graphics, resolve(dirname(join(graphics, from)), link))
      const kept = to === 'HOW-TO-GRAPHICS-BIBLE.md' || to === 'reference' || to.startsWith('reference/')
      return kept ? whole : label
    })
  }
  for (const [slug, names, label] of ROOMS) {
    if (slug === room) continue
    for (const n of names) {
      // a two-word name may be wrapped across a line ("Pine\n  Hollow")
      const p = n.split(' ').join('\\s+')
      t = t.replace(new RegExp(`${p}'s`, 'gu'), `${label}'s`)
      t = t.replace(new RegExp(`\\b${p}\\b`, 'gu'), label)
    }
  }
  // "the the Western room" after an article in the source
  t = t.replace(/\b([Tt])he the /gu, '$1he ')
  t = t.replace(/(^|[.!?]\s+|^- |\*\*)the (\w+ (?:\w+ )?room)/gmu, (_m, pre, rest) => `${pre}The ${rest}`)
  for (const bad of [/shard-showcase/iu, /Wildshard/u, /Kitchen Sink/iu, /plans-jake/u]) {
    const at = t.search(bad)
    if (at >= 0) fail(`${name} still names ${bad} near: ${t.slice(Math.max(0, at - 60), at + 60).replace(/\n/gu, ' ')}`)
  }
  return t
}

let bible = readFileSync(join(graphics, 'HOW-TO-GRAPHICS-BIBLE.md'), 'utf8')
// every reference note the bible cites must exist
for (const [, note] of bible.matchAll(/`reference\/([\w./-]+?\.md)`/gu)) {
  if (!existsSync(join(graphics, 'reference', note))) fail(`the bible cites reference/${note}, which does not exist`)
}
const header = /^> Written by:[^\n]*(?:\n> [^\n]*)*\n\n> \*\*State:\*\*[^\n]*(?:\n> [^\n]*)*/mu
if (!header.test(bible)) fail('the bible has no Written by / State header')
bible = bible.replace(
  header,
  [
    `> **State:** this room's copy, made at \`${sha}\` of its source. Never`,
    `> edit it here; when it is wrong, say what failed in \`NEXT.md\`.`,
    `> This room's starting point is \`docs/REMASTER.md\`; the notes it`,
    `> cites are beside it in \`docs/reference/\`.`,
  ].join('\n'),
)
// the paragraph that points at the ledgers kept with the source
bible = bible.replace(/Their ledgers, with\nevery entry's full text, are[\s\S]*?technique-audit\.md\]\([^)]*\)\.\n/u,
  'Their full ledgers are kept with the source.\n')

// Build every copy in memory first, so a failure writes nothing.
const files = new Map()
files.set(join(out, 'docs', 'REMASTER.md'), standalone(readFileSync(roomFile, 'utf8'), `rooms/${room}.md`, `room/rooms/${room}.md`))
files.set(join(out, 'docs', 'HOW-TO-GRAPHICS-BIBLE.md'), standalone(bible, 'the bible', 'HOW-TO-GRAPHICS-BIBLE.md'))
files.set(join(out, '.claude', 'skills', 'remaster-room', 'SKILL.md'), standalone(readFileSync(join(here, 'room-skill.md'), 'utf8'), 'room-skill.md'))
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]))
const notes = walk(join(graphics, 'reference'))
const binaries = []
for (const f of notes) {
  const to = join(out, 'docs', 'reference', relative(join(graphics, 'reference'), f))
  const rel = relative(graphics, f)
  if (f.endsWith('.md')) files.set(to, standalone(readFileSync(f, 'utf8'), rel, rel))
  else binaries.push([f, to])
}

rmSync(join(out, 'docs', 'reference'), { recursive: true, force: true })
for (const old of ['REMASTER-MANUAL.md', '2026-12-02-graphics-audit.md']) {
  if (existsSync(join(out, 'docs', old))) {
    rmSync(join(out, 'docs', old))
    console.log(`removed ${join(out, 'docs', old)}`)
  }
}
for (const [path, text] of files) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
  console.log(`wrote ${path}`)
}
for (const [from, to] of binaries) {
  mkdirSync(dirname(to), { recursive: true })
  writeFileSync(to, readFileSync(from))
}
if (binaries.length) console.log(`wrote ${binaries.length} more files under ${join(out, 'docs', 'reference')}/`)
// the room's own line width
for (const path of files.keys()) {
  if (path.endsWith('.md') && !path.includes('.claude')) {
    execFileSync('node', [resolve(graphics, '../../src/scripts/.kit/md-wrap.mjs'), path])
  }
}
