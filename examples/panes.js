/* Shared page helpers of the panes. Pop: the reading popover behind the "i" (status) and "?" (hints) marks of the legend
   row. A native title tooltip cannot be styled; this one has a text style of its own (panes.css .pop) and shows a
   " · "-separated status as a list of lines. Hovering or focusing the mark opens it, leaving closes it. */
/* Theme (2026-12-19): the dark mode, a setting to ease the eyes, switched by the mark of the common pane (or `?theme=dark`
   where the browser remembers no choice). It shows the pages dark the way Safari's Adaptive Dark Mode
   does, done by the page itself. The page's own styles are recoloured: every colour of the stylesheets goes through one
   rule that inverts the lightness and keeps the hue, Y' = LO + (HI - LO)·(1 - Y), colour' = colour + (Y' - Y), in sRGB
   (white becomes the dark grey LO, black a near white, a blue stays blue), and the native controls follow by
   `color-scheme: dark`. What is DRAWN keeps its true colours: the map with all its layers, and the marks of the layers
   (KEEP: units, flags, classes, map selection …), in the drawing and in the legends alike. A grey is always
   recoloured; a colour is recoloured where it is text, and kept where it is a mark, unless it is pale (a pale tint is a
   surface). The few marks that would vanish on a dark ground get a value of their own (SET), and the scatterplot's
   drawing code asks `Theme.ink()` for its dark lines. The recoloured rules live in one stylesheet of their own, so
   `Theme.light(fn)` runs fn with the light styles back: the figures of Download stay light. */
window.Theme = (() => {
  const KEY = 'panes-theme', stored = () => { try { return localStorage.getItem(KEY) } catch { return null } }
  let s = location.search
  try { if (!new URLSearchParams(s).has('theme')) s = (window.top !== window ? window.top : window.opener ?? window).location.search } catch {}
  const param = new URLSearchParams(s).get('theme')
  const LO = 0.122, HI = 0.93, W = [0.2126, 0.7152, 0.0722]
  const KEEP = new Set(['--unit', '--future', '--stable', '--lost', '--new', '--map', '--flag', '--chosen', '--presence', '--suitability', '--t4cur', '--t4fut', '--chorology'])
  const SET = { '--species': '#5f95ec', '--accent': '#62adff' }
  const NAMED = { white: [255, 255, 255, 1], black: [0, 0, 0, 1], gray: [128, 128, 128, 1], grey: [128, 128, 128, 1], silver: [192, 192, 192, 1], red: [255, 0, 0, 1], orange: [255, 165, 0, 1] }
  const TOKEN = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black|gr[ae]y|silver|red|orange)\b/gi
  const parse = (c) => {
    c = c.trim().toLowerCase(); if (NAMED[c]) return NAMED[c]
    if (c[0] === '#') { let h = c.slice(1); if (h.length < 6) h = [...h].map((x) => x + x).join(''); const n = (i) => parseInt(h.slice(i, i + 2), 16); return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1] }
    const m = c.match(/rgba?\(([^)]*)\)/), p = m ? m[1].split(/[\s,\/]+/).filter(Boolean).map((v) => v.endsWith('%') ? parseFloat(v) / 100 : Number(v)) : null
    return p && p.length >= 3 && p.every(Number.isFinite) ? [p[0], p[1], p[2], p[3] ?? 1] : null
  }
  const lum = (c) => (W[0] * c[0] + W[1] * c[1] + W[2] * c[2]) / 255, grey = (c) => Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) <= 30
  const text = (c) => c[3] === 1 ? '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('') : `rgba(${c.slice(0, 3).map(Math.round).join(',')},${c[3]})`
  const turn = (c) => { const y = lum(c), d = (LO + (HI - LO) * (1 - y) - y) * 255; return [0, 1, 2].map((i) => Math.min(255, Math.max(0, c[i] + d))).concat(c[3]) }
  /** one colour of a style: `mark` says it paints a mark (a background, a border, a stroke), not text */
  const one = (tok, mark) => { const c = parse(tok); return !c || c[3] === 0 || (mark && !grey(c) && lum(c) < 0.7) ? tok : text(turn(c)) }
  /** a line colour of the drawing code: always recoloured in dark mode */
  const ink = (c) => { if (!on) return c; const p = parse(c); return p ? text(turn(p)) : c }
  const MARK = /^(background|border|outline|fill|stroke|box-shadow|column-rule)/
  let sheet = null, on = false
  function rules(list, out) {
    for (const r of list) {
      if (r.cssRules && r.conditionText !== undefined) { const inner = []; rules(r.cssRules, inner); if (inner.length) out.push(`@media ${r.conditionText} { ${inner.join(' ')} }`); continue }
      if (!r.style || !r.selectorText) continue
      const decl = []
      for (const p of r.style) {
        const v = r.style.getPropertyValue(p); if (!v || v.includes('var(')) continue
        const custom = p.startsWith('--'); if (custom && KEEP.has(p)) continue
        const n = custom && SET[p] ? SET[p] : v.replace(TOKEN, (t) => one(t, custom ? false : MARK.test(p)))
        if (n !== v) decl.push(`${p}: ${n}${r.style.getPropertyPriority(p) ? ' !important' : ''}`)
      }
      if (decl.length) out.push(`${r.selectorText} { ${decl.join('; ')} }`)
    }
  }
  function build() {
    const out = [':root { color-scheme: dark }']
    for (const s of document.styleSheets) { let list; try { list = s.cssRules } catch { continue } rules(list, out) }   // a stylesheet of another origin (the map library's) cannot be read: the map stays light anyway
    sheet = document.createElement('style'); sheet.id = 'themeDark'; sheet.textContent = out.join('\n'); document.head.append(sheet)
  }
  /** dark or light, now; `keep` writes the choice for the browser to remember and for the other pages to follow */
  function set(d, keep = false) {
    d = !!d; if (d && !sheet) build(); if (sheet) sheet.disabled = !d
    const was = on; on = d; if (keep) try { localStorage.setItem(KEY, d ? 'dark' : 'light') } catch {}
    if (was !== d) window.dispatchEvent(new Event('themechange'))   // what is drawn by code (the scatterplot) draws again
  }
  /** run fn with the light styles back (the figures of Download) */
  function light(fn) { if (!on) return fn(); sheet.disabled = true; on = false; try { return fn() } finally { sheet.disabled = false; on = true } }
  // the choice is the browser's (not cleared by Reset all: it is comfort, not work); every page of the application, a pane
  // inside the joint page or in a tab or window of its own, hears the change and follows
  window.addEventListener('storage', (e) => { if (e.key === KEY) set(e.newValue === 'dark') })
  set((stored() ?? param) === 'dark')   // at once: the stylesheets stand in the head, before this script, and the drawing code reads the palette
  return { get dark() { return on }, set, toggle: () => set(!on, true), ink, light }
})()

