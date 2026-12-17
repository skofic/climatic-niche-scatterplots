# Text correction: what Reset view does on the map (2026-12-17)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko.

Milko found, while writing the manual's outline, that the texts of *Reset view* do not say what the mark does on the map. The behaviour is right and stays; the texts change. No new term, no change to the pages.

## 1. What the mark does (read from the pages on 2026-12-17)

- **On the map** (`resetView` in `examples/map-openlayers.html`): the view moves to frame the conservation units the map currently shows, that is the units left after the choice of species, country and unit and after the selection of units, with a margin around them and without zooming in closer than a regional view. When the map shows one unit or none, the view returns to the opening view of Europe. So for a reader who works on one country's units of a species, the mark returns to "my units", not to the whole project region.
- **On the scatterplot** (`resetView` in `examples/scatter-d3-canvas.html`): the zoom is undone and the plot shows the full range of the two axes again. A double click on the plot does the same. The present text is true for this pane.
- On both panes nothing else changes: no setting, no selection, no drawing.

## 2. Term to change

### `ui_layout_label_reset` (exists: change the definition and the description)

Present texts: definition "Return to the full window."; description "Returns this pane's view to the full window: the whole map area, or the full range of the two axes. Nothing else changes. To return every setting of both panes to its default, use [Reset all](ui_layout_label_reset-all.md)."

Proposed, yours to word:

- **Title:** Reset view (unchanged)
- **Definition:** Return to the view that shows everything you are working on.
- **Description:** Returns this pane's view to its starting frame. On the map the view moves to frame the conservation units shown: those of the species, country or unit you chose, or the units you selected; when one unit or none is shown, the map returns to the view of Europe it opens with. On the scatterplot the zoom is undone and the plot shows the full range of the two axes again; a double click on the plot does the same. Nothing else changes: your settings, selections and drawing stay. To return every setting of both panes to its default, use [Reset all](ui_layout_label_reset-all.md).

## 3. Texts to bring into line

- The hints tables of the two panes, if a line names *Reset view* or "the full window": the same meaning as above (map: the units shown, else Europe; scatterplot: the full range of the axes).
- The manual page `scatterplots.map-and-scatterplot`, if it describes the mark: nothing to do now, the page is rewritten with the manual; a mention in your reply is enough.
- Any other text that says "the full window" or "the whole map area" of this mark.

## 4. After the change

The pages read the term as it is: nothing is built or published here. The work server and the showcase show the new text once their dictionaries are updated, at Milko's word.
