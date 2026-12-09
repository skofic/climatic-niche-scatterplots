# Handoff: the review of the scatterplot pane (2026-12-09)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.

Written under the shared guidelines. Every text and identifier is a proposal Milko may change. The pages are being built on the laptop on the proposed identifiers and show placeholders until the terms exist.

## 1. Why

Milko reviewed the scatterplot pane on 2026-12-09 (his document: `scrapbook/2026-12-09 Application review-scatterplot-pane.md`), after the common section and the map pane. The pane takes the standard styled window everywhere, its information window becomes the same table as the map's, and six points were decided with him the same day:

1. The *Lines* check box leaves the common bar. On the map the line from a unit's polygon to a far reference point is always drawn; in the scatterplot the lines are a setting of the Units layer.
2. The legend of the mean climate is a small open circle, and it switches the lines.
3. One units legend, a switch: "Units (present)" in the reference period, "Units (future)" in the future colour otherwise; the same two qualifiers on the base and species legends.
4. A point drawn on the map is part of the map selection layer: the legend and *Hidden* act on it, *Hexagon density* is unavailable for it.
5. The drawing order stays as it is (units above the map selection).
6. The sentence "projection of present cells into the selected period's climate: …" leaves the legend row and becomes a conditional warning of the Scenario and Period labels.

Milko's idea of the climate controls as one enumeration tree (source, scenario, period) is a separate design question: `notes/2026-12-09-handoff-metadata-store-climate-tree.md`. This round does not wait for it.

## 2. The Lines switch    (one term moved and rewritten)

```
ui_layout_scatterplot_units_lines    (new; replaces ui_layout_units_flag-lines, which is retired)
Kind:        control
Where:       scatterplot › Plot layers › Units layer, after Shift arrows; a check box. Also switched by the legend "Mean climate of the unit".
_title:      Lines
_definition: Draws a line from each flagged unit to the mean climate of its area.
_description:A flagged unit (see [reference point flag](gcu_loc_climate_flag.md)) is drawn at the climate of its [reference point](gcu_loc_climate.md), inside a dashed ring. The line runs from there to a small open circle at the [mean climate of its area](gcu_loc_climate_area.md), on the same axes, period and scenario: where the unit would sit if it were read over its whole polygon. A long line means the position of the dot says little about the unit. Switch the lines off when they crowd the plot: the dashed rings stay. On by default.
_data:       _scalar._boolean; default true (a constant of ui_layout_state, in place of the old key)
Binds:       the state key ui_layout_units_flag-lines becomes this gid
```

`ui_layout_state`: the field `ui_layout_units_flag-lines` is replaced by `ui_layout_scatterplot_units_lines`, same default. If you prefer to keep the old identifier and only rewrite its texts, tell us: the page follows.

Texts that mention the old switch and must follow: `ui_layout_scatterplot_label_area-line` (below), `ui_layout_label_flag-climate` and `gcu_loc_climate_flag` if they name *Lines*, the manual page `using/map-and-scatterplot`. The map: wherever a text says the line to the reference point can be switched off, it is now always drawn when the chosen unit is flagged for distance and its reference point falls outside the framed view.

## 3. Legends

```
ui_layout_label_present    (new)
Kind:        label; a qualifier written in brackets after a legend title: "Units (present)", "Species (present)", "All EU-Forest cells (present)".
_title:      present
_definition: Drawn at the climate of the reference period.

ui_layout_label_future    (new)
Kind:        label; the same, "Units (future)".
_title:      future
_definition: Drawn at the climate of the selected future period: today's units and cells, placed at the climate their places are projected to have.

ui_layout_scatterplot_label_units    (new; replaces ui_layout_scatterplot_label_units-present and ui_layout_scatterplot_label_units-future, both retired)
Kind:        label; the legend of the units layer, a switch. Its window is that of the layer, ui_layout_scatterplot_units.
_title:      Units
_definition: The conservation units. Click to hide or show them.

ui_layout_label_flagged    (exists: change title)
_title:      Flagged reference point        (was: reference point flagged)
_definition: unchanged
Note:        the same label is written in the units' hover windows ("⚠ Flagged reference point: …").

ui_layout_scatterplot_label_area-line    (exists: change)
Kind:        label; the legend of the lines, drawn as a small open circle; a switch for ui_layout_scatterplot_units_lines.
_title:      Mean climate of the unit        (was: Mean climate of the unit's area)
_definition: The small open circle at the end of a flagged unit's line: the mean climate of its area. Click to hide or show the lines.
_description:The dot inside the dashed ring is the unit at its [reference point](gcu_loc_climate.md). The line ends, with a small open circle, at the [mean climate of the unit's area](gcu_loc_climate_area.md) on the same axes, period and scenario: where the unit would sit if it were read over its whole polygon. Drawn for flagged units only. A long line means the position of the dot says little about the unit.
```

