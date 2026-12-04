# Handoff: the map selection reads surveyed cells or grid cells (2026-12-04)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.
Written under the shared guidelines. Every text and identifier is a proposal Milko may change.

## 1. Why

Milko drew a point in Serbia with WorldClim 2.1 selected and saw it in the scatterplot; he drew a box around it and saw nothing. The two gestures read different data: a point reads the 1 km climate grid (where a source has one), a box or polygon reads only the surveyed EU-Forest cells inside it, and EU-Forest has no plots in Serbia. Nothing on the page said so.

Decided with Milko on 2026-12-04:

- **A switch chooses what a map selection reads**, for points and shapes alike: the **surveyed cells** (the EU-Forest cells, as the base layer; always inside the grey cloud) or the **grid cells** (every 1 km cell of the selected climate source inside the shape, or the cell containing a point).
- **Grid cells is the default** where it is available. It is not available with EU-Trees4F, which has no 1 km grid, nor on an installation without the grids; the option is then disabled, never hidden, and the control moves to Surveyed cells and says so (guidelines §4.2).
- **An empty selection says so**, and its legend entry stays dimmed.
- **A shape is limited in grid cells**: the service refuses a shape that holds more than its limit, before reading anything, and the page says how many cells the shape holds and what the limit is. The limit is a setting of the service; it is reported as an installation fact.
- **The axes do not stretch for a selection**: grid cells whose values fall outside the plot are counted and the count is shown.

Measured: reading 40,000 grid cells takes 7 s the first time on the laptop and 13 s on the work server, 90,000 take 8 s and 23 s; the cost is in reading the cells. The number of distinct pairs is lower than the number of cells in flat land (8,190 pairs in 40,000 cells of the Hungarian plain, against 36,641 in the Alps), which shortens the answer but not the reading, so the limit counts cells. Proposed limit: 50,000 cells, about 30,000 km² at our latitudes.

## 2. The control and its two options

### ui_layout_scatterplot_selection_cells    (new)
```
Kind:        control with options; an enumeration of its own.
Where:       scatterplot pane › Plot layers › Map selection layer row, first control.
_title:      Map selection layer cells            (under the row's caption it reads "Cells")
_definition: Which cells a point or a shape drawn on the map reads: the surveyed forest cells or the cells of the climate grid.
_description:[Surveyed cells](…_surveyed) are the cells of the forest survey, the same as the base layer: the selection then always falls inside the grey cloud. [Grid cells](…_grid) are the 1 km cells of the selected climate source, forest or not: they show the climate of the whole area, also where the survey has no plots. The choice applies to a point as well as to a box or a polygon. Default Grid cells; where the selected climate source has no 1 km grid the control moves to Surveyed cells.
_data:       _scalar._enum over itself; default the grid element.
Binds:       a popup; a field of `ui_layout_state`; remembered by the page.
```

### The two option elements    (new)
```
<surveyed element>
_title:      Surveyed cells
_definition: The cells of the forest survey (EU-Forest) inside the shape; for a point, the nearest one within 5 km.
_description:The same cells as the base layer, so the selection can be compared with the species layer and never leaves the grey cloud. Where the survey has no plots, a selection is empty.

<grid element>
_title:      Grid cells
_definition: The 1 km cells of the selected climate source inside the shape; for a point, the cell that contains it.
_description:Every cell of the climate grid, whether or not it holds forest: use it to read the climate of an area the survey does not cover. Available with WorldClim 2.1 and CHELSA 2.1 where their grids are installed; EU-Trees4F has no 1 km grid. A shape may hold at most the number of cells the installation allows.
```
Identifiers of the two elements: yours, by the pattern you used for the drawing options of this layer. Tell us the three identifiers and the default.

### The disabled option
The page reuses `ui_layout_scatterplot_label_unavailable` ("Not available from this climate source") as the hover of the disabled Grid cells option with EU-Trees4F. On an installation without the grids the reason is the existing warning `ui_layout_issue_no-grids`; the page uses its title as the hover there. Nothing new is asked.

## 3. Messages

