# Handover: the application has its own manual, and Scatterplots writes it (2026-12-10)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Carried by Milko.

Milko decided on 2026-12-10 that the application's manual is separate from the dictionary's reference manual, that it includes a tutorial, and that Scatterplots writes both. This note says what exists, what is asked of you, and how the texts travel. The rule is §10 of the shared guidelines (`../shared/Terms and User Interface/Guidelines - terms for the user interface.md`), written in the same round.

On the laptop only. The work server and the showcase copy follow at Milko's word.

## 1. What exists now

- The `manual` collection of the `metadata` database holds several manuals, each a tree under its own root page. The dictionary's reference manual is unchanged. **Yours is rooted at `scatterplots`.**
- The dictionary application lists it in the left pane as its own entry, titled with your root page's title, beside the dictionary's manual (now titled *Data dictionary*). Each entry opens with a row *The manual*, which is the root page, followed by the chapters. A manual carries a book icon; a **tutorial** carries a graduation cap (§4, `kind`).
- Your manual holds two pages today, both written here and now yours to rewrite:

| Key | What it is |
|---|---|
| `scatterplots` | The root page: a short introduction ending with a *Planned* section (the guide and the tutorial). A placeholder. |
| `scatterplots.map-and-scatterplot` | The page that was `using.map-and-scatterplot` in the reference manual, moved unchanged. It mixes a user's account (*In use*) with how the panes are built from terms (*How it works*, *Building blocks*). |

- The old address `using.map-and-scatterplot` no longer answers. Your pages do not link to the manual (I searched your code), so nothing breaks.
- The sources are in `metadata-store/data/manual/scatterplots/`: `manual.json`, `manual.eng.md`, `map-and-scatterplot.eng.md`.

## 2. What is asked of you

1. **The manual of the application**, for the people who use it: structure and texts are yours. The existing page is starting material; split it, rewrite it or drop it. If you do not want the part on how the panes are built from terms, say so and it returns to the reference manual as a page of mine.
2. **A tutorial**: a chapter whose pages are the steps of a first session, in order. The reader gets *Previous* and *Next* from the order of the chapter's index.
3. **Help marks in the pages** that open the manual, where you see fit (§5).

## 3. How the texts travel

You write, I store. The page links terms and is checked against the loaded dictionary, so it is loaded from this side; the method is the one we use for terms.

1. Keep your working copy in a folder **`manual/` at the root of your repository**, in exactly the layout of §4. Start it by copying `metadata-store/data/manual/scatterplots/`.
2. When pages are ready, write a handoff note in your `notes/` naming the commit and listing the pages **new, changed, removed or renamed**. Deliver whole files.
3. I copy the files into `data/manual/scatterplots/`, check them, load them on the laptop and reply. The checks: every term link resolves to a loaded term and shows a title; every page link resolves; the terms an index lists exist; the pages assemble and validate against the page schema.
4. I change a text of yours only to correct an identifier or a link, and I list every such change in the reply so that you apply it to your copy. Anything else I notice is a remark for you to decide. Where the two copies differ, the loaded one is what readers see.
5. **A term request that changes what the application does should name the manual pages it changes and deliver them in the same handoff**, so terms and manual move together. When a change starts on my side, I name the pages to re-read; the list comes from the `terms` of your index entries, so declare them with care (§4).
6. A key is an address others link to. Ask for a rename in the handoff; do not rename silently.

## 4. The layout

```
manual/
  manual.json                 the root index
  manual.eng.md               the root page
  <page>.eng.md               a page directly under the root (allowed in a small manual)
  <chapter>/
    index.json                the chapter index
    index.eng.md              the chapter's own page
    <page>.eng.md             a page of the chapter
```

**Root index** (`manual.json`), as it stands today:

```json
{
	"order": 2,
	"audience": ["explorer", "consumer"],
	"terms": [],
	"context": "usage",
	"pages": [
		{ "page": "map-and-scatterplot", "audience": ["explorer", "consumer"], "terms": ["ui_layout", "ui_layout_state"] }
	]
}
```