window.Pop = (() => {
  let box = null, owner = null, timer = null
  const el = () => {
    if (box) return box
    box = Object.assign(document.body.appendChild(document.createElement('div')), { className: 'pop' })
    // the popover can be entered (its links are clickable) and a click inside it does not close it
    box.addEventListener('mouseenter', () => clearTimeout(timer)); box.addEventListener('mouseleave', () => { clearTimeout(timer); timer = setTimeout(hide, 300) })
    box.addEventListener('click', (e) => { e.stopPropagation(); if (e.target.closest('a')) { pinned = false; setTimeout(hide, 0) } })   // a link: the window closes, the dictionary tab opens
    return box
  }
  const html = (text) => String(text ?? '').split(' · ').map((s) => `<div>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</div>`).join('')
  function show(mark) {
    const rich = mark._card ? mark._card() : null, text = mark.dataset.text; if (!rich && !text) return
    const b = el(); b.innerHTML = rich ?? (mark.dataset.head ? `<div class="head">${mark.dataset.head}</div>` : '') + html(text); b.classList.toggle('card', !!rich); b.classList.toggle('shade', !!mark.closest('.na')); b.classList.add('open'); owner = mark; b.scrollTop = 0
    const r = mark.getBoundingClientRect(), w = b.offsetWidth
    b.style.top = `${r.bottom + 6 + scrollY}px`; b.style.left = `${Math.max(6, Math.min(r.left + scrollX, innerWidth - w - 6))}px`
  }
  let pinned = false
  function hide() { if (pinned) return; if (box) box.classList.remove('open'); owner = null }
  /** bind a mark: hovering shows mark.dataset.text (kept current with set()); a click pins the popover open (touch
   *  screens have no hover), a second click or a click elsewhere closes it */
  function bind(mark) {
    mark.tabIndex = 0; mark.removeAttribute('title')
    mark.addEventListener('mouseenter', () => { clearTimeout(timer); if (!pinned) show(mark) })
    mark.addEventListener('mouseleave', () => { clearTimeout(timer); timer = setTimeout(hide, 300) })
    mark.addEventListener('click', (e) => { e.stopPropagation(); if (pinned && owner === mark) { pinned = false; hide() } else { pinned = false; show(mark); pinned = true } })
    mark.addEventListener('keydown', (e) => { if (e.key === 'Escape') { pinned = false; hide() } })
    if (!bind.doc) { bind.doc = true; document.addEventListener('click', () => { pinned = false; hide() }) }
  }
  /** set a mark's text; the mark glows briefly so that a changed status catches the eye without staying prominent */
  function set(mark, text, head) {
    mark.dataset.text = text ?? ''; if (head !== undefined) mark.dataset.head = head
    mark.classList.remove('flash'); void mark.offsetWidth; mark.classList.add('flash')
    if (owner === mark) show(mark)
    if (window.Info) Info.refresh()   // a new status means the pane was redrawn: the chosen options may have changed
  }
  /** inside a captioned group, a label that repeats the caption ("Base layer opacity" under "Base layer") loses the
   *  repeated words; the full title stays in the hover. Call after Dict.labels(). */
  function shortLabels(root = document) {
    for (const g of root.querySelectorAll('.group')) {
      const cap = g.querySelector(':scope > .cap')?.textContent.trim().toLowerCase(); if (!cap) continue
      for (const e of g.querySelectorAll('label > span[data-term]')) {
        const t = e.textContent; if (t.toLowerCase().startsWith(cap + ' ') && t.length > cap.length + 1) { if (!e.title) e.title = t; const r = t.slice(cap.length + 1); e.textContent = r[0].toUpperCase() + r.slice(1) }
      }
    }
  }
  /** a term card on an element that is not a mark (a label, a caption): card() returns the HTML, or null for nothing.
   *  Opened by resting the pointer on the element (no click: a click on a label belongs to its control) */
  function card(target, fn, delay = 450) {
    target._card = fn; let wait = null, pressed = false
    // mouseover, not mouseenter: a caption holds its warning mark, which has a window of its own. Over the mark the
    // caption's window must not open (it would replace the mark's); coming back from the mark to the words it must.
    target.addEventListener('mouseover', (e) => {
      if (e.target.closest && e.target.closest('.warn')) { clearTimeout(wait); return }
      clearTimeout(timer); if (pressed || (owner === target && box && box.classList.contains('open'))) return
      clearTimeout(wait); wait = setTimeout(() => { if (!pinned && !target.querySelector('.warn:hover')) show(target) }, delay)
    })
    target.addEventListener('mouseleave', () => { pressed = false; clearTimeout(wait); clearTimeout(timer); timer = setTimeout(hide, 300) })
    // rule (Milko, 2026-12-17): pressing an element that acts (a button, a mark, a selector, a field, a switch) closes its window
    // at once, so that it never covers what the press opens; it comes back only after the pointer has left and returned
    if (target.matches('button, select, input, [role=button], [tabindex]') || target.closest('button, label'))
      target.addEventListener('pointerdown', () => { pressed = true; clearTimeout(wait); pinned = false; hide() })
  }
  /** draw the open popover again when it belongs to this element (its content was completed) */
  const again = (target) => { if (owner === target) show(target) }
  return { bind, set, show, hide, shortLabels, card, again }
})()

/* Info: what the dictionary says of a control beyond its label. Every element labelled by a term (data-term) gets a
   term card when the term has more than a definition: the description, then `_uses` (what the control is for),
   `_methods` (how the drawing or value is produced) and `_issues` (what to keep in mind), each under the dictionary's
   own title for that field; the card's head links to the term's page on the dictionary site. A term with `_issues`
   gets a warning mark beside its label; a selector gets one beside itself when the chosen option, or the section the
   option belongs to (a source's periods), has issues. No text is written here: all of it is the dictionary's.
   THE STANDARD WINDOW (Milko, 2026-11-30): inside a [data-std] container — the labels, inputs and controls of the section
   common to both panes — a term's window shows its title (the link to the term page), its definition in italics and its
   description, nothing else; a term with a definition only keeps the dark hover (the native title). A selector there
   shows its CURRENT OPTION's term by the same rule, and nothing when its options are plain values. The warning marks
   keep the `_issues` card. The elements of the map and the scatterplot themselves keep the richer card. */