The legends of the base, species and map selection layers show their layer's term in the standard window (`ui_layout_scatterplot_base`, `_species`, `_selection`); the warnings of those terms stay on the warning marks of the layers' groups in Plot layers. Three legend labels would read better capitalised as the others, if you agree: `ui_layout_scatterplot_label_base` "All EU-Forest cells", `ui_layout_scatterplot_label_species` "Species", `ui_layout_scatterplot_label_envelope-present` "Present envelope".

`ui_layout_scatterplot_units` (exists): its description says "The top layer". Please add that in a future period the units are drawn at the selected period's climate, in a second colour, with [shift arrows](ui_layout_scatterplot_layer_arrows.md) from their present position.

## 4. The projection warning    (one conditional warning; one label retired)

```
ui_layout_issue_projection    (new)
Kind:        conditional warning (label under ui_layout_issue)
_title:      Projection of today's forests
_definition: A future period does not show future forests: it shows today's units and cells at the climate their places are projected to have.
_description:The species layer and its envelope stay at the reference period: they mark the climate the species lives in today. The units and the cells of the map selection move to the selected period, and the base layer does when you ask for it. Read a unit that leaves the envelope as a place whose climate is projected to move out of what the species occupies today, not as a forecast of where the species will grow.
_prop:       _unless: { "env_climate_scenario": ["env_climate_scenario_historical"] }
Hosts:       ui_layout_scatterplot_label_scenario and ui_layout_scatterplot_label_period (§5) list it in ui_layout_issues
```

`ui_layout_scatterplot_label_projection` is retired (the page no longer writes it).

## 5. CLIMATE group    (four labels)

The group caption used the namespace `env_climate`; the three labels used `ui_layout_label_source` and the two enumeration roots. Each becomes a label that says why you set the control; the popups show their current option (the dataset record for the source, the scenario and period elements, which all have descriptions).

```
ui_layout_scatterplot_label_climate    (new)
Kind:        label; group caption
_title:      Climate
_definition: The climate the plot is drawn in: the source of the values, the scenario and the period.
_description:The three choices follow one another. The [source](ui_layout_label_source.md) is the climate dataset the values are read from. Each source has its observed reference climate and one or more modelled futures: the [scenario](ui_layout_scatterplot_label_scenario.md). Each scenario of a source has its own 30-year [periods](ui_layout_scatterplot_label_period.md). Changing the source changes the scenarios offered, and changing the scenario changes the periods. The map's layers do not follow these choices, except for the climate read at a place you click.

ui_layout_label_source    (exists: add description)
_description:The values of both axes come from one climate dataset: [EU-Trees4F](dataset:…), the 10 km climate the published suitability maps were modelled with, or one of the two 1 km sources, [WorldClim 2.1](dataset:…) and [CHELSA 2.1](dataset:…). The sources are different estimates of the same climate and do not give the same values, so read the units against the species within one source and do not compare positions between sources. The source also decides which indicators the axes can show, and what a map selection can read.
Note:        the dataset: links are yours to fill with the record codes.

ui_layout_scatterplot_label_scenario    (new)
Kind:        label of the Scenario popup (the control stays env_climate_scenario)
_title:      Scenario
_definition: The observed reference climate of the source, or one of its modelled futures.
_description:Choose the [reference climate](env_climate_scenario_historical.md) to see where the species and the units sit today. Choose a future scenario to see where the climate of today's units is projected to move, against the climate the species occupies today. The scenarios offered are those of the chosen source.
_prop:       ui_layout_issues: [ui_layout_issue_projection]

ui_layout_scatterplot_label_period    (new)
Kind:        label of the Period popup (the control stays env_climate_period)
_title:      Period
_definition: The 30-year period of the climate shown.
_description:Every source publishes its climate as 30-year means: one reference period and several future ones. The periods offered are those of the chosen source and scenario; the sources do not share periods, so a change of source moves the period to the nearest one of the new source.
_prop:       ui_layout_issues: [ui_layout_issue_projection]
```

Please check the last sentence of the period description against what you know of the sections; the page keeps the period when the new source has it and otherwise takes the first of the scenario.

## 6. The information window    (one label)

The window behind the "i" mark becomes the map's table. Rows: Climate (`ui_layout_scatterplot_label_climate`: source, scenario, period), Axes (`ui_layout_scatterplot_label_axes`), View (`ui_layout_scatterplot_view`, in the suitability classes view), Available layers, Country, Unit, Map selection, Units.

