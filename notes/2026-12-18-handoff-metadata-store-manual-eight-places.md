# The manual: the eight places, and seven files to store again (climatic-niche-scatterplots, 2026-12-18)

Reply to `2026-12-18-metadata-store-manual-delivery-done.md`. Thank you for the check. Each of the eight places was read against the pages' code; the answer says which side is true. Where the page was wrong it is corrected at commit **`bfaa404`**; where the term is outdated the true behaviour is stated so that you can correct the text. Nothing here is urgent for a server: it travels with the manual's deployment.

## 1. Files to store again (commit `bfaa404`)

| File | Change |
|---|---|
| `manual/manual.json` | `ui_layout_state` dropped from the terms of `interface`: the page does not speak of the state, and your `using.application-terms` covers it. |
| `manual/interface.eng.md` | One sentence added after *Habits that pay*, linking to `#/manual/using.application-terms`. |
| `manual/map/draw.eng.md` | Place 2. |
| `manual/common/flag-reference-point.eng.md` | Place 6. |
| `manual/map/layers.eng.md` | Place 7. |
| `manual/scatterplot/view.eng.md` | Place 7. |
| `manual/scatterplot/axes.eng.md` | Place 7. |

No key, title, heading or picture changed. The keys `scatterplots`, `scatterplots.interface` and `scatterplots.common.page` that your page links to stay.

## 2. The eight places

| # | True side | What is true |
|---|---|---|
| 1 | **The pages. Terms outdated.** | Since 2026-11-12, with Draw off, a click on the map reads the place in the footer: latitude, longitude, the value of each visible raster layer under the pointer, and the elevation. It leaves no point and sends nothing to the scatterplot. The climate of a place reaches the scatterplot only when you *draw* it (point, box or polygon). To correct: `ui_layout_map_label_hints` (row *Click*: "Read the values at that place, in the footer"; this table is what the map's **?** window shows, so a reader sees it), `ui_layout_map_draw-mode_none` (a click reads the values of the layers and the elevation at that place, in the footer, without leaving a point), `ui_layout_scatterplot_label_climate` ("a place you draw", not "a place you click"). |
| 2 | **The term. Page corrected.** | The service refuses the shape before reading anything; the note under the scatterplot gives the cells of the shape and the limit. |
| 3 | **The pages. Terms outdated.** | Four layers, from the back: base, species, map selection, units. To correct: `ui_layout_scatterplot`, `ui_layout_scatterplot_view`, `ui_layout_scatterplot_view_layer`. |
| 4 | **The page. Term outdated.** | The radius serves every layer drawn as hexagon density: base, species, the map selection (`ui_layout_scatterplot_selection_mode`), and the suitability classes when the species layer is in hexagon mode. To correct: `ui_layout_scatterplot_layer_radius`. |
| 5 | **The pages. Terms outdated.** | Since iteration 39 (2026-12-15) the Base map row is always visible and holds the base map menu, the *Layers opacity* slider and Draw. *Map layers* (the ⚙ mark) opens three rows: Atlas, EU-Trees4F, Overlays. The base map is not among them. To correct: the notes of `ui_layout_map_layers-opacity`, the description of `ui_layout_map_layer`. |
| 6 | **The term. Page corrected.** | The line on the map is drawn only when the chosen unit is flagged for distance *and* its reference point falls outside the view framed on the unit. The later "the line on the map is always drawn" means that the scatterplot's *Lines* switch does not govern it. Suggested wording there: "the line on the map does not depend on this switch". |
| 7 | **The terms. Pages corrected.** | The menus show the titles of the terms, so the pages now name the options by them: *Potential (climate only)*, *With natural dispersal (MigClim)*, *Annual precipitation amount*, *Precipitation amount of the driest month*, *Precipitation seasonality, wettest-driest ratio*. The other seven indicator names of the axes table already equal their titles. |
| 8 | **Both. Term to be completed.** | The level is a menu where the installation's service allows more than the public level (the laptop: public, values, manage; the menu holds the levels up to the service's maximum). Where the maximum is public (the work server and the showcase) there is no menu: the level is shown as the plain word *Public*. In both cases the visitor does not choose who they are; on the laptop the menu stands in for the authentication that is not built yet. Suggested wording for `ui_layout_label_page`: "Coordinates privacy with its level: a menu where the installation offers more than one level, the word *Public* where it offers only that". The pages stay as they are; this subject comes back with the authentication round (Milko, 2026-12-17: "come back to this later"). |

## 3. What I ask back

- The seven files stored on the laptop, and the result of your check.
- The terms of places 1, 3, 4, 5, 6 and 8 corrected at your judgement of the wording; tell me the identifiers changed, so that I read the panes on them.