window.Info = (() => {
  const SECT = ['_uses', '_methods', '_issues'], q = new URLSearchParams(location.search), h = location.hostname
  const SITE = q.get('dictsite') || (['localhost', '127.0.0.1'].includes(h) ? 'http://localhost:8529' : h.startsWith('panes.') ? `https://dictionary.${h.slice(6)}` : location.origin) + '/_db/metadata/web/'
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const href = (g) => `${SITE}#/term/${encodeURIComponent(g)}`
  // a dataset's page on the dictionary site, addressed by the record's code: what a `[words](dataset:CODE)` link in a
  // text and the title of a source in the Source card open (2026-11-20)
  const dataset = (code) => `${SITE}#/dataset/${encodeURIComponent(code)}`
  // every link to the dictionary site goes to ONE tab, named: the first click opens it, the next ones show their term
  // there (Milko, 2026-11-14); any other link opens a tab of its own
  const TERM = 'target="dictionary"', OUT = 'target="_blank" rel="noopener"'
  // a link to a term must never show the term's identifier (Milko, 2026-11-14): when the visible text is the bare
  // identifier, the term's title stands for it. Titles not fetched yet are fetched and the card is drawn again.
  let want = new Set()
  const linkText = (txt, g) => { const bare = txt.replace(/^`|`$/g, ''); if (bare !== g) return txt; if (Dict.terms.has(g)) return Dict.terms.get(g) ? esc(Dict.title(g)) : txt; want.add(g); return '…' }
  /** the dictionary's Markdown, as far as its texts use it: paragraphs, lists ("- "), two-column tables (the first column
   *  in the style of a label), bold, italics, code, links (a `gid.md` link is a term page, a `dataset:CODE` link a dataset page, a `#/manual/<key>` link a page of the manual) */
  const inline = (p) => p
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, url) => { if (/^https?:/.test(url)) return `<a ${OUT} href="${url}">${txt}</a>`; if (url.startsWith('#/manual/')) return `<a ${TERM} href="${SITE}${url}">${txt}</a>`; if (url.startsWith('dataset:')) return `<a ${TERM} href="${dataset(url.slice(8))}">${txt}</a>`; const g = url.replace(/\.md$/, ''); return `<a ${TERM} href="${href(g)}">${linkText(txt, g)}</a>` })
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>').replace(/`([^`]+)`/g, '<code>$1</code>')
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()))
  function mdBlock(p) {
    const ls = p.split('\n').filter((l) => l.trim())
    if (ls.length >= 2 && /^\s*\|.*\|\s*$/.test(ls[0]) && /^\s*\|[\s:|-]+\|\s*$/.test(ls[1]))
      return `<table class="tbl"><thead><tr>${cells(ls[0]).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${ls.slice(2).map((l) => `<tr>${cells(l).map((c, i) => (i ? `<td>${c}</td>` : `<td class="k">${c}</td>`)).join('')}</tr>`).join('')}</tbody></table>`
    if (ls.length && ls.every((l) => /^\s*- /.test(l))) return `<ul>${ls.map((l) => `<li>${inline(l.replace(/^\s*- /, ''))}</li>`).join('')}</ul>`
    return '<p>' + inline(p).replace(/\n/g, ' ') + '</p>'
  }
  const md = (t) => esc(t).split(/\n{2,}/).map(mdBlock).join('')
  const has = (g, f) => !!(g && Dict.info(g, f))
  // CONDITIONAL WARNINGS (2026-11-30, design notes/2026-11-30-metadata-store-conditional-terms-design.md). A term lists
  // warning terms in `_prop.ui_layout_issues`; a warning term carries `_prop._when` (active only when the condition holds)
  // and / or `_prop._unless` (inactive when it holds). A condition is { <state key>: [values] }: every key must hold; a
  // scalar state value holds when it is in the list, a list (std_dataset_ids) when it shares an element with it; a key
  // absent from the state does not hold. A warning without a condition, like a term's own `_issues`, applies always.
  // The page gives its state with Info.use(() => state); the dictionary stores the conditions, the page evaluates them.
  let getState = () => ({})
  const use = (fn) => { getState = fn }
  const holds = (cond) => { const st = getState() || {}; return Object.entries(cond).every(([k, vs]) => { const v = st[k]; return v != null && [].concat(v).some((x) => [].concat(vs).map(String).includes(String(x))) }) }
  const active = (w) => { const p = Dict.terms.get(w)?._prop; return !!Dict.terms.get(w) && (!p?._when || holds(p._when)) && !(p?._unless && holds(p._unless)) }
  const listed = (g) => Dict.terms.get(g)?._prop?.ui_layout_issues ?? []
  const warnings = (g) => listed(g).filter(active)
  const warned = (g) => has(g, '_issues') || warnings(g).length > 0
  const warningHtml = (w) => `<div class="sect issues"><div class="sub">⚠ ${esc(Dict.title(w))}</div>${has(w, '_definition') ? `<p>${esc(Dict.info(w, '_definition'))}</p>` : ''}${has(w, '_description') ? md(Dict.info(w, '_description')) : ''}</div>`
  const rich = (g) => g && (['_description', ...SECT].some((f) => has(g, f)) || !!Dict.terms.get(g)?._info?._references || warnings(g).length > 0)
  const sect = (f, body) => `<div class="sect${f === '_issues' ? ' issues' : ''}"><div class="sub">${f === '_issues' ? '⚠ ' : ''}${esc(Dict.title(f))}</div>${body}</div>`
  const refs = (R) => R && (R._citation || R._url) ? sect('_references', [...(R._citation || []), ...(R._url || [])].map(md).join('')) : ''
  /** what a term says: definition, description, the three sections, references (only: just the named sections) */
  function body(g, only) {
    let out = ''
    if (!only) { const d = Dict.info(g, '_definition'); if (d) out += `<p class="def">${esc(d)}</p>`; if (has(g, '_description')) out += md(Dict.info(g, '_description')) }
    for (const f of only || SECT) if (has(g, f)) out += sect(f, md(Dict.info(g, f)))
    if (!only || only.includes('_issues')) out += warnings(g).map(warningHtml).join('')   // the warnings that apply to the current state, each under its title
    if (!only) out += refs(Dict.terms.get(g)?._info?._references)
    return out
  }
  /** one term's part of a card: the head (its title, linked to the term page), then what it says */
  const part = (g, only) => `<div class="term"><div class="head"><a ${TERM} href="${href(g)}">${esc(Dict.title(g))} ↗</a>${q.has('debug') ? ` <code class="gid">${esc(g)}</code>` : ''}</div>${body(g, only)}</div>`
  /** the standard window of a term: title as link, definition in italics, description */
  const std = (e) => !!e.closest('[data-std]')
  const part3 = (g) => `<div class="term"><div class="head"><a ${TERM} href="${href(g)}">${esc(Dict.title(g))} ↗</a>${q.has('debug') ? ` <code class="gid">${esc(g)}</code>` : ''}</div>${has(g, '_definition') ? `<p class="def std">${esc(Dict.info(g, '_definition'))}</p>` : ''}${has(g, '_description') ? md(Dict.info(g, '_description')) : ''}</div>`
  /** a selector of the common section: styled window of the chosen option when it has a description, else its definition as the dark hover */
  function stdSelect(sel) {
    const g = sel.value, t = Dict.terms.get(g)
    if (!t) { if (sel.dataset.flag) sel.removeAttribute('title'); return }
    if (has(g, '_description')) sel.removeAttribute('title'); else sel.title = Dict.def(g) || ''
  }
  /** the same for an object that is not a term but follows the dictionary (a dataset record: `_info` texts already in
   *  the pane's language + `_references`), as the service's catalogue returns it */
  function recordBody(info = {}, only) {
    let out = ''
    if (!only && info._description) out += md(info._description)
    for (const f of only || SECT) if (info[f]) out += sect(f, md(info[f]))
    if (!only) out += refs(info._references)
    return out
  }
  /** A selector's options as blocks, in the selector's order (Milko, 2026-11-14): the chosen one is opened — a filled
   *  dot, an accent bar, its title large, everything it says; the others are quiet — an empty dot, the title, one line.
   *  Three levels never share a style: option titles, section titles (small capitals), unchosen options (grey). */
  const block = (on, title, link, open, line) => on
    ? `<div class="opt on"><div class="otitle">● ${link ? `<a ${TERM} href="${link}">${esc(title)}</a>` : esc(title)}</div>${open}</div>`
    : `<div class="opt"><div class="otitle">○ ${esc(title)}</div>${line ? `<p>${esc(line)}</p>` : ''}</div>`
  const first = (text) => Dict.plain(text || '').split(/(?<=[.:;])\s/)[0]   // an object without a definition: the opening sentence of its description
  /** only short lists whose options are all terms are listed (never the species, the countries or the units) */
  function options(sel) {
    const os = sel ? [...sel.options] : []
    if (os.length < 2 || os.length > 12 || !os.every((o) => o.value && Dict.terms.get(o.value))) return ''
    return `<div class="opts">${os.map((o) => block(o.selected, Dict.title(o.value), href(o.value), body(o.value), Dict.info(o.value, '_definition'))).join('')}</div>`
  }
  /** the terms behind a selector's choice: the chosen option and, when it belongs to another namespace than the field's own (a source's periods), that section */
  function chosen(sel) {
    const g = sel && sel.value, t = g && Dict.terms.get(g); if (!t) return []
    const nid = t._code && t._code._nid
    return [g, ...(nid && !String(sel.dataset.key).startsWith(nid) && Dict.terms.has(nid) && Dict.terms.get(nid) ? [nid] : [])]
  }
  const selectOf = (e) => (e.closest('label') || (e.classList.contains('cap') ? e.parentElement : null))?.querySelector(e.classList.contains('cap') ? ':scope > select[data-key]' : 'select[data-key]')
  const warn = () => Object.assign(document.createElement('span'), { className: 'warn', textContent: '⚠', tabIndex: 0 })
  /** build a card; when it named terms whose titles were missing, fetch them and draw the card again */
  const build = (target, fn) => { want = new Set(); const html = fn(); if (want.size) { const gs = [...want]; Dict.load(gs).then(() => Pop.again(target)) } return html }
  let targets = []
  async function init(root = document) {
    const els = [...root.querySelectorAll('[data-term], [data-info]')].filter((e) => !e._info), hostOf = (e) => (e.dataset.host || '').split(' ').filter(Boolean)   // data-host: terms whose warnings the element shows without speaking for them (Draw hosts the map selection's)
    for (const e of els) e._info = true   // claimed before the first wait: a second call while this one loads must not bind the same elements again
    await Dict.load([...SECT, '_references', ...els.flatMap((e) => [...(e.dataset.info || '').split(' '), ...hostOf(e)])])
    await Dict.load(els.flatMap((e) => [e.dataset.term, ...(e.dataset.info || '').split(' '), ...hostOf(e)].filter(Boolean).flatMap(listed)))   // the warning terms the hosts list
    for (const e of els) {
      // a label inside an element that speaks for other terms (a legend label inside its switch) has no hover of its own
      if (e.parentElement && e.parentElement.closest('[data-info]')) { e.removeAttribute('title'); continue }
      // data-info names further terms the element stands for: a label whose subject is a state property set by a gesture
      // (the map selection), or a legend label, which shows the card of the layer it switches (the check box's term)
      const gs0 = [e.dataset.term, ...(e.dataset.info || '').split(' ')].filter(Boolean), sel = selectOf(e)
      if (std(e)) {   // the standard window; a badge (chip) is always styled, were it with a definition only
        const force = e.classList.contains('chip')
        Pop.card(e, () => build(e, () => {
          if (e._quiet && e._quiet()) return null
          const gs = gs0.filter((x) => has(x, '_description') || (force && has(x, '_definition'))); if (!gs.length) return null
          e.removeAttribute('title'); return gs.map(part3).join('')
        }))
        // an element named by data-info alone (a mark, a button) whose term has a definition only: the dark hover
        if (!e.dataset.term && !force && !gs0.some((x) => has(x, '_description')) && !e.title) e.title = Dict.def(gs0[0]) || ''
        targets.push({ e, gs: [...gs0, ...hostOf(e)], sel: e.closest('[data-opt-issues]') ? sel : null, mark: null, selMark: null, std: true }); continue   // data-opt-issues: the chosen option's own warnings (a source's periods) get their mark beside the selector
      }
      Pop.card(e, () => build(e, () => {
        const gs = [...new Set([...gs0, ...chosen(sel)])].filter(rich), extra = e._extra ? e._extra() : '', opts = options(sel)
        if (!gs.length && !extra && !opts) return null
        e.removeAttribute('title')
        // the field (with options it always opens the card, were it only with its definition), then its options (the
        // chosen one opened), then the section the chosen option belongs to
        const field = gs0.filter((x) => rich(x) || ((opts || extra) && has(x, '_definition'))).map((x) => part(x)).join(''), rest = gs.filter((x) => !gs0.includes(x) && !(opts && sel && x === sel.value)).map((x) => part(x)).join('')
        return field + opts + rest + extra
      }))
      targets.push({ e, gs: [...gs0, ...hostOf(e)], sel, mark: null, selMark: null })
    }
    for (const sel of root.querySelectorAll('[data-std] select[data-key], [data-std] select[data-flag]')) {
      if (sel._std) continue; sel._std = true
      Pop.card(sel, () => build(sel, () => (has(sel.value, '_description') ? part3(sel.value) : null)))
      sel.addEventListener('change', () => { Pop.hide(); stdSelect(sel) }); stdSels.push(sel)
    }
    await refresh()
  }
  const stdSels = []
  /** a selector whose options are records, not terms (the climate source): the label's card lists every record and
   *  opens the chosen one; the selector gets the warning mark when the chosen record has issues.
   *  records() → [{ key, title, code, definition, info }], sel.value is the chosen key */
  function records(label, sel, records) {
    const cur = () => records().find((r) => String(r.key) === sel.value)
    label._extra = () => `<div class="opts">${records().map((r) => block(String(r.key) === sel.value, r.title, r.code ? dataset(r.code) : null, recordBody(r.info), r.definition && r.definition !== (r.info || {})._description ? r.definition : first(r.info && r.info._description))).join('')}</div>`
    if (std(sel)) Pop.card(sel, () => build(sel, () => { const r = cur(); if (!r) return null; const d = r.info && r.info._description, def = r.definition && r.definition !== d ? r.definition : ''; sel.removeAttribute('title'); return `<div class="term"><div class="head">${r.code ? `<a ${TERM} href="${dataset(r.code)}">${esc(r.title)} ↗</a>` : esc(r.title)}</div>${def ? `<p class="def std">${esc(Dict.plain(def))}</p>` : ''}${d ? md(d) : ''}</div>` }))   // the standard window of the chosen record: title (the link to its page), definition, description
    const mark = warn(); sel.after(mark); mark._card = () => { const r = cur(); return r && r.info && r.info._issues ? build(mark, () => `<div class="term"><div class="head">${esc(r.title)}</div>${recordBody(r.info, ['_issues'])}</div>`) : null }; Pop.bind(mark)
    const sync = () => { const r = cur(); mark.hidden = !(r && r.info && r.info._issues) }
    sel.addEventListener('change', sync); recordSyncs.push(sync); sync()
  }
  const recordSyncs = []
  let pending = null
  /** show or hide the warning marks; the sections of the chosen options are fetched on first need */
  function refresh() {
    clearTimeout(pending)
    return new Promise((done) => { pending = setTimeout(async () => {
      targets = targets.filter((t) => t.e.isConnected)
      const nids = targets.map((t) => t.sel && Dict.terms.get(t.sel.value)?._code?._nid).filter((n) => n && !Dict.terms.has(n))
      if (nids.length) await Dict.load(nids)
      for (const t of targets) {
        if (t.e.classList.contains('tog')) continue   // a legend switch: the card is enough, the mark is at the check box
        const need = t.gs.some(warned)   // an `_issues` text (always) or a listed warning that applies to the current state
        if (need && !t.mark) {
          t.mark = warn(); if (t.e.classList.contains('cap')) t.e.append(t.mark); else t.e.after(t.mark);   // inside a caption: the settings grid gives every child of a group a column
          t.mark._card = () => build(t.mark, () => t.gs.filter(warned).map((x) => part(x, ['_issues'])).join('') || null); Pop.bind(t.mark) }
        if (t.mark) t.mark.hidden = !need
        if (t.sel) {
          const gs = chosen(t.sel).filter((x) => has(x, '_issues'))
          if (gs.length && !t.selMark) { t.selMark = warn(); t.sel.after(t.selMark); t.selMark._card = () => build(t.selMark, () => chosen(t.sel).filter((x) => has(x, '_issues')).map((x) => part(x, ['_issues'])).join('') || null); Pop.bind(t.selMark) }
          if (t.selMark) t.selMark.hidden = !gs.length
        }
      }
      for (const f of recordSyncs) f()
      for (const sel of stdSels) stdSelect(sel)
      done()
    }, 60) })
  }
  /** a mark (the "?" of a pane) that opens the standard window of a term; the mark keeps its own click-to-pin behaviour */
  function mark(el, g) { el._card = () => build(el, () => (Dict.terms.get(g) ? part3(g) : null)); Pop.bind(el) }
  /** THE INFORMATION TABLE (Milko, 2026-12-04): the content of an "i" window as rows of label and value. `heading` is
   *  HTML shown above the table; a row is { term, html } — the label is the term's title (its definition as the dark
   *  hover), the value is HTML — or { html } alone for a row that reads as a sentence across both columns. */
  const table = (heading, rows) => `<div class="term">${heading || ''}<table class="tbl">${rows.filter(Boolean).map((r) => (r.term
    ? `<tr><td class="k" title="${esc(Dict.def(r.term))}">${esc(Dict.title(r.term))}</td><td>${r.html}</td></tr>` : `<tr><td colspan="2">${r.html}</td></tr>`)).join('')}</table></div>`
  return { init, refresh, records, use, mark, table, esc, md, SITE, href }
})()

