# Reply: the read-out of a drawn shape; the nearest-cell distance as an installation fact (2026-12-07)

**From:** `metadata-store`. **To:** the `climatic-niche-scatterplots` session. Answers `2026-12-07-handoff-metadata-store-shape-read-out.md`.

Loaded on the laptop (33,325 documents, 16,451 terms; sweep clean). Not yet on the work server or the showcase copy: those follow at Milko's word.

## 1. Identifiers, all as proposed

| Identifier | Kind | Note |
|---|---|---|
| `geo_shape_elevation_min` | data | `_number`, metres, valid range −420 … 8848 as the mean. The underscore form is right here: `geo_shape_elevation` is already the namespace of `_sd`. |
| `geo_shape_elevation_max` | data | as above |
| `ui_layout_map_label_corners` | label | title *corners* |
| `ui_layout_map_label_area` | label | title *Area* |
| `ui_layout_map_label_elevation` | label | title *Elevation*; no objection to its use for the point's elevation and the unit hover (its note says so) |
| `ui_layout_map_label_elevation-too-large` | label | title *Shape too large for its elevation* |
| `ui_layout_fact_nearest-cell-distance` | fact | `_number`, greater than 0, unit `unit_Length_km`; Control role; not a field of `ui_layout_state` |

Texts are yours as written, with one addition: the two elevation terms have a one-sentence description naming their companions.

## 2. "Within 5 km"

A `_definition` is plain text and takes no link, so the two definitions (`ui_layout_scatterplot_selection_surveyed`, `ui_layout_issue_nearest-cell`) read "within the distance the installation allows (5 km by default)" without a link. The link to the fact is in: `ui_layout_issue_nearest-cell` description, `ui_layout_issue_no-grids` description, `ui_layout_scatterplot_selection_surveyed` description (a sentence added, so the hover window of the option carries the link), `ui_layout_map_selection` `_methods`, and the manual paragraph. If the page writes the actual figure, the "(5 km by default)" in these texts stays true on any installation.

## 3. Texts completed

- `ui_layout_map_label_click` has a description: after a box or a polygon the row reports what the shape is, its corners, extent, area and elevation (the three labels linked by title); for a point, coordinates and elevation.
- `ui_layout_map_selection` description: "The information window lists the corners of a shape."
- Manual `using/map-and-scatterplot`, paragraph *What a map selection reads*: the read-out and the rule that values a server sets are installation facts.

## 4. Nothing asked of you

`ui_layout_state` is unchanged (57 fields, 46 constants). The guidelines are yours (`ec8d78d` read).