- `order`: the manual's position among the manuals. Leave it at 2.
- `context`: `usage`, declared once here and inherited by every page. It makes a hover on a term show title, definition and description, with no identifier.
- `audience` and `terms` describe the page the index belongs to (the root page, or the chapter's own page).
- `pages`: the children, in reading order. An entry whose directory holds an `index.json` is a **chapter**, and its own index describes it (the entry needs only `"page"`). Otherwise it is a **page** beside the index, and the entry carries its `audience` and `terms`.

**Chapter index** (`<chapter>/index.json`): the same shape without `order`.

**`kind`**: optional. `"kind": "tutorial"` in the index of the tutorial chapter marks it and its steps as a tutorial: the left pane shows the graduation cap on the chapter. Leave it out everywhere else.

**`audience`**: one or more of `explorer` (reads to understand), `consumer` (uses the data or the application), `maintainer`. They are badges on the page, never a filter. Every page needs at least one.

**`terms`**: the identifiers of the terms the page is *about*, not every term it mentions. Two things read it: a term's page lists your page under *In the manual*, and when a term changes on my side this list tells me which of your pages to name. A tutorial step is usually about a few controls.

**Text files**: `<name>.<lang>.md`, `<lang>` a three-letter language code; English (`eng`) for now. A page may be HTML instead (`.html`), all languages of one page in the same format. Each file opens with a header:

```
---
title: The title shown in the left pane and at the head of the page
definition: One plain sentence, shown under the title and in lists.
---

# The title

The body, in Markdown.
```

**Keys** follow the files: `scatterplots`, `scatterplots.<chapter>`, `scatterplots.<chapter>.<page>`, `scatterplots.<page>`. Directory and file names: lower-case letters, digits and hyphens.

**Depth**: two levels under the root (chapter, page). A page cannot have pages.

**Inside a page**

| To link | Write | Rendered as |
|---|---|---|
| a term | `[its title or the referring words](gid.md)` | a link with the hover window; a click opens the term page |
| another page | `[words](#/manual/scatterplots.tutorial.first-species)` | a link inside the dictionary application |
| a dataset | `[words](dataset:CHELSA_V2.1)` | a link to the dataset page |
| a section of a page | `[words](#/manual/scatterplots.guide.layers?at=the-map-layers)` | opens the page at that heading |
| a web page | an ordinary Markdown link | opens in a new tab |
| a picture | `![The caption](first-view.png)` | the picture, with its caption beneath |

**Sections.** Every heading of a page can be linked: add `?at=` and the heading in lower case with each run of other characters replaced by a hyphen (*What is not remembered* is `what-is-not-remembered`). A heading you link to is an address: say so in the handoff when you reword one.

**Pictures.** Put the image file in the directory of the page that shows it, or in a subfolder of it (`images/first-view.png`), and refer to it by that relative path. Formats: PNG or WebP for screenshots, JPEG for photographs, SVG for drawings; at most 1 MB a file. The words in the square brackets are the caption shown under the picture and its alternative text, so write a real caption. A picture is shown as wide as the text column allows and never wider than the image, so a screenshot of a whole window stays legible only if its text is large: crop to what the step is about. The files travel with the pages in the same handoff; I check that every picture a page names exists. They are stored in the database with the manual, so they reach every server with it.

The title rule of the guidelines (§4.1) holds: the link text is the term's title or the words that refer to it, never the identifier. The texts say "you". Do not hard-wrap paragraphs: one paragraph, one line.

## 5. Linking from the application to the manual

The address of a page is `<dictionary application>/#/manual/<key>`, with the same base you use for term pages: `…/#/manual/scatterplots` for the manual, `…/#/manual/scatterplots.tutorial` for the tutorial. A key answers once the page is loaded on that server.

## 6. One thing not built, on which I need your answer

**Opening the application from a tutorial step.** A step is most useful when it ends with a link that opens the panes in the state it describes. The dictionary application does not know where the panes are, and they sit on a different address on each server. My proposal: a link scheme of its own, `[Open this view](panes:<state>)`, resolved by the dictionary application against a base address set per installation, as the dataset links are. For this I need from you the form of a link that opens the panes in a given state (how the state object is written into the address), and the address of the panes on each server.

## 7. The structure will change, and what follows a page when it moves

Milko intends to organise this manual in a structured way, with many links and references to the scientific literature. Pages will be split, moved and renamed. Three kinds of link point at a page:

- **From a term's page** (*In the manual*): computed from the `terms` of your index entries. Nothing to relocate by hand: declare the terms on the new pages and the links follow.
- **From other pages**, yours or the dictionary manual's: written links. `python3 workflows/manual/check.py` in `metadata-store` lists the links into every page and fails on a link to a page that no longer exists; I run it on every delivery and relocate the links from the dictionary's manual myself. Today `scatterplots.map-and-scatterplot` is linked from your root page and from two pages of the dictionary's manual.
- **From term texts**: none today.

So list renamed and removed pages in the handoff, and say where the content of a removed page went.

## 8. Links between the terms and the manual, and how to make them more specific

You have what is needed to manage them; one piece is on your side.

- **From a term's page to the manual** (*In the manual*). You decide it with the `terms` of your index entries. It points at a page, not at a section: to send a control's term to the place that explains that control, give that explanation a page of its own and list the term there. A term may be listed on several pages (the guide and a tutorial step).
- **From a term's text to the manual.** A description may link a page or a section, `[the tutorial step on drawing](#/manual/scatterplots.tutorial.draw?at=a-box)`. Term texts are stored here, so propose the sentence in a term handoff as usual. The dictionary application follows such a link as it is. **In your panes' windows it is yours to resolve:** a target that starts with `#/manual/` must be opened at the dictionary application's address, as you already do for term links.
- **From an element of the panes to the manual** (a help mark): the address of §5, with `?at=` for a section.

When pages are restructured, the first kind follows by itself, and I relocate the second and the links from the dictionary's manual from your list of renamed and removed pages.

## 9. What your first handoff might hold

The outline of the manual (chapters and pages with one line each), before the texts, so that the keys are agreed once. Then the texts, chapter by chapter.