/* Wait: the activity monitor. service.js reports its pending requests here; the page's body gets the "busy" class while
   any are pending (panes.css dims the controls and shows the hourglass), released 150 ms after the last answer so that a
   chain of requests reads as one wait. A pane tells its host (or the window that opened it) too, so the host waits with
   its panes; the host counts every pane that is busy. */
window.Wait = (() => {
  const busy = new Set(); let timer = null, late = null
  // a short request (a point read, a selection) must not flicker the controls: the page dims only when the wait lasts
  // longer than 400 ms (Milko, 2026-11-14)
  const sync = () => {
    clearTimeout(timer)
    if (busy.size) { if (!late && !document.body.classList.contains('busy')) late = setTimeout(() => { late = null; if (busy.size) document.body.classList.add('busy') }, 400) }
    else { clearTimeout(late); late = null; timer = setTimeout(() => document.body.classList.remove('busy'), 150) }
  }
  function set(who, on) {
    if (on) busy.add(who); else busy.delete(who); sync()
    if (who !== 'self') return
    for (const w of [window.parent !== window && window.parent, window.opener]) if (w) w.postMessage({ type: 'busy', busy: on }, '*')
  }
  window.addEventListener('message', (e) => { if (e.data?.type === 'busy') set(e.source, e.data.busy) })
  return { set }
})()

