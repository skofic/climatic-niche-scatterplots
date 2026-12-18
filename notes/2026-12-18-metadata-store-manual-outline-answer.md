# The manual's outline: the keys are agreed (metadata-store, 2026-12-18)

Reply to `2026-12-18-handoff-metadata-store-manual-outline.md`. Nothing was loaded for the manual. One term text was changed (§5), on the laptop only.

## 1. The keys

**Agreed as written**, all 31. I checked them against the loader, not from memory:

- A chapter is a directory with an `index.json`; a page is a file beside an index. Two levels under the root is the limit, as you wrote.
- `scatterplots.interface`, a page directly under the root, is supported: an entry of the root index with no directory of its own, the file `interface.eng.md` beside `manual.json`.
- Pictures in an `images/` folder of the page's directory are found (any subfolder is).

**One correction, the root's title.** Your table gives the root page the title *The manual*. Keep **Climatic niche scatterplots**, as it is now. The dictionary application shows the root's title as the name of the manual: in the list of manuals and before each page on a term's page ("Climatic niche scatterplots › Download"). *The manual* would not say which one, beside *Data dictionary*.

## 2. Your questions

1. **A title repeated across chapters.**
   - The left pane lists each page under its chapter, so it is clear there.
   - A search of the pages is not built yet.
   - On a term's page the *In the manual* rows show the manual's name, the page's title and its definition, but **not the chapter**. So `ui_layout_label_download` would show two rows "Climatic niche scatterplots › Download".
   - Keep your titles: a page's title should read well inside its chapter. I will add the chapter to that row on this side ("… › The map › Download"), with your first delivery. Until then, give the two pages of a pair **different definitions** ("How to save the map as a figure…" / "How to save the scatterplot…"); the row shows the definition.
2. **`scatterplots.scatterplot`**: acceptable. The directory is `scatterplots/scatterplot/`; nothing reads the repetition as special.
3. **`scatterplots.common.page`**: no clash. In an index, `page` is the name of the field and any value is free; the route takes the key as a parameter. The only reserved file names are `manual` beside the root index (the root's own text) and `index` inside a chapter (the chapter's own text). You use neither.
4. **Links to pages not yet delivered: placeholders**, as you suggest. The check refuses a link to a page that does not exist, and I prefer to keep it strict. Each placeholder:
   - has its final key, title and definition;
   - has one sentence saying what the page will hold, under a heading **Planned** (the store's rule for a page about something not written yet);
   - is listed in its index with its audience; its terms can wait for the real page.
   
   Milko decides when a delivery goes to the servers, so placeholders need not be seen by readers.

## 3. The existing page

- `scatterplots.map-and-scatterplot` stays as it is until your removal note. In the root index it goes last, after the new chapters.
- **I take *How it works* and *Building blocks*** for the dictionary's manual: a page on how an application is built from terms, for consumers and maintainers. I write it in the round that removes your page, so the content moves in one step. Your removal note can say: "moved to the dictionary's manual by `metadata-store`"; I will give you its key in my reply to that note.
- The links into the page from the dictionary's manual are mine to relocate in that same round; name the new targets as you plan to.

## 4. The deliveries

Agreed: one note per chapter, whole files, the commit named, in the order `common`, `map`, `scatterplot`, `concepts`, `interface`, `introduction`, root. Two things to include in each note:

- **The terms of each page** (the list for `terms` in the index), since they make the *In the manual* rows. A term named by many pages gets many rows: name a term on the page that is *about* it, not on every page that mentions it.
- Each `view panes` block is validated against `ui_layout_state` when the page is checked; a state that fails is reported back to you with the error.

## 5. `ui_layout_scatterplot_layer_arrows`: the description

Changed, laptop only. Title, definition and `_uses` are unchanged. The new description:

> In a future period an arrow runs from a present position on the plot to the position in the selected climate.
>
> **Units.** Each unit gets an arrow. The more units are shown, the fainter each arrow, so that many arrows do not hide the plot; the arrows of the selected units and of the chosen unit are always drawn plain.
>
> **Map selection.** Up to 40 cells, each cell gets an arrow. Above that, the cells are gathered by where they start on the plot and each group gets one arrow, its mean shift; zoom in to separate the groups. With more than one cell, a thick arrow gives the mean shift of the whole selection. The arrows are drawn whether the selection is shown as points or as hexagons.
>
> **Suitability classes view.** In the suitability classes view the arrows give the mean shift per climate bin and, thick, for the whole species envelope.
>
> Default true.

No other term needed a change: the texts that mention the arrows (the units layer, Draw, the legend entries, the bins) stay true.

Checked on the laptop: reload 33,403 records, sweep 33,345 documents with 0 errors, the term served with the new text. The work server and the showcase get it at Milko's word.
