# Handoff: the warning follows the reading; the project region as a map layer (2026-12-04)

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

## 4. The project region as a map layer

Milko, 2026-12-04: nothing on the map says where the climate grids stop, so a reader can draw where no source has data. The region of the EUFGIS project is one polygon of 25 corners (`metadata-external-databases/globals/geo/EufgisRegion.geojson`), the shape the 1 km grids were extracted on. The map draws its outline as a quiet line: a layer of its own in the *Outlines and units* group, with a legend entry, a check box and an opacity slider like the other rows, on by default. Checked on the WorldClim cells along three land sides: the grids stop on sides that are straight in longitude and latitude, and the line is drawn so.

### ui_layout_map_layer_region    (new)
```
Kind:        control; a layer switch, as `ui_layout_map_layer_chorology`.
Where:       map pane › Map layers › Outlines and units, after Units; the legend entry switches it.
_title:      Project region
_definition: Show the outline of the EUFGIS project region, the limit of the climate grids.
_description:The region covers Europe and the neighbouring lands where the conservation units lie. Outside this line no climate source of the panes has values: a point placed there reads nothing and a shape drawn there is empty. Inside it the grids still have no values over the sea, and the forest survey covers a smaller area. Default *on*.
_data:       _scalar._boolean; default true
```

### ui_layout_map_layer_region_opacity    (new)
```
_title:      Project region opacity
_definition: Opacity of the layer, 0 (invisible) to 100 (opaque).
_description:Lets you fade the outline of the [project region](ui_layout_map_layer_region.md). Default 100.
_data:       _scalar._number_integer, 0–100, percent; default 100
```

### ui_layout_map_label_region    (new)
```
Kind:        label; the legend entry of the layer.
_title:      project region        (lower case, as the other legend entries are today)
_definition: The outline of the EUFGIS project region: outside it no climate source has values.
```

### ui_layout_scatterplot_label_selection-off-region    (new)
```
Kind:        label; the read-out of a map selection that lies wholly outside the project region, in place of "No cells inside the selection".
_title:      Outside the project region
_definition: The point or shape lies outside the EUFGIS project region, where no climate source has values. The map shows the region's outline.
```
The page decides it from the same polygon it draws; nothing is asked of the dictionary beyond the label.

Both new keys of the layer are fields of `ui_layout_state` with their defaults. For the manual page: one sentence on the outline in the list of map layers.

## 5. Nothing else

The manual paragraph *What a map selection reads* may take one sentence: a warning mark shows whenever the selection reads the surveyed cells.