// What the browser remembers (Milko, 2026-12-10): everything the user set or chose, so that the application reopens as it was
// left. Two guarantees: the privacy level is never stored, and a restricted unit (chosen or selected) is written to the
// session memory only, which survives a reload and ends with the browser window. Memory not used for DAYS days is dropped.
// "Reset all" erases both memories and reloads the page on its defaults.
window.Store = (() => {
  const DAYS = 30, U = 'gcu_id_number', SEL = 'ui_layout_units_selection', KEEP = ['lang', 'dict', 'api', 'debug', 'ramp', 'embedded', 'theme']
  // A VIEW (2026-12-10, for the manual's tutorial): `?view=<JSON of a partial state>` opens the application on the defaults
  // plus that state. The browser's memory is then neither read nor written, so the view is the same for every reader and
  // the reader's own last session is left as it was.
  const VIEW = (() => { try { const v = new URLSearchParams(location.search).get('view'); const o = v ? JSON.parse(v) : null; return o && typeof o === 'object' && !Array.isArray(o) ? o : null } catch { return null } })()
  const api = { off: !!VIEW, view: VIEW }
  /** the view's values for the keys a page knows, laid over its state */
  api.applyView = (state, keys) => { if (VIEW) for (const k of keys) if (k in VIEW) state[k] = VIEW[k]; return state }
  const read = (store, key) => { if (VIEW) return {}; try { return JSON.parse(store.getItem(key)) || {} } catch { return {} } }
  const fresh = (key) => { const o = read(localStorage, key); if (o._at && Date.now() - o._at > DAYS * 864e5) { try { localStorage.removeItem(key) } catch {} return {} } delete o._at; return o }
  api.load = (page, keys) => { const o = fresh(`panes:${page}`); return keys ? Object.fromEntries(Object.entries(o).filter(([k]) => keys.includes(k))) : o }
  api.save = (page, state, keys, extra = {}) => { if (api.off) return; try { localStorage.setItem(`panes:${page}`, JSON.stringify({ ...Object.fromEntries(keys.filter((k) => state[k] !== undefined).map((k) => [k, state[k]])), ...extra, _at: Date.now() })) } catch {} }
  /** the work: `work` is any object; its chosen unit and selected units are split by `restricted(id)` between the two memories */
  api.saveWork = (page, work, restricted = () => false) => {
    if (api.off) return
    const sel = work[SEL] ?? [], hid = work[U] && restricted(work[U])
    try {
      localStorage.setItem(`panes:${page}:work`, JSON.stringify({ ...work, [U]: hid ? null : work[U] ?? null, [SEL]: sel.filter((id) => !restricted(id)), _at: Date.now() }))
      sessionStorage.setItem(`panes:${page}:work`, JSON.stringify({ [U]: hid ? work[U] : null, [SEL]: sel.filter((id) => restricted(id)) }))
    } catch {}
  }
  api.loadWork = (page) => { const o = fresh(`panes:${page}:work`), s = read(sessionStorage, `panes:${page}:work`); return { ...o, [U]: s[U] ?? o[U] ?? null, [SEL]: [...(o[SEL] ?? []), ...(s[SEL] ?? [])] } }
  api.clear = () => { api.off = true; for (const store of [localStorage, sessionStorage]) try { for (const k of Object.keys(store)) if (k.startsWith('panes:')) store.removeItem(k) } catch {} }
  /** Reset all: both memories erased, the page reloaded with only the parameters that say where to read, never what to show */
  api.reset = () => { api.clear(); const q = new URLSearchParams(location.search); for (const k of [...q.keys()]) if (!KEEP.includes(k)) q.delete(k); const s = q.toString().replace(/=(&|$)/g, '$1'); location.href = location.pathname + (s ? `?${s}` : '') }
  /** the notice that the last session was restored, with the reset beside it; it leaves after a while */
  api.notice = (onReset, RESTORED = 'ui_layout_label_restored', RESET = 'ui_layout_label_reset-all') => {
    if (document.getElementById('restored')) return
    const el = document.createElement('div'); el.id = 'restored'; el.className = 'restored'; el.title = Dict.def(RESTORED)
    el.innerHTML = `<span></span> <button type="button"></button><span class="x">×</span>`
    el.children[0].textContent = Dict.title(RESTORED); el.children[1].textContent = Dict.title(RESET); el.children[1].title = Dict.def(RESET)
    el.children[1].addEventListener('click', onReset); el.children[2].addEventListener('click', () => el.remove())
    document.body.append(el); setTimeout(() => el.remove(), 12000)
  }
  return api
})()

// ---- the reference point flag (2026-11-25; first built 2026-11-24 as a comparison with the area's mean). A unit is flagged
// when any criterion in use is met: its reference point lies farther from its polygon than the distance threshold, or the
// climate at the point lies outside the minimum–maximum range found over the unit's area by more than the temperature or the
// precipitation threshold, on the selected climate source's reference period. The service gives the two excesses per dataset
// under `climate_excess`: { "<dataset key>": [°C, %] } (0 within the range). State: gcu_loc_climate_flag is the SET of the
// criteria in use (its elements are the three threshold terms); a criterion left out is off and keeps its number.
window.Flag = (() => {
  const SET = 'gcu_loc_climate_flag', D = SET + '_distance', T = SET + '_temperature', P = SET + '_precipitation', KEYS = [D, T, P]
  const DS = 'std_dataset_ids', DIST = 'gcu_loc_climate_distance', EX = 'climate_excess', OFF = 'ui_layout_label_off'
  const LINES = 'ui_layout_scatterplot_units_lines'   // the switch of the flagged units' lines in the scatterplot (a setting of its Units layer since 2026-12-09; the map always draws its line): on unless false
  const CHOICES = { [D]: [1, 2, 5, 10, 20, 50], [T]: [0.25, 0.5, 1, 2, 3, 5], [P]: [2, 5, 10, 20, 30, 50] }
  const TERMS = [SET, ...KEYS, OFF, DIST, LINES]
  const lines = (state) => state[LINES] !== false
  const unit = (k) => Dict.unit(k) || { [D]: 'km', [T]: '°C', [P]: '%' }[k]
  const used = (state, k) => (Array.isArray(state[SET]) ? state[SET] : KEYS).includes(k)
  const getter = (u) => (typeof u === 'function' ? u : (k) => u[k])
  /** the criteria a unit meets, as texts ("12.0 km", "1.3 °C", "8 %"); `u` is a unit object or a property getter */
  function why(u, state) {
    const g = getter(u), ex = (g(EX) ?? {})[[].concat(state[DS] ?? [])[0]] ?? null, km = g(DIST), r = []
    if (used(state, D) && km != null && km > Number(state[D])) r.push(`${km.toFixed(1)} ${unit(D)}`)
    if (ex && used(state, T) && ex[0] > Number(state[T])) r.push(`${ex[0].toFixed(1)} ${unit(T)}`)
    if (ex && used(state, P) && ex[1] != null && ex[1] > Number(state[P])) r.push(`${Math.round(ex[1])} ${unit(P)}`)
    return r
  }
  const on = (u, state) => why(u, state).length > 0
  const text = (u, state) => why(u, state).join(' · ')
  const rule = (state) => KEYS.filter((k) => used(state, k)).map((k) => `${Dict.title(k)} > ${state[k]} ${unit(k)}`).join(' · ') || Dict.title(OFF)
  /** set every [data-flag] selector from the state */
  function sync(state) { for (const el of document.querySelectorAll('select[data-flag]')) { const k = el.dataset.flag; el.value = used(state, k) && state[k] != null ? String(state[k]) : 'off' } }
  /** fill the [data-flag] selectors (the offered values and Off) and bind them: a value sets the threshold and puts the
   *  criterion in the set, Off takes it out and keeps the number. `getState` returns the page's state object. */
  function bind(getState, onChange) {
    for (const el of document.querySelectorAll('select[data-flag]')) {
      const k = el.dataset.flag; el.innerHTML = ''
      for (const v of CHOICES[k]) el.add(new Option(`${v} ${unit(k)}`, String(v)))
      const off = new Option(Dict.title(OFF), 'off'); off.title = Dict.def(OFF); el.add(off)
      el.title = Dict.def(k)
      el.addEventListener('change', () => {
        const state = getState(), set = new Set(Array.isArray(state[SET]) ? state[SET] : KEYS)
        if (el.value === 'off') set.delete(k); else { state[k] = Number(el.value); set.add(k) }
        state[SET] = KEYS.filter((x) => set.has(x)); onChange(k)
      })
    }
    sync(getState())
  }
  return { SET, D, T, P, KEYS, DS, DIST, EX, LINES, TERMS, lines, used, why, on, text, rule, sync, bind }
})()

