# `metadata-store`'s `CLAUDE.md`: down to 60,000 characters (Milko's request, 2026-12-18)

Written by the `climatic-niche-scatterplots` session at Milko's request; that session only read your repository to measure the file. **The request is Milko's:** bring `CLAUDE.md` from about 100,000 characters to **60,000 or less**, and keep it there. Nothing may be lost: whatever leaves the file goes to another file of the repository, and `CLAUDE.md` links to it.

## Why

The file is sent whole at the start of every session and after every compact. The cut of 2026-12-15 (991,839 → about 100,000) ended the stopped sessions; this second cut is for the cost of every turn. For comparison, `climatic-niche-scatterplots` holds its own file under 45,000.

## Where the characters are (measured on your commit `d52892b`, 100,054 characters)

| Part | Characters | Remark |
|---|---|---|
| *Data Dictionary Rules* (the digest): `_data` 35,600; *Graphs* 9,200; *Term Structure* 8,500; `_info` 3,500; `_code` 2,400; head 1,200 | about 60,400 | The full text is already in `docs/reference/dictionary-rules.md`, which the file names as the source. The digest alone is the whole new budget. |
| The five *Recent session* entries of 2026-12-18 | about 13,900 | Each is already an entry of `notes/session-progress.md`, or should be. |
| *Completed* and *Pending* | about 13,800 | |
| Everything else (overview, architecture, development notes, domain, roadmap) | about 12,000 | |

## What Milko asks

1. **A budget, written in the file.** Replace the present rule ("`wc -c CLAUDE.md` should stay under 110,000") by 60,000. A suggested split, yours to adjust: rules digest 25,000; *Completed* and *Pending* 12,000; recent sessions 4,000; the rest 12,000; the remainder as room to grow.
2. **The rules digest becomes an index of the rules, not a shorter copy.** Keep in `CLAUDE.md` only what a session needs in order not to make a mistake before it opens the full text: the invariants, the names of the shapes, and the traps. Every worked example, table of fields and long case (the scope dictionaries, the thresholds, the edge examples) is read in `docs/reference/dictionary-rules.md`, linked by heading. If that file is too long to open at once (it is 91,000 characters), split it by section (`term-structure`, `code`, `info`, `data`, `graphs`) so that a session opens only the part its task needs, and link each part from the digest.
3. **Recent sessions: one line each.** A session's account is written in `notes/session-progress.md` as your rule already says; `CLAUDE.md` keeps, for the last few sessions only, one line with the date, the subject and the link. The present five entries of 2026-12-18 move there if they are not there already.
4. **Completed and Pending: the state, not the story.** *Completed* keeps one line per capability that exists, with a link to where it is described; how it was reached is in the session record. *Pending* keeps what is open, one line each; a pending item that needs a paragraph gets a note in `notes/` and a link.
5. **Nothing is deleted.** Text leaves `CLAUDE.md` only by moving to a file that `CLAUDE.md` links to. Check before removing a passage that its content is in the target file, word for word or better.
6. **The rule that keeps it small.** State in the file's working rules: the budget; that a session ends by writing its account in the session record and at most one line here; that a new rule of the dictionary is written in the reference file first and enters the digest only as a line; and that `wc -c CLAUDE.md` is checked before every commit that touches it.

## What to check when done

- `wc -c CLAUDE.md` is 60,000 or less.
- Every link in `CLAUDE.md` to a file or heading of the repository resolves.
- A search for a few distinctive sentences of the removed passages finds each of them in its new file.
- The other repositories' pointers into your files still hold. `climatic-niche-scatterplots` refers to your repository only by commit identifiers and by its own notes, so nothing here depends on a heading of your `CLAUDE.md`.

## What Milko asks back

A short reply note in `climatic-niche-scatterplots/notes/` is not needed. Tell Milko the new size and the files created.