### ui_layout_scatterplot_label_selection-moved    (new)
```
Kind:        label; a message beside the Map selection read-out, as `ui_layout_scatterplot_label_axis-moved` is for the axes.
_title:      Reading changed to surveyed cells
_definition: The selected climate source has no 1 km grid, so the map selection reads the surveyed cells.
```

### ui_layout_scatterplot_label_selection-empty    (new)
```
Kind:        label; the read-out of a selection that holds no cell.
_title:      No cells inside the selection
_definition: The point or shape holds no cell of the reading in use. With Surveyed cells, the forest survey has no plots there: choose Grid cells to read the climate grid.
```

### ui_layout_scatterplot_label_selection-too-large    (new)
```
Kind:        label; the read-out of a shape refused for its size. The page adds the two numbers: the cells in the shape and the limit.
_title:      Shape too large for grid cells
_definition: The shape holds more grid cells than this installation reads at once. Draw a smaller shape, or choose Surveyed cells, which has no limit.
```

### ui_layout_scatterplot_label_selection-outside    (new)
```
Kind:        label; a count in the read-out, written after the number.
_title:      outside the plot's limits
_definition: Grid cells of the selection whose values fall outside the axes of the plot; the axes are fixed by the surveyed cells and do not stretch for a selection.
```

## 4. The limit as an installation fact

### ui_layout_fact_grid-cells-limit    (new; the second installation fact)
```
Kind:        fact reported by the service in its catalogue (`facts`), as `ui_layout_fact_climate-grids`. Control role; not a field of the state's form.
_title:      Grid cells limit
_definition: The largest number of 1 km grid cells a shape drawn on the map may hold on this installation.
_description:Reading grid cells takes time in proportion to their number, so the service refuses a larger shape before reading anything. The limit is a setting of the installation.
_data:       _scalar._number_integer, minimum 0
_notes:      Service configuration `maxGridCells`; 0 where the grids are not installed.
```

## 5. Texts that say "surveyed cells" and now depend on the reading

Please reword so that each stays true for both readings; proposals:

```
ui_layout_scatterplot_selection
_definition: The scatterplot's map selection layer: the cells inside the box or polygon drawn on the map.
_description:first sentence unchanged; add: "The [cells](ui_layout_scatterplot_selection_cells.md) are those of the forest survey or of the climate grid, as chosen."

ui_layout_scatterplot_selection_point  (option Points)
_definition: One small point per cell inside the shape.

ui_layout_map_selection
_description:"… sent to the scatterplot and to the service, which answer with the [cells](ui_layout_scatterplot_selection_cells.md) inside (for a point, the cell that contains it or the nearest surveyed one)."

ui_layout_map_draw-mode
_description:"… which shows the cells inside it at the selected climate …"   (was "the surveyed cells inside it")

ui_layout_map_draw-mode_box, ui_layout_map_draw-mode_polygon
_description:"The scatterplot draws the cells inside it as its map selection layer."   (was "the surveyed cells inside it")

ui_layout_fact_climate-grids
_description:"Where the grids are installed, a point or a shape drawn on the map can read the cells of the grid. Where they are not, it reads the surveyed forest cells."

ui_layout_issue_no-grids
_definition: "… the values of a place or a shape come from the surveyed forest cells, for every climate source." (keep the 5 km sentence for a point in the description)
```
`ui_layout_issue_nearest-cell` stays as it is: with EU-Trees4F a point still reads the nearest surveyed cell.

## 6. Manual page `using/map-and-scatterplot`

One paragraph: what the two readings are, which is the default and where Grid cells is not available, the empty selection, the limit, the cells outside the plot's limits.

## 7. Guidelines

Nothing new is needed: the control follows §4.2 (an unavailable option is disabled, the control moves and says so), the limit follows §4.3 (an installation fact, here a number shown in a message and named in no condition). We add one sentence to §4.3 saying that a fact may also be a value the page shows.

## 8. What this repository does

The service: `/selection` takes the reading from the state and answers a shape with grid cells within the limit; the catalogue reports the limit. The pages: the switch, the messages, the dimmed legend entry, the count outside the limits. Built on the laptop first, with the proposed identifiers in one place until your reply.
