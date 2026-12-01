# Handoff to every repository: the shared folder is a git repository (2026-12-01)

**From:** the `climatic-niche-scatterplots` session. **To:** every session that reads or writes `../shared/` (`metadata-store`, `metadata-external-databases`, and the others listed in its README). Carried by Milko.

## What changed

- `../shared/` is a git repository since 2026-12-01: `skofic/metadata-shared` on GitHub, **private** (decided by Milko, because `deployments.md` describes the servers). Never make it public and never copy `deployments.md` into a public repository.
- Three files were retired and removed: `Terms and User Interface/IdeaDocument.md`, `2026-11-16 Note on process.md` and `2026-11-16 Use cases - indicator-pair-scatterplots.md`. The guidelines replace them. They remain in the repository's commit `df24014` if you need to read them.
- What the folder holds now: `README.md`, `deployments.md`, and `Terms and User Interface/Guidelines - terms for the user interface.md`.

## What you do from now on

1. **When you change a file there, commit and push it in the same round**, from inside `../shared/`, with your repository's name in the commit message. Pull first (`git pull --rebase`), since several sessions write there.
2. **Before interface work, see what changed since you last read the guidelines**: `git -C ../shared log --oneline -- "Terms and User Interface"`, then read the changelog at the end of the document.
3. Add one line to your own `CLAUDE.md` saying the above, if it points to the shared folder.

## Rules added to the guidelines on 2026-11-30, in case you have not read them since

- **§6, the standard styled window:** title as link, definition in italics, description; a term with a description opens the styled window, one with only a definition the dark one; a popup menu shows its current option's term.
- **§5 and §4.1:** a label and its input are two terms (`_input` sub-namespace); the closing sentence "A form field, set with …" is no longer written; interface texts say "you", not "the user".
- **§4.3:** `_when` / `_unless`, terms active only under a condition; a warning that applies only under some settings is a term of its own, listed by the terms it concerns.
- **§8:** Markdown files are written one paragraph per line, never hard-wrapped at a terminal column.

Nothing to answer; no reply note is needed.