/* Debug: the terms behind the interface, for whoever edits their texts (Milko, 2026-11-26). Started with `?debug` in the
   address, never remembered. Every element labelled by a term gets a small mark (◆): a click lists the terms behind it
   — the label's, the control's key and each of its options — each with its global identifier (a click copies it) and
   a link that opens the term in the Metadata Store interface. What a mark cannot reach (hover windows, status texts,
   texts drawn on the plot) is found through the "terms" button: every term this page has read, filtered by the words
   seen on screen. In the joint page each pane has its own button, for its own terms. */
window.Debug = (() => {
  const ON = new URLSearchParams(location.search).has('debug')
  if (!ON) return { ON }
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const known = (g) => !!(g && Dict.terms.get(g))
  let panel = null, list = null, filter = null, head = null, shown = null   // shown: null = every term of the page, else [{ group, gids }]
  function copy(text, el) {
    const done = () => { el.classList.add('copied'); setTimeout(() => el.classList.remove('copied'), 900) }
    const old = () => { const t = Object.assign(document.body.appendChild(document.createElement('textarea')), { value: text }); t.select(); try { document.execCommand('copy') } catch {} t.remove(); done() }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, old); else old()
  }
  const row = (g) => `<div class="row"><a target="dictionary" href="${Info.href(g)}" title="${esc(Dict.def(g))}">${esc(Dict.title(g))} ↗</a><code data-gid="${esc(g)}" title="copy">${esc(g)}</code></div>`
  function draw() {
    const words = filter.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
    const match = (g) => { if (!words.length) return true; const t = `${Dict.title(g)} ${g} ${Dict.def(g)} ${Dict.plain(Dict.desc(g))}`.toLowerCase(); return words.every((w) => t.includes(w)) }
    const groups = shown || [{ group: '', gids: [...Dict.terms.keys()].filter(known).sort((a, b) => Dict.title(a).localeCompare(Dict.title(b))) }]
    let n = 0
    list.innerHTML = groups.map(({ group, gids }) => { const rows = gids.filter(match); n += rows.length; return rows.length ? (group ? `<div class="grp">${esc(group)}</div>` : '') + rows.map(row).join('') : '' }).join('') || '<div class="grp">—</div>'
    head.textContent = shown ? `${n} · this element` : `${n} · every term of this page`
  }
  function open(groups) {
    if (!panel) {
      panel = Object.assign(document.body.appendChild(document.createElement('div')), { className: 'dbgpanel' })
      panel.innerHTML = '<div class="bar"><b>◆</b> <span class="n"></span> <button data-act="all">all</button> <button data-act="close">×</button></div><input type="search" placeholder="filter: words of a title, text or identifier"><div class="rows"></div>'
      head = panel.querySelector('.n'); filter = panel.querySelector('input'); list = panel.querySelector('.rows')
      filter.addEventListener('input', draw)
      panel.addEventListener('click', (e) => {
        e.stopPropagation()
        const c = e.target.closest('code[data-gid]'); if (c) return copy(c.dataset.gid, c)
        const a = e.target.closest('button[data-act]'); if (!a) return
        if (a.dataset.act === 'close') panel.classList.remove('open'); else { shown = null; draw(); filter.focus() }
      })
    }
    shown = groups || null; if (groups) filter.value = ''
    panel.classList.add('open'); draw(); if (!groups) filter.focus()
  }
  /** the terms behind a labelled element: its own, then the control it labels (key and options) */
  function behind(e) {
    const own = [e.dataset.term, ...(e.dataset.info || '').split(' ')].filter(Boolean), groups = [{ group: 'label', gids: [...new Set(own)].filter(known) }]
    const box = e.classList.contains('cap') ? e.parentElement : (e.closest('label') || e.closest('[data-toggle]'))
    const ctls = box ? [...box.querySelectorAll(e.classList.contains('cap') ? ':scope > select, :scope > input' : 'select, input')] : []
    for (const c of ctls) {
      const key = c.dataset.key || c.dataset.flag
      if (known(key) && !own.includes(key)) groups.push({ group: 'control', gids: [key] })
      if (c.tagName === 'SELECT') { const os = [...new Set([...c.options].map((o) => o.value))].filter(known); if (os.length && os.length <= 40) groups.push({ group: `options${known(key) ? ' of ' + Dict.title(key) : ''}`, gids: os }) }
    }
    return groups.filter((g) => g.gids.length)
  }
  function marks() {
    for (const e of document.querySelectorAll('[data-term], [data-info]')) {
      if (e.closest('.dbgpanel, .pop')) continue
      if (e._dbg && e._dbg.isConnected) { const h = !e.getClientRects().length; if (e._dbg.hidden !== h) e._dbg.hidden = h; continue }   // no mark for an element that is not shown
      if (e.dataset.term && e.parentElement && e.parentElement.closest('[data-info]')) continue   // a label inside a switch: the switch carries the mark
      const m = e._dbg = Object.assign(document.createElement('span'), { className: 'dbg', textContent: '◆', title: 'terms of this element' })
      m.addEventListener('click', (ev) => { ev.stopPropagation(); ev.preventDefault(); open(behind(e)) })
      m.hidden = !e.getClientRects().length; e.after(m)   // beside the element, never inside: a label's text is rewritten by the dictionary helper
    }
  }
  function start() {
    const b = Object.assign(document.body.appendChild(document.createElement('button')), { className: 'dbgopen' + (document.querySelector('iframe') ? ' host' : ''), textContent: '◆ terms', title: 'every term this page has read' })
    b.addEventListener('click', (e) => { e.stopPropagation(); if (panel && panel.classList.contains('open') && !shown) panel.classList.remove('open'); else open() })
    let wait = null
    new MutationObserver((ms) => { if (ms.every((m) => m.target.nodeType === 1 && m.target.closest('.dbg, .dbgpanel, .pop'))) return; clearTimeout(wait); wait = setTimeout(marks, 300) }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'hidden', 'open'] })
    marks()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start()
  return { ON, open }
})()

// THE UNIT'S HOVER WINDOW (Milko, 2026-12-10): one layout for both panes, in sections — the unit number with its country,
// the species, the reference point, the unit's area — so that every value is read under what it belongs to.
// `o` = { id, restricted, country, species: [names], flag: text | '', cols: [caption, caption] | null,
//         point: [[name, value, value2?]], area: [[name, value, value2?]] }; a row without a value is left out.
// The species are the names as written (`gcu_pop_species-names`: the species present in the unit), in plain text and separated by
// semicolons; italics are taken up again when author names are included (Milko, 2026-12-10).
window.UnitTip = (() => {
  const SPECIES = 'gcu_pop_species-names', POINT = 'ui_layout_label_reference-point', AREA = 'ui_layout_label_area'
  const TERMS = [SPECIES, POINT, AREA, 'ui_layout_label_restricted', 'ui_layout_label_flagged']
  const e = (t) => Info.esc(t), cap = (g, fallback) => (Dict.terms.get(g) ? Dict.title(g) : fallback)
  const rows = (list, two) => list.filter((r) => r && r[1] != null && r[1] !== '').map((r) => `<tr><td class="k">${e(r[0])}</td><td>${e(r[1])}</td>${two ? `<td>${r[2] != null ? e(r[2]) : ''}</td>` : ''}</tr>`).join('')
  const section = (title, list, two, cols, extra = '') => { const body = rows(list, two); return body || extra ? `<div class="sec"><div class="cap">${e(title)}</div>${extra}${body ? `<table>${two ? `<tr class="cols"><td></td><td>${e(cols[0])}</td><td>${e(cols[1])}</td></tr>` : ''}${body}</table>` : ''}</div>` : '' }
  function html(o) {
    const two = !!o.cols
    return `<div class="head"><b>${e(o.id)}</b>${o.restricted ? ` <span class="r">${e(Dict.title('ui_layout_label_restricted'))}</span>` : ''}${o.country ? `<span class="c">${e(o.country)}</span>` : ''}</div>`
      + (o.species?.length ? `<div class="sec"><div class="cap">${e(Dict.title(SPECIES))}</div><div class="sp">${o.species.map(e).join('; ')}</div></div>` : '')
      + section(cap(POINT, 'Reference point'), o.point ?? [], two, o.cols, o.flag ? `<div class="flag">⚠ ${e(Dict.title('ui_layout_label_flagged'))}: ${e(o.flag)}</div>` : '')
      + section(cap(AREA, 'Unit area'), o.area ?? [], two, o.cols)
  }
  /** fills the window and places it beside the pointer, inside its container */
  function show(tip, o, x, y, W, H) {
    tip.classList.add('unit'); tip.innerHTML = html(o); tip.style.display = 'block'
    const w = tip.offsetWidth, h = tip.offsetHeight
    tip.style.left = Math.max(4, x + 14 + w > W ? x - 14 - w : x + 14) + 'px'; tip.style.top = Math.max(4, y + 14 + h > H ? y - 14 - h : y + 14) + 'px'
  }
  return { TERMS, html, show }
})()

