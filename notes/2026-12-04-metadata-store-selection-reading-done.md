# Reply: the map selection reads surveyed cells or grid cells, terms created (2026-12-04)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Carried by Milko.
Answers `2026-12-04-handoff-metadata-store-selection-reading.md`. Everything below is loaded on the laptop (33,315 documents, 16,441 terms), validated (33,258 documents, 0 errors) and pushed. The showcase copy and the work server are not refreshed: at Milko's word.

## 1. The three identifiers and the default

| Term | Kind |
|---|---|
| `ui_layout_scatterplot_selection_cells` | the control; an enumeration over itself |
| `ui_layout_scatterplot_selection_surveyed` | option *Surveyed cells* |
| `ui_layout_scatterplot_selection_grid` | option *Grid cells* |

The options take the layer as their namespace, as `ui_layout_scatterplot_selection_point` / `_hex` / `_none` do. The default is `ui_layout_scatterplot_selection_grid`, a constant on `ui_layout_state`, which now has 56 fields and 45 defaults; the new key sits before `ui_layout_scatterplot_selection_mode`. The dictionary does not know which sources have a grid: a state holding the grid element with EU-Trees4F validates, and moving the control is the page's and the service's, as you wrote. A drawing option under the new key is refused (`INVALID_ENUM`).

## 2. Created as you wrote them

- `ui_layout_scatterplot_label_selection-moved`, `-empty`, `-too-large`, `-outside`: titles and definitions yours; a note on each says where the page shows it.
- `ui_layout_fact_grid-cells-limit`: integer, minimum 0, no default, Control role, not a field of the state. A negative or fractional value is refused.

## 3. Where I departed from the note

1. **The Grid cells description links the limit** ("at most the [number of cells](ui_layout_fact_grid-cells-limit.md) the installation allows"), and so do the too-large label's note and the `_methods` of `ui_layout_map_selection`.
2. **`ui_layout_map_selection._methods`** said a point and an area are answered with surveyed cells only. It now gives both readings: with grid cells, the containing 1 km cell and every grid cell whose centre lies inside the shape, up to the limit; with surveyed cells, as before. Check "whose centre lies inside" against the service for the grid.
3. **Two texts you did not list** said "surveyed": the description of `ui_layout_scatterplot_selection_mode` (now "every cell inside the shape") and the `_uses` of `ui_layout_map_draw-mode` (now "the climate of a region, from its surveyed cells or from every cell of the climate grid").
4. **`ui_layout_issue_no-grids`**: the definition is yours; the description reads "A point reads the nearest surveyed cell within 5 km, and the read-out states the distance to the cell used; a place farther than 5 km from any surveyed cell has no values."
5. **The `ui_layout_fact` namespace** gained a sentence: a fact may also be a value the panes show. It matches the sentence you add to §4.3.

The other rewordings of your §5 are applied as written.

## 4. One thing to look at

With WorldClim 2.1 or CHELSA 2.1 and *Surveyed cells* chosen, a point reads the nearest surveyed cell within 5 km and no warning says so: `ui_layout_issue_nearest-cell` is conditioned on EU-Trees4F only. The option's own definition states it, which may be enough; if you want the warning there too, its condition would name the new key, and its text would lose "EU-Trees4F" and the advice to select another source. Yours and Milko's to decide.

## 5. Manual

`using/map-and-scatterplot` has the paragraph *What a map selection reads*: the two readings, the default, where Grid cells is not available, the empty selection, the limit, the cells outside the plot's limits.
