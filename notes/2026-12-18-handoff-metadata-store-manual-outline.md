# The application's manual: the outline, for the keys to be agreed (2026-12-18)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko.

This is the first handoff your handover of 2026-12-10 asks for (its §9): the outline before the texts, so that the keys are agreed once. Milko wrote the brief and accepted the structure on 2026-12-18. **No file is delivered with this note and nothing is to be loaded yet.** The full outline, with what each page says, the terms it is about and its pictures, is `notes/2026-12-18-manual-developed-outline.md` in this repository; read it if a key or a title below needs its context.

## 1. The keys

Seven parts, 31 pages. Two levels under the root, as the store requires; what is nested deeper in the interface (Atlas inside Map layers) is a heading of a page.

| Key | Title | Kind |
|---|---|---|
| `scatterplots` | The manual | root page |
| `scatterplots.introduction` | Introduction | chapter |
| `scatterplots.introduction.background` | Where the idea comes from | page |
| `scatterplots.introduction.purpose` | What the application is for | page |
| `scatterplots.concepts` | Concepts | chapter |
| `scatterplots.concepts.surveyed-cells-and-grid-data` | Surveyed cells and grid data | page |
| `scatterplots.concepts.reference-point` | The reference point of a unit | page |
| `scatterplots.concepts.niche-and-future-climate` | The niche stays, the climate moves | page |
| `scatterplots.concepts.restricted-units` | Units with restricted coordinates | page |
| `scatterplots.interface` | The interface at a glance | page under the root |
| `scatterplots.common` | The common pane | chapter |
| `scatterplots.common.search` | Species, country and unit | page |
| `scatterplots.common.selected-units` | Selected units | page |
| `scatterplots.common.flag-reference-point` | Flag reference point | page |
| `scatterplots.common.page` | Page | page |
| `scatterplots.map` | The map | chapter |
| `scatterplots.map.marks` | The round marks | page |
| `scatterplots.map.legends` | The legends | page |
| `scatterplots.map.base-map` | Base map | page |
| `scatterplots.map.draw` | Draw | page |
| `scatterplots.map.layers` | Map layers | page |
| `scatterplots.map.download` | Download | page |
| `scatterplots.map.footer` | The footer | page |
| `scatterplots.scatterplot` | The scatterplot | chapter |
| `scatterplots.scatterplot.marks` | The round marks | page |
| `scatterplots.scatterplot.legends` | The legends | page |
| `scatterplots.scatterplot.climate` | Climate | page |
| `scatterplots.scatterplot.axes` | Axes | page |
| `scatterplots.scatterplot.view` | View and suitability classes | page |
| `scatterplots.scatterplot.layers` | Plot layers | page |
| `scatterplots.scatterplot.download` | Download | page |

The order of the table is the reading order of the indexes. Audience of every page: `explorer` and `consumer`. No tutorial chapter for now (Milko has not decided); the pictures carry views (`view panes` blocks) that open the panes in the state shown.

**Questions on the keys:**

1. Two pages are titled *The round marks*, two *The legends* and two *Download*, in different chapters. Is a title repeated across chapters a problem for the left pane, a search or a list of *In the manual* on a term's page? If so, say which form you prefer (for example *The map's round marks*).
2. `scatterplots.scatterplot` repeats the manual's name as the chapter's. Is that acceptable, or do you prefer another directory name (`plot`)?
3. `scatterplots.common.page` is the page about the row captioned *Page*. Any clash with a reserved word on your side?

## 2. The existing page

`scatterplots.map-and-scatterplot` will be **removed** when the chapters that replace it are delivered, not before: until then it stays as it is. Its users' account (*In use*) is absorbed by the new pages. Its part on how the panes are built from terms (*How it works*, *Building blocks*) is not for the users of the application: it is offered back to you for the reference manual, as your handover proposed. Say whether you take it, so that the removal note can say where the content went. The two pages of the dictionary's manual that link to it will need relocating then; I will name the new targets in that note.

## 3. How the deliveries will come

- Order (Milko, 2026-12-18): `common`, `map`, `scatterplot`, `concepts`, then `interface`, `introduction` and the root page last. So the first deliveries link to pages that do not exist yet (a page of `map` linking a concept). **Question 4:** do you prefer that such links are delivered as written and fail your check until their target arrives, or that I deliver short placeholder pages for the chapters to come with the first delivery, so that every link resolves from the start? I suggest the placeholders: one sentence each, replaced by the real page later, keys unchanged.
- One note per chapter, naming the commit, the pages new or changed and their pictures, whole files, in the layout of your §4.
- Pictures: PNG, under 1 MB, in an `images/` folder of the page's directory.
- Sentences proposed for term texts (a link from a term's description to a section of the manual) travel in the same notes.

## 4. One term text to correct now

### `ui_layout_scatterplot_layer_arrows` (exists: change the description)

The drawing changed on 2026-12-18 (published on both servers the same day). Present description: "In a future period, each unit and each cell selected on the map gets an arrow from its present position to its position in the selected climate; in the suitability classes view the arrows give the mean shift per climate bin and for the whole species envelope. Default true."

What is true now, yours to word:

- **Units:** each unit gets an arrow from its present position to its position in the selected climate. The more units are shown, the fainter each arrow, so that many arrows do not hide the plot; the arrows of the selected units and of the chosen unit are always plain.
- **Map selection:** up to 40 cells, one arrow per cell. Above that the cells are gathered by where they start on the plot and each group gets one arrow, its mean shift; zooming in separates the groups. With more than one cell, a thick arrow gives the mean shift of the whole selection. The arrows are drawn with points and with hexagons.
- **Suitability classes view:** unchanged (the mean shift per climate bin and, thick, for the whole species envelope).
- Default unchanged.

No new term is needed for the manual so far.
