# Handoff: the warning follows the reading, not the climate source (2026-12-04)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.
Answers §4 of `2026-12-04-metadata-store-selection-reading-done.md`. Milko's decision: the warning appears **whenever the data of a map selection comes from the surveyed cells**, because that changes the kind of data shown.

## 1. What makes this one condition

The page shows *Surveyed cells* in the control in every case where the survey answers: when you choose it, when the climate source has no 1 km grid (EU-Trees4F), and where the grids are not installed. So the state key `ui_layout_scatterplot_selection_cells` holding the surveyed element is true in all three cases, and one condition on that key covers them. The scatterplot now reports the key to the joint page and to the map, so the Draw caption and the Map selection captions evaluate it too.

## 2. ui_layout_issue_nearest-cell    (exists: change the condition and the texts)
```
_when:       { "ui_layout_scatterplot_selection_cells": ["ui_layout_scatterplot_selection_surveyed"] }      (was the EU-Trees4F dataset key)
_unless:     unchanged: { "ui_layout_fact_climate-grids": [false] }, so that the warning on the missing grids speaks alone where it applies
_title:      Values from the surveyed cells
_definition: The map selection reads the cells of the forest survey, not the climate grid: a point takes the values of the nearest surveyed cell within 5 km, and the read-out states the distance; a shape takes the surveyed cells inside it.
_description:Where the survey has no plots, a point farther than 5 km from any surveyed cell has no values and a shape is empty. EU-Trees4F is always read this way, since it has no 1 km grid. With WorldClim 2.1 or CHELSA 2.1 you can choose [Grid cells](ui_layout_scatterplot_selection_grid.md) to read the 1 km cells of the place itself.
_notes:      The condition names the reading in use, which the page sets to the surveyed element whenever the grid cannot answer; it no longer names a dataset key.
```
The identifier keeps "nearest-cell"; rename it only if you find the mismatch with the new title worth an alias.

## 3. One more host

Please add `ui_layout_issue_nearest-cell` and `ui_layout_issue_no-grids` to the `ui_layout_issues` of `ui_layout_scatterplot_selection_cells`, so that the warning mark stands beside the switch itself as well as beside Draw and the Map selection captions (`ui_layout_map_selection` already lists both).

## 4. Nothing else

The page needs no further term. The manual paragraph *What a map selection reads* may take one sentence: a warning mark shows whenever the selection reads the surveyed cells.