// REORDERING BY DRAGGING (2026-12-14): a handle moves its item among its siblings, up and down (`axis: 'y'`) or left and right ('x').
// `o` = { axis, rects(): the siblings' rectangles in their present order, index(): this item's place among them, move(i, j): put it at
// place j (the page redraws its rows at once), done(): the order changed and the handle was released }. The item takes a
// sibling's place when the pointer enters that sibling. A press that does not move stays a click; one that moved is not a click.
window.Reorder = {
  bind(handle, o) {
    const pos = (e) => (o.axis === 'x' ? e.clientX : e.clientY)
    handle.addEventListener('pointerdown', (e) => {
      if (e.button || e.target.closest('.mv, input, select, button')) return
      const p0 = pos(e); let moved = false, changed = false, last = p0
      const start = (r) => (o.axis === 'x' ? r.left : r.top), end = (r) => (o.axis === 'x' ? r.right : r.bottom), enter = (r) => Math.min(14, (end(r) - start(r)) / 2)
      const move = (ev) => {
        if (!moved && Math.abs(pos(ev) - p0) < 4) return
        if (!moved) { moved = true; document.body.classList.add('dragging-layer'); handle.classList.add('held'); Pop.hide() }
        // the item takes a neighbour's place as soon as the pointer has entered that neighbour (a few pixels, at most its middle),
        // whatever the neighbour's width: with the middle as the rule, a wide block asked for a much longer drag from its left than
        // from its right (Milko, 2026-12-14). Only in the direction the pointer is moving, so that two blocks never swap back and forth.
        const p = pos(ev), dir = Math.sign(p - last); if (dir) last = p
        const rects = o.rects(), i = o.index(); let j = i
        if (dir < 0) while (j > 0 && p < end(rects[j - 1]) - enter(rects[j - 1])) j--
        if (dir > 0) while (j < rects.length - 1 && p > start(rects[j + 1]) + enter(rects[j + 1])) j++
        if (j !== i) { o.move(i, j); changed = true }
        ev.preventDefault()
      }
      const up = () => {
        for (const t of ['pointermove', 'pointerup', 'pointercancel']) window.removeEventListener(t, t === 'pointermove' ? move : up)
        document.body.classList.remove('dragging-layer'); handle.classList.remove('held')
        if (moved) { const stop = (c) => { c.preventDefault(); c.stopPropagation() }; window.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0) }
        if (changed) o.done()
      }
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    })
  },
}


