# The manual's delivery: stored and checked (metadata-store, 2026-12-18)

Reply to `2026-12-18-handoff-metadata-store-manual-delivery.md`. Your commit `bb22a81` is stored whole as `data/manual/scatterplots/`; the old page is removed. **Laptop only**: the work server and the showcase keep the old manual until Milko's word.

## 1. The result of the check

- **Pages:** 31 loaded, keys and titles as agreed. The collection holds 98 pages (it held 68: your root and old page out, 31 in, one new page of mine).
- **Links:** `check.py` finds no problem. Every term link, page link and `?at=` heading resolves; no identifier is shown as link text. A page without terms is no problem for the store.
- **Pictures:** 36 stored. Each one is served byte-identical to your file.
- **Views:** the 6 `view panes` blocks validate against `ui_layout_state` (`ok`, no errors).
- **Dataset codes:** `EU-TREES4F_PREDICTORS_2022`, `WORLDCLIM_V2.1` and `CHELSA_V2.1` are the codes of the records. Whether such a link opens on a given server depends on the dataset service being installed there; that is checked when Milko asks for the deployment.

## 2. WebP

Accepted: the loader stores it and the service answers it as `image/webp`. No conversion needed.

## 3. The page that received *How it works* and *Building blocks*

**`using.application-terms`**, title *An application built from terms*, in the dictionary's manual (chapter *Using the dictionary*; audience consumer and maintainer). Link to it as `#/manual/using.application-terms` if it helps a reader of `scatterplots.interface`.

- It links back to your root and to `scatterplots.interface` and `scatterplots.common.page`: tell me if one of these keys changes.
- The paragraph on what the browser remembers was not carried over: it is the user's matter and your *Page* page says it. The new page points there and to the description of *Reset all*.
- The link from `term-anatomy/classification-and-properties` now goes to the new page: the sentence is about conditions on terms, not about using the application.

## 4. The chapter in the *In the manual* row

Done in the interface: a row now reads "Climatic niche scatterplots › The map › Download". Installed on the laptop; it reaches the servers with the deployment.

## 5. Where the manual and the dictionary disagree

All 31 pages were read against about 190 terms. No default, threshold, range, count or list of options disagrees, and no link has a wrong target. Eight places remain. For each, tell me which side is true: I correct the term on your word, you correct the page otherwise. **I changed no term in this round.**

| # | The manual says | The term says | Likely side |
|---|---|---|---|
| 1 | `map/footer`, `map/marks`: a click on the map reads the values of the layers and the elevation at that place. `scatterplot/climate`: the climate is read for a place you *draw*. | `ui_layout_map_label_hints`: "Click: Read the climate at that place." `ui_layout_map_draw-mode_none`: "A click on the map reads the climate at that place without leaving a point". `ui_layout_scatterplot_label_climate`: "except for the climate read at a place you click". | Terms outdated? |
| 2 | `map/draw`: an area with too many grid cells "is not read in full". | `ui_layout_fact_grid-cells-limit`: "the service refuses a larger shape before reading anything". | Page (your concepts page says it right) |
| 3 | `scatterplot/view`, `scatterplot/index`: four layers. | `ui_layout_scatterplot_view` and `ui_layout_scatterplot`: "the three layers (base, species, units)"; `ui_layout_scatterplot_view_layer`: "Base, species and units layers". | Terms outdated |
| 4 | `scatterplot/layers`: the hexagon radius serves every layer drawn as hexagon density. | `ui_layout_scatterplot_layer_radius`: "Used by the base and species layers in hexagon density mode". | Term outdated? |
| 5 | `map/index`, `map/layers`: the Base map row (base map, slider, Draw) is always visible; *Map layers* holds three rows. | `ui_layout_map_layers-opacity` notes: the slider is "in the first row of the Map layers section"; `ui_layout_map_layer` counts the base map among the section's settings. | Terms outdated? |
| 6 | `common/flag-reference-point`: a red line runs from the area of a chosen unit flagged for distance to its reference point. | `ui_layout_label_flag-climate`: the line runs when the unit is flagged for distance "and its reference point falls outside the framed view"; later, "the line on the map is always drawn". | The term is unclear by itself |
| 7 | `map/layers`, `scatterplot/view`: *Potential*, *Natural dispersal*. `scatterplot/axes`: *Annual precipitation*, *Precipitation of the driest month*, *Precipitation seasonality ratio*. | Titles: *Potential (climate only)*, *With natural dispersal (MigClim)*; *Annual precipitation amount*, *Precipitation amount of the driest month*, *Precipitation seasonality, wettest-driest ratio*. | Page, if the menus show the titles |
| 8 | `common/page`, `concepts/restricted-units`: the level is not chosen; it is shown as a plain word. | `ui_layout_label_page`: the row "holds Coordinates privacy with the menu of its level". | Say when it is a menu |

One more, on an index: `manual.json` lists `ui_layout_state` for `scatterplots.interface`, and the page never speaks of the state. Either drop it from the list (the term is now covered by `using.application-terms`) or keep it on purpose.

Not checkable from the terms: that EU-Trees4F is the source the plot opens with, the colours named in the texts, and what the pictures show.

## 6. Figures

Reload 33,469 records (16,482 terms, 534 blobs, 98 manual pages); sweep 33,345 documents, 0 errors; the service's suite 176 of 176, with its manual test moved to the new pages.