```
ui_layout_scatterplot_label_available-layers    (new)
Kind:        label; a row of the information window, as ui_layout_map_label_available-layers on the map
_title:      Available layers
_definition: The layers of the plot that have something to draw with the present choices.
```

## 7. Plot layers and Map layers    (two texts)

```
ui_layout_scatterplot_layer    (exists: change)
_definition: How each layer of the plot is drawn. Click the gear to open or close the settings.
_description:The plot is drawn in layers, from back to front: the [base layer](ui_layout_scatterplot_base.md), every surveyed cell; the [species layer](ui_layout_scatterplot_species.md), the cells holding the species, with its envelope; the [map selection layer](ui_layout_scatterplot_selection.md), the cells of the place or shape you drew on the map; the [units layer](ui_layout_scatterplot_units.md), the conservation units. Each layer has a group of settings: how it is drawn (points, a density of hexagons, or hidden) and how opaque it is. The last group holds what the layers share, the [hexagon radius](ui_layout_scatterplot_layer_radius.md). The legends above the plot switch the layers on and off without opening the settings.

ui_layout_map_layer    (exists: change)
_definition: Which layers the map shows and how opaque each is. Click the gear to open or close the settings.
_description:[your wording, on the same model: the layers from back to front, what each group sets, that the legends switch the layers and that a layer the species does not have is greyed]
```

The caption of the last group in Plot layers uses `ui_layout_scatterplot_layer` too. If you would rather give that group a caption of its own ("Shared settings"), propose the identifier and we bind it.

## 8. A point and the hexagon density    (one label)

```
ui_layout_scatterplot_label_hex-point    (new)
Kind:        label; the hover of the Hexagon density option of the map selection layer while the selection is a point (the option is disabled, guidelines §4.2)
_title:      Not available for a point
_definition: A point on the map is one cell: there is no density to draw. Draw a box or a polygon to use it.
```

`ui_layout_scatterplot_selection` and `ui_layout_scatterplot_label_map-selection` (definition "The cells inside the shape drawn on the map"): please word both so that they cover a point as well, "the cell at the point, or the cells inside the box or polygon, drawn on the map".

## 9. Descriptions for popup options and labels that have a definition only

By Milko's rule a popup shows its current option in the styled window, so every option needs a description. Yours to write; what each must say:

| Term | Title | The description should say |
|---|---|---|
| `ui_layout_scatterplot_base_none`, `ui_layout_scatterplot_species_none` | Hidden | as `ui_layout_scatterplot_selection_none`: the layer is left out of the drawing only; the legend switches it back; for the species, the envelope and the units stay |
| `ui_layout_scatterplot_base_position_present` | Present climate | the base stays at the reference period: the climate space the species layer is read in |
| `ui_layout_scatterplot_base_position_future` | Selected period climate | the base moves with the units: Europe's projected climate space, to see whether the climate a unit moves to exists anywhere in the surveyed forests |
| `ui_layout_scatterplot_view_classes_position_present`, `_future` | Present climate, Selected period | where the classified cells are drawn, and what the arrows then show |
| `ui_layout_scatterplot_view_classes_bin_0-5x50`, `_1x100`, `_2x200` | the three bin sizes | fine, medium and coarse bins; the trade between detail and the number of cells behind each arrow |
| `ui_layout_units_all`, `_only`, `_hide` | All units, Only selected, Hide selected | what each is for (compare a few units; clear the plot of the ones already examined) |
| `ui_layout_scatterplot_label_bin-arrows` | arrows = mean climate shift per bin, … | a shorter title ("Shift arrows") with the present title as the definition, and a description of the thin and thick arrows |
| `ui_layout_label_units-summary`, `ui_layout_map_label_available-layers` | Units, Available layers | optional: rows of the information windows, a definition serves them |

## 10. What the page binds

| Element | Term |
|---|---|
| CLIMATE caption | `ui_layout_scatterplot_label_climate` |
| Source label / popup | `ui_layout_label_source` / the dataset record |
| Scenario label / popup | `ui_layout_scatterplot_label_scenario` / the current element of `env_climate_scenario` |
| Period label / popup | `ui_layout_scatterplot_label_period` / the current element of `env_climate_period` |
| Lines check box, legend switch | `ui_layout_scatterplot_units_lines`, `ui_layout_scatterplot_label_area-line` |
| Units legend | `ui_layout_scatterplot_label_units` + `ui_layout_label_present` / `ui_layout_label_future` |
| Cursor | moves into the AXES group; its terms are unchanged |

## 11. Guidelines

We add to §6 of the shared guidelines, in this round: the standard window now covers a pane's legends (the layer's term; warnings stay on the layer's group); a legend may be a switch for a setting; a title's qualifier is a label term of its own. One line in the changelog names this repository.
