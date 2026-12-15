#!/usr/bin/env node
// Version stamps for the pages (2026-12-15). The servers let a browser keep a file for an hour; a reader who had the panes open
// before a publication then got a new page with an old script, and the page stopped. So every page names its scripts and styles
// with a stamp of their content (panes.js?v=1a2b3c4d), and the joint page names its two panes the same way: a new page always
// fetches the files it was written for, and a file that did not change keeps its stamp and stays cached.
//   node deploy/stamp.mjs        run before every publication (publish.sh runs it); it changes nothing when nothing changed
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../examples')
const stamp = (f) => createHash('sha1').update(readFileSync(resolve(DIR, f))).digest('hex').slice(0, 8)
const ASSETS = ['dictionary.js', 'panes.js', 'service.js', 'panes.css'], PANES = ['map-openlayers.html', 'scatter-d3-canvas.html']
let changed = 0
const write = (f, text, was) => { if (text !== was) { writeFileSync(resolve(DIR, f), text); changed++; console.log('stamped', f) } }
const assets = (f) => { const was = readFileSync(resolve(DIR, f), 'utf8')
  write(f, was.replace(/((?:src|href)=")(dictionary\.js|panes\.js|service\.js|panes\.css)(?:\?v=[0-9a-f]*)?"/g, (m, a, file) => `${a}${file}?v=${stamp(file)}"`), was) }
const pages = readdirSync(DIR).filter((f) => f.endsWith('.html'))
for (const f of pages.filter((f) => f !== 'linked.html')) assets(f)   // the panes first: their stamps are part of what the joint page stamps
{ const f = 'linked.html', was = readFileSync(resolve(DIR, f), 'utf8'), line = `const STAMP = { ${PANES.map((p) => `'${p}': '${stamp(p)}'`).join(', ')} }`
  if (!/const STAMP = \{[^}]*\}/.test(was)) throw new Error('linked.html: the STAMP line is missing')
  writeFileSync(resolve(DIR, f), was.replace(/const STAMP = \{[^}]*\}/, line)); assets(f) }
for (const f of pages) for (const a of ASSETS) { const t = readFileSync(resolve(DIR, f), 'utf8'); if (new RegExp(`(src|href)="${a.replace('.', '\\.')}"`).test(t)) throw new Error(`${f}: ${a} is not stamped`) }
console.log(changed ? `${changed} page(s) stamped` : 'stamps are current')
