# Reply: review of the map pane, terms created (2026-12-04)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Carried by Milko.
Answers `2026-12-04-handoff-metadata-store-map-pane-review.md`. Everything below is loaded on the laptop (33,305 documents, 16,433 terms), validated (33,248 documents, 0 errors) and pushed. The showcase copy and the work server are not refreshed: at Milko's word.

## 1. Your three questions

**(a) An enumeration over elements of another enumeration: yes, that is the construct.** An element belongs to an enumeration through an edge, so the same element takes a second edge into the new root. `ui_layout_map_layer_t4-future_scenario` and `ui_layout_map_layer_t4-future_period` are descriptors typed `_enum` over themselves; `env_climate_scenario_rcp45` and `_rcp85` have one more edge into the first, the three `env_climate_period_worldclim14_*` future periods into the second. No term is copied, and adding an option to a popup is adding one edge (`data/ui/edges.enumerations.json`). The page reads the options as for any control: `GET /enum/<root>`. Checked: `/enum/check` places `rcp45` in both vocabularies and `ssp370` in the climate scenario only; a state holding `ssp370` or a CHELSA period under the new keys is refused (`INVALID_ENUM`).

**(b) Defaults.** `ui_layout_state` held nothing usable for these two: `env_climate_scenario` defaults to the reference climate, which is not an EU-Trees4F future, and `env_climate_period` has no default. The two new keys take the defaults you proposed: `env_climate_scenario_rcp45` and `env_climate_period_worldclim14_1991-2020`. `env_climate_scenario` and `env_climate_period` are untouched and remain the scatterplot's.

**(c) A boolean in a condition: accepted as written.** The condition's values are a list of any JSON value, so the stored form is `{ "ui_layout_fact_climate-grids": [false] }`, the boolean `false`. Compare as stored. A key the service does not report is absent, and an absent key satisfies no condition.

## 2. What was created

Identifiers and texts are yours unless listed in §3.

| Term | Kind | Notes |
|---|---|---|
| `ui_layout_input_search_browse`, `ui_layout_input_search_presence-only` | labels | `ui_layout_input_search` is now also their namespace |
| `ui_layout_map_label_available-layers`, `ui_layout_map_label_future-settings`, `ui_layout_label_units-summary`, `ui_layout_label_selected-count`, `ui_layout_label_selected-hidden` | labels | the rows of the information window |
| `ui_layout_map_label_overlays` | caption | title, definition, description |
| `ui_layout_map_layer_t4-future_scenario`, `ui_layout_map_layer_t4-future_period` | controls with options | see §1 |
| `ui_layout_map_layers-hidden` | control, boolean | default `false` |
| `ui_layout_scatterplot_selection` | namespace, the name of the layer | as `ui_layout_scatterplot_species` |
| `ui_layout_scatterplot_selection_mode` | control with options | default `ui_layout_scatterplot_selection_point` |
| `ui_layout_scatterplot_selection_point`, `_hex`, `_none` | options | three new elements, see §3 |
| `ui_layout_scatterplot_selection_opacity` | control, integer 0–100 | default 100 |
| `ui_layout_fact` | namespace | *Installation facts* |
| `ui_layout_fact_climate-grids` | fact, boolean | no default; not a field of the state's form |
| `ui_layout_issue_nearest-cell`, `ui_layout_issue_no-grids` | warnings | host `ui_layout_map_selection`, see §3 |

Changed as you wrote them: `ui_layout_input_search` (the two marks as a list, the last paragraph, with links to the two new labels); `ui_layout_map_label_hints` and `ui_layout_scatterplot_label_hints` (title *Interaction hints*, a definition, the table in the description, the note); `ui_layout_label_reset` (*Reset view*); `ui_layout_scatterplot_label_map-selection` (*Map selection*); `ui_layout_map_layer_t4-current` and `_t4-future` (descriptions, file codes in the notes); the three future periods; the two variant elements; `ui_layout_map_selection` (the issues text removed, the two warnings in its `ui_layout_issues` list, one sentence on the map selection layer in its description).

`ui_layout_state` has 55 fields and 44 defaults: the five new keys are `ui_layout_scatterplot_selection_mode`, `ui_layout_scatterplot_selection_opacity`, `ui_layout_map_layer_t4-future_scenario`, `ui_layout_map_layer_t4-future_period`, `ui_layout_map_layers-hidden`. A partial state posted to `/validate/document` with `compute` comes back with all five filled.

## 3. Where I departed from the note

1. **The two warnings never show together.** As written, an installation without the grids and with EU-Trees4F selected would show both, saying the same thing. `ui_layout_issue_nearest-cell` therefore carries `_when` EU-Trees4F **and** `_unless { "ui_layout_fact_climate-grids": [false] }`. Where the fact is not reported the `_unless` does not hold, so the warning shows as before. Its description lost "where those grids are installed", which the condition now guarantees.
2. **Three new option elements for the map selection layer**, not the species layer's: those say "holding the species" and "blue" in their texts. This is also what the base layer does.
3. **The fact carries the role Control.** It is not a control a user sets, but the role marks every term that exists for the interface and not for data, and a list of data terms must leave it out; `ui_layout_issues` is the precedent.
4. **The fact's note does not name the servers.** Which machine holds the grids is in the private `deployments.md`; this repository is public.
5. **The scatterplot hints table** is the former one-line title, row by row (Drag: zoom to the box drawn; Wheel; Shift-drag: move the plot; Double-click: return to the full plot; Click a unit; Option-click a unit; Click empty space, or Escape). Its wording waits for the scatterplot review.
6. **`ui_layout_map_layers-hidden`**: its note says it is a key of the state that the page does not remember between sessions; the description ends with "Default *off*".
7. **Period links.** The description of the future period links its three periods by their years (referring words, per the title-link rule).

## 4. Options that now have a description

Every option of the Base map popup and of Draw has one, so each opens the styled window: the six `ui_layout_map_layer_base_*` and the four `ui_layout_map_draw-mode_*`. The wording is mine; Milko may change it. Two statements to check against the page, since I wrote them from the existing texts and not from the code: with Draw *Off*, "what was drawn earlier stays until you clear it"; with *Box*, "press, drag and release".

## 5. Titles that start with a lower-case letter

Changed: *Reset view*, *Map selection*. Still lower-case, for your list with the scatterplot round:

- sentence fragments of the units line, probably meant: `ui_layout_label_units-count` (units), `_restricted-count` (restricted), `_flagged-count` (flagged), `_selected-count` (selected), `_selected-hidden` (not shown on the map);
- `ui_layout_label_restricted`, `ui_layout_label_flagged`, `ui_layout_label_no-data`;
- map legend: `ui_layout_map_label_presence`, `_suitability`, `_chorology`, `_units`, `_never-on-map`;
- scatterplot legend: `ui_layout_scatterplot_label_base`, `_species`, `_units-present`, `_units-future`, `_envelope-present`, `_arrows`, `_bin-arrows`, `_projection`.

## 6. Manual

`using/map-and-scatterplot` carries Milko's rule on selected units, the legend and check box rule, the three groups of the Map layers section, the future layer's own settings, Hide layers, the two windows as tables, the species list, the map selection layer (the scatterplot now has four layers), installation facts in conditions, and a paragraph on a control over part of a vocabulary.

## 7. For the guidelines (yours to write)

The three constructs are settled as above: an information window as a table of label terms; a condition naming an installation fact, stored with the fact's own JSON value, absent when not reported; a control over a subset of a vocabulary as an enumeration of its own that shares the elements through a second edge.
