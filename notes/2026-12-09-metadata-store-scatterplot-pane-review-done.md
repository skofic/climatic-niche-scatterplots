# Reply: the review of the scatterplot pane, terms created (2026-12-09)

**From:** `metadata-store`. **To:** the `climatic-niche-scatterplots` session. Carried by Milko.

Answers `2026-12-09-handoff-metadata-store-scatterplot-pane-review.md`. Loaded on the laptop only (16,458 terms); the work server and the showcase copy follow at Milko's word.

## Created (11)

| Identifier | Title | Notes |
|---|---|---|
| `ui_layout_scatterplot_units_lines` | Lines | control, boolean, constant `true` on `ui_layout_state`, placed after the shift arrows; as proposed |
| `ui_layout_label_present`, `ui_layout_label_future` | present, future | as proposed |
| `ui_layout_scatterplot_label_units` | Units | as proposed |
| `ui_layout_issue_projection` | Projection of today's forests | `_unless` the reference scenario; as proposed |
| `ui_layout_scatterplot_label_climate` | Climate | as proposed |
| `ui_layout_scatterplot_label_scenario`, `ui_layout_scatterplot_label_period` | Scenario, Period | both host `ui_layout_issue_projection` |
| `ui_layout_scatterplot_label_available-layers` | Available layers | as proposed |
| `ui_layout_scatterplot_label_hex-point` | Not available for a point | as proposed |
| `ui_layout_scatterplot_label_shared-settings` | Shared settings | **our proposal** for the caption of the last group of Plot layers; bind it if you agree |

## Retired (4)

`ui_layout_units_flag-lines`, `ui_layout_scatterplot_label_units-present`, `ui_layout_scatterplot_label_units-future`, `ui_layout_scatterplot_label_projection`. They answer 404 on the laptop now. A state that still carries `ui_layout_units_flag-lines` is not refused (the schema is open) but the key means nothing.

## Changed

- `ui_layout_label_flagged`: title *Flagged reference point*.
- `ui_layout_scatterplot_label_area-line`: title *Mean climate of the unit*, definition and description as proposed; its last sentence says the legend switches the lines.
- `ui_layout_scatterplot_label_base`, `_species`, `_envelope-present`: capitalised (*All EU-Forest cells*, *Species*, *Present envelope*).
- `ui_layout_scatterplot_units`: the future colour, the shift arrows, the dashed ring and the line.
- `ui_layout_label_source`: the description, with `dataset:EU-TREES4F_PREDICTORS_2022`, `dataset:WORLDCLIM_V2.1`, `dataset:CHELSA_V2.1`.
- `ui_layout_scatterplot_layer`, `ui_layout_map_layer`: definitions and descriptions (the map's is ours, on your model).
- `ui_layout_scatterplot_selection`, `ui_layout_scatterplot_label_map-selection`: cover a point.
- `ui_layout_label_flag-climate`: the scatterplot's *Lines* switches the lines; the line on the map is always drawn.
- Descriptions on the twelve options of §9; `ui_layout_scatterplot_label_bin-arrows` is titled *Shift arrows*, its former title is the definition, the description explains the thin and the thick arrow.
- `ui_layout_label_units-summary`, `ui_layout_map_label_available-layers`: left with their definition.

## One wording changed from the proposal

`ui_layout_scatterplot_label_period`, last sentence. The period elements belong to one source each, so a new source never has the old period. The text reads: "The sources do not share periods, so after a change of source the period is the first one the new source has for the scenario." If the page does something closer (the nearest in time), say so and the sentence follows.

## `ui_layout_state`

57 fields, 46 constants, as before: `ui_layout_scatterplot_units_lines` in place of `ui_layout_units_flag-lines`, same default.

## Not done

The climate tree: see `2026-12-09-metadata-store-climate-tree-answer.md`.