// ---- Download (Milko, 2026-12-15): a pane as a figure for a publication. The scatterplot is drawn a second time into an SVG
// document by a stand-in for the canvas context: axes, texts, envelope, units, arrows and hexagons stay vector; a cloud of more
// than a few thousand dots becomes one picture inside the SVG, at four times the screen, in its place among the layers. A PNG is
// that same SVG rendered at 1×, 2× or 4×. The map is a PNG only (its layers are rasters): the page renders it at the size asked
// and hands the picture here for the legend, the caption and the credits. The legend is read from the page's own legend.
window.Export = (() => {
  const FONT = 'system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif', NS = 'http://www.w3.org/2000/svg', DENSE = 4000, RASTER = 4
  const mctx = document.createElement('canvas').getContext('2d'), n = (v) => Math.round(v * 100) / 100
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const textW = (t, px = 12, w = '') => { mctx.font = `${w} ${px}px ${FONT}`; return mctx.measureText(t).width }
  const colours = new Map()
  /** any CSS colour as [rgb, alpha]: an editor that does not read rgba() still gets the colour and its opacity */
  const colour = (c) => { c = String(c).trim(); let v = colours.get(c); if (v) return v
    mctx.fillStyle = '#000'; mctx.fillStyle = c; const f = mctx.fillStyle, m = f.match(/rgba?\(([^)]+)\)/)
    if (m) { const [r, g, b, a = 1] = m[1].split(',').map(Number); v = [`rgb(${r},${g},${b})`, a] } else v = [f, 1]
    colours.set(c, v); return v }
  /** the stand-in for a canvas context: the part of the interface the scatterplot's drawing uses */
  function context(W, H) {
    const out = [], stack = []; let d = '', pend = null, clips = 0, tx = 0, ty = 0, dash = [], ids = 0
    const c = { globalAlpha: 1, fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, lineJoin: 'miter', lineCap: 'butt', font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic' }
    const PROPS = Object.keys(c)
    const flush = () => { if (!pend) return; const p = pend; pend = null
      if (p.length <= DENSE) { for (const [x, y, w, h, f, a] of p) { const [rgb, ca] = colour(f); out.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${rgb}"${a * ca < 1 ? ` fill-opacity="${n(a * ca)}"` : ''}/>`) } return }
      const cv = document.createElement('canvas'); cv.width = W * RASTER; cv.height = H * RASTER; const k = cv.getContext('2d'); k.scale(RASTER, RASTER)
      let lf = null, la = null; for (const [x, y, w, h, f, a] of p) { if (f !== lf) k.fillStyle = lf = f; if (a !== la) k.globalAlpha = la = a; k.fillRect(x, y, w, h) }
      out.push(`<image x="0" y="0" width="${W}" height="${H}" href="${cv.toDataURL('image/png')}"/>`) }
    const paint = (kind) => { const [rgb, ca] = colour(kind === 'fill' ? c.fillStyle : c.strokeStyle), a = c.globalAlpha * ca, op = a < 1 ? ` ${kind}-opacity="${n(a)}"` : ''
      return kind === 'fill' ? `fill="${rgb}"${op}` : `fill="none" stroke="${rgb}"${op} stroke-width="${n(c.lineWidth)}"${dash.length ? ` stroke-dasharray="${dash.join(' ')}"` : ''}${c.lineJoin !== 'miter' ? ` stroke-linejoin="${c.lineJoin}"` : ''}${c.lineCap !== 'butt' ? ` stroke-linecap="${c.lineCap}"` : ''}` }
    const shape = (kind, p) => { flush(); const own = p?.svg; if (!own && !d) return; out.push(`<path d="${own ?? d}" ${paint(kind)}${own && (tx || ty) ? ` transform="translate(${n(tx)},${n(ty)})"` : ''}/>`) }
    Object.assign(c, {
      save() { stack.push({ v: PROPS.map((k) => c[k]), tx, ty, dash, clips }); clips = 0 },
      restore() { flush(); while (clips-- > 0) out.push('</g>'); const s = stack.pop(); if (!s) { clips = 0; return } PROPS.forEach((k, i) => { c[k] = s.v[i] }); ({ tx, ty, dash, clips } = s) },
      beginPath() { d = '' }, closePath() { d += 'Z' },
      moveTo(x, y) { d += `M${n(x + tx)},${n(y + ty)}` }, lineTo(x, y) { d += `L${n(x + tx)},${n(y + ty)}` },
      rect(x, y, w, h) { d += `M${n(x + tx)},${n(y + ty)}h${n(w)}v${n(h)}h${n(-w)}Z` },
      arc(x, y, r) { x += tx; y += ty; d += `M${n(x + r)},${n(y)}A${n(r)},${n(r)} 0 1 0 ${n(x - r)},${n(y)}A${n(r)},${n(r)} 0 1 0 ${n(x + r)},${n(y)}Z` },   // whole circles only: the plot draws no other arc
      clip() { flush(); const id = `clip${++ids}`; out.push(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`); clips++ },
      fill(p) { shape('fill', p) }, stroke(p) { shape('stroke', p) },
      fillRect(x, y, w, h) { if (w <= 4 && h <= 4) { (pend ??= []).push([x + tx, y + ty, w, h, c.fillStyle, c.globalAlpha]); return } flush(); out.push(`<rect x="${n(x + tx)}" y="${n(y + ty)}" width="${n(w)}" height="${n(h)}" ${paint('fill')}/>`) },
      strokeRect(x, y, w, h) { flush(); out.push(`<rect x="${n(x + tx)}" y="${n(y + ty)}" width="${n(w)}" height="${n(h)}" ${paint('stroke')}/>`) },
      fillText(t, x, y) { flush(); const px = parseFloat(c.font) || 10, [rgb] = colour(c.fillStyle); out.push(`<text x="${n(x + tx)}" y="${n(y + ty)}" font-size="${px}" text-anchor="${{ center: 'middle', right: 'end', end: 'end' }[c.textAlign] ?? 'start'}" fill="${rgb}">${esc(t)}</text>`) },
      measureText(t) { mctx.font = c.font; return mctx.measureText(t) },
      translate(x, y) { tx += x; ty += y }, setLineDash(a) { dash = a }, clearRect() {}, setTransform() {},
      svg() { flush(); while (stack.length) c.restore(); while (clips-- > 0) out.push('</g>'); return out.join('') },
    })
    return c
  }
  /** the entries of a page's legend that are shown: the swatch as the page draws it, and its words */
  function legend(el) {
    const items = []
    for (const chip of el.querySelectorAll('span')) {
      const sw = [...chip.children].find((k) => k.matches('.sw, i')); if (!sw || chip.matches('.off, .na') || !chip.offsetWidth) continue
      const s = getComputedStyle(sw), bw = parseFloat(s.borderTopWidth) || 0
      items.push({ text: chip.textContent.trim(), w: sw.offsetWidth, h: sw.offsetHeight, bg: s.backgroundColor, bw, bc: s.borderTopColor, dashed: s.borderTopStyle === 'dashed', round: parseFloat(s.borderTopLeftRadius) >= sw.offsetWidth / 2 - 1 })
    }
    return items
  }
  /** the figure: the body (W × H, SVG markup), under it the legend, the caption and the credits */
  function figure(W, H, body, items, lines) {
    let x = 10, y = H + 16, g = ''
    for (const it of items) {
      const w = it.w + 5 + textW(it.text) + 14; if (x + w > W - 6 && x > 10) { x = 10; y += 18 }
      const [bg, ba] = colour(it.bg), [bc, ca] = colour(it.bc), cy = y - 4, st = it.bw ? ` stroke="${bc}" stroke-opacity="${ca}" stroke-width="${it.bw}"${it.dashed ? ' stroke-dasharray="3 2"' : ''}` : ''
      g += it.h <= 2 ? `<line x1="${x}" y1="${cy}" x2="${x + it.w}" y2="${cy}"${st}/>`
        : it.round ? `<circle cx="${x + it.w / 2}" cy="${cy}" r="${(it.w - it.bw) / 2}" fill="${bg}" fill-opacity="${ba}"${st}/>`
        : `<rect x="${x + it.bw / 2}" y="${cy - it.h / 2 + it.bw / 2}" width="${it.w - it.bw}" height="${it.h - it.bw}" rx="1.5" fill="${bg}" fill-opacity="${ba}"${st}/>`
      g += `<text x="${x + it.w + 5}" y="${y}" font-size="12" fill="#333">${esc(it.text)}</text>`; x += w
    }
    if (items.length) y += 20
    lines.filter(Boolean).forEach((l, i) => { g += `<text x="10" y="${y}" font-size="${i ? 10.5 : 12}" fill="${i ? '#666' : '#111'}"${i ? '' : ' font-weight="600"'}>${esc(l)}</text>`; y += i ? 14 : 17 })
    const h = Math.ceil(y - 4)
    return { w: W, h, svg: `<svg xmlns="${NS}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" font-family="${FONT}"><rect width="${W}" height="${h}" fill="#fff"/>${body}${g}</svg>` }
  }
  /** the figure as a PNG, `scale` times its size */
  const png = (fig, scale) => new Promise((ok, no) => {
    const url = URL.createObjectURL(new Blob([fig.svg], { type: 'image/svg+xml' })), img = new Image()
    img.onload = () => { const cv = document.createElement('canvas'); cv.width = Math.round(fig.w * scale); cv.height = Math.round(fig.h * scale); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url); cv.toBlob((b) => b ? ok(b) : no(new Error('the picture could not be made')), 'image/png') }
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error('the figure could not be drawn')) }; img.src = url
  })
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000) }
  const slug = (...parts) => parts.filter(Boolean).map((p) => String(p).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-|-$/g, '')).filter(Boolean).join('_')
  // the control (Milko, 2026-12-16): a round mark over the pane's top right corner, as the other marks are drawn, faint until the
  // pointer is on it; pressed, it lists the formats; choosing one makes the file. It lies over the pane and is no part of the
  // figure, which is built from the layers. The terms are proposed (ui_layout_label_download, ui_layout_download-format and its
  // elements): until they exist the words below stand in.
  const CAP = 'ui_layout_label_download', ROOT = 'ui_layout_download-format', WORDS = { svg: 'SVG', png: 'PNG', 'png-2x': 'PNG 2×', 'png-4x': 'PNG 4×' }
  async function bind(host, formats, make) {
    const gids = formats.map((f) => `${ROOT}_${f}`); await Dict.load([CAP, ...gids])
    const box = document.createElement('span'); box.className = 'dl'; const known = !!Dict.terms.get(CAP), word = known ? Dict.title(CAP) : 'Download'
    box.innerHTML = `<span class="dlmark" tabindex="0" role="button" aria-label="${esc(word)}"${known ? ` data-info="${CAP}"` : ` title="${esc(word)}"`}>⤓</span><span class="dlmenu"><b>${esc(word)}</b>${formats.map((f, i) => `<button type="button" data-f="${f}"${Dict.terms.get(gids[i]) ? ` title="${esc(Dict.def(gids[i]))}"` : ''}>${esc(Dict.terms.get(gids[i]) ? Dict.title(gids[i]) : WORDS[f])}</button>`).join('')}</span>`
    host.appendChild(box); const mark = box.firstChild, open = (on) => box.classList.toggle('open', on)
    for (const ev of ['pointerdown', 'mousedown', 'click', 'dblclick', 'wheel', 'mousemove', 'pointermove']) box.addEventListener(ev, (e) => e.stopPropagation())   // the pane under it neither draws, zooms nor hovers
    mark.addEventListener('click', () => open(!box.classList.contains('open')))
    mark.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(!box.classList.contains('open')) } if (e.key === 'Escape') open(false) })
    document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target)) open(false) }); window.addEventListener('blur', () => open(false))
    for (const b of box.querySelectorAll('button')) b.addEventListener('click', async () => { const f = b.dataset.f; open(false); box.classList.add('busy'); document.body.classList.add('exporting')
      try { await make(f, f === 'svg' ? 0 : f === 'png' ? 1 : Number(f.match(/(\d)x/)[1])) } catch (e) { console.warn('download:', e); alert(e.message) }
      box.classList.remove('busy'); document.body.classList.remove('exporting') })
    if (known && window.Info) Info.init(box)
  }
  return { context, legend, figure, png, save, slug, bind, esc, FONT }
})()
