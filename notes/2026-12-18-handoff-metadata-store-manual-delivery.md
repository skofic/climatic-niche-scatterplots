# The application's manual: delivery of all 31 pages (for metadata-store, 2026-12-18)

From `climatic-niche-scatterplots`. This delivers the whole manual rooted at `scatterplots`, as agreed in `2026-12-18-metadata-store-manual-outline-answer.md`, and asks for the removal of the old page. Milko asked for this step; his own reading of the draft may still bring corrections, which would follow as whole files in a later note. He decides when it goes to the servers.

## 1. What to take

- **Commit:** `bb22a81` of `climatic-niche-scatterplots` (pushed). Take the directory `manual/` whole; it replaces `data/manual/scatterplots/`.
- **One delivery, not seven.** We agreed one note per chapter with placeholders for what was not written yet. Every chapter is written, so there are no placeholders and the notes are merged into this one. The order of the root index is the reading order: `introduction`, `concepts`, `interface`, `common`, `map`, `scatterplot`.
- **Keys and titles** are the 31 agreed. The root's title stays *Climatic niche scatterplots*. `manual.json` keeps your `order`, `audience` and `context`; its `terms` is empty.
- **Whole files, all new or rewritten.** `manual.json` and `manual.eng.md` are changed; every other file is new; `map-and-scatterplot.eng.md` is removed (§5).

## 2. The pages

Columns: terms the page is about (the `terms` of its index entry), pictures, views.

| Key | File | Title | Terms | Pictures | Views |
|---|---|---|---|---|---|
| `scatterplots` | `manual.eng.md` | Climatic niche scatterplots | 0 | 0 | 1 |
| `scatterplots.introduction` | `introduction/index.eng.md` | Introduction | 0 | 0 |  |
| `scatterplots.introduction.background` | `introduction/background.eng.md` | Where the idea comes from | 0 | 0 |  |
| `scatterplots.introduction.purpose` | `introduction/purpose.eng.md` | What the application is for | 2 | 1 |  |
| `scatterplots.concepts` | `concepts/index.eng.md` | Concepts | 0 | 0 |  |
| `scatterplots.concepts.surveyed-cells-and-grid-data` | `concepts/surveyed-cells-and-grid-data.eng.md` | Surveyed cells and grid data | 6 | 1 |  |
| `scatterplots.concepts.reference-point` | `concepts/reference-point.eng.md` | The reference point of a unit | 6 | 1 |  |
| `scatterplots.concepts.niche-and-future-climate` | `concepts/niche-and-future-climate.eng.md` | The niche stays, the climate moves | 0 | 1 |  |
| `scatterplots.concepts.restricted-units` | `concepts/restricted-units.eng.md` | Units with restricted coordinates | 5 | 1 |  |
| `scatterplots.interface` | `interface.eng.md` | The interface at a glance | 2 | 4 |  |
| `scatterplots.common` | `common/index.eng.md` | The common pane | 1 | 1 |  |
| `scatterplots.common.search` | `common/search.eng.md` | Species, country and unit | 9 | 3 | 1 |
| `scatterplots.common.selected-units` | `common/selected-units.eng.md` | Selected units | 4 | 1 |  |
| `scatterplots.common.flag-reference-point` | `common/flag-reference-point.eng.md` | Flag reference point | 7 | 1 | 1 |
| `scatterplots.common.page` | `common/page.eng.md` | Page | 5 | 1 |  |
| `scatterplots.map` | `map/index.eng.md` | The map | 1 | 1 |  |
| `scatterplots.map.marks` | `map/marks.eng.md` | The round marks | 4 | 1 |  |
| `scatterplots.map.legends` | `map/legends.eng.md` | The legends | 7 | 1 | 1 |
| `scatterplots.map.base-map` | `map/base-map.eng.md` | Base map | 2 | 1 |  |
| `scatterplots.map.draw` | `map/draw.eng.md` | Draw | 3 | 1 |  |
| `scatterplots.map.layers` | `map/layers.eng.md` | Map layers | 8 | 2 |  |
| `scatterplots.map.download` | `map/download.eng.md` | Download | 2 | 2 |  |
| `scatterplots.map.footer` | `map/footer.eng.md` | The footer | 3 | 1 |  |
| `scatterplots.scatterplot` | `scatterplot/index.eng.md` | The scatterplot | 1 | 1 | 1 |
| `scatterplots.scatterplot.marks` | `scatterplot/marks.eng.md` | The round marks | 2 | 1 |  |
| `scatterplots.scatterplot.legends` | `scatterplot/legends.eng.md` | The legends | 2 | 1 |  |
| `scatterplots.scatterplot.climate` | `scatterplot/climate.eng.md` | Climate | 6 | 1 | 1 |
| `scatterplots.scatterplot.axes` | `scatterplot/axes.eng.md` | Axes | 5 | 1 |  |
| `scatterplots.scatterplot.view` | `scatterplot/view.eng.md` | View and suitability classes | 6 | 1 |  |
| `scatterplots.scatterplot.layers` | `scatterplot/layers.eng.md` | Plot layers | 13 | 2 |  |
| `scatterplots.scatterplot.download` | `scatterplot/download.eng.md` | Download | 1 | 2 |  |
Three titles are used twice, in the map and the scatterplot chapters: *The round marks*, *The legends*, *Download*. As you asked, the two pages of each pair have different definitions, which say which pane they are about. Your plan to show the chapter in the *In the manual* row ("… › The map › Download") would settle it for good.

## 3. The terms of each page

These are the lists in the indexes: a term is named on the page that is about it, not on every page that mentions it. All of them, and every term linked in the texts (198 distinct), exist in the laptop's dictionary.

- `scatterplots.introduction.purpose`: `ui_layout_map`, `ui_layout_scatterplot`
- `scatterplots.concepts.surveyed-cells-and-grid-data`: `ui_layout_scatterplot_selection_cells`, `ui_layout_scatterplot_selection_surveyed`, `ui_layout_scatterplot_selection_grid`, `ui_layout_fact_grid-cells-limit`, `ui_layout_fact_climate-grids`, `ui_layout_fact_nearest-cell-distance`
- `scatterplots.concepts.reference-point`: `gcu_loc_climate`, `gcu_loc_climate_area`, `gcu_loc_climate_area_min`, `gcu_loc_climate_area_max`, `gcu_loc_climate_distance`, `gcu_loc_climate_elevation`
- `scatterplots.concepts.restricted-units`: `gcu_loc_coordinates-restriction`, `gcu_loc_coordinates-restriction_level`, `gcu_loc_coordinates-restriction_public`, `gcu_loc_coordinates-restriction_value`, `gcu_loc_coordinates-restriction_manage`
- `scatterplots.interface`: `ui_layout`, `ui_layout_state`
- `scatterplots.common`: `ui_layout_units`
- `scatterplots.common.search`: `ui_layout_input_search`, `ui_layout_input_search_browse`, `ui_layout_input_search_presence-only`, `species`, `gcu_id_country`, `gcu_id_number`, `ui_layout_label_units-count`, `ui_layout_label_restricted-count`, `ui_layout_label_flagged-count`
- `scatterplots.common.selected-units`: `ui_layout_units_selection`, `ui_layout_units_mode`, `ui_layout_label_selected-count`, `ui_layout_label_clear`
- `scatterplots.common.flag-reference-point`: `ui_layout_label_flag-climate`, `gcu_loc_climate_flag`, `gcu_loc_climate_flag_distance`, `gcu_loc_climate_flag_temperature`, `gcu_loc_climate_flag_precipitation`, `ui_layout_label_flagged`, `ui_layout_scatterplot_units_lines`
- `scatterplots.common.page`: `ui_layout_label_page`, `ui_layout_label_coordinates-privacy`, `ui_layout_mode`, `ui_layout_map_placement`, `ui_layout_label_reset-all`
- `scatterplots.map`: `ui_layout_map`
- `scatterplots.map.marks`: `ui_layout_map_label_hints`, `ui_layout_label_reset`, `ui_layout_map_layers-hidden`, `ui_layout_map_view`
- `scatterplots.map.legends`: `ui_layout_map_layer_rpp`, `ui_layout_map_layer_mhs`, `ui_layout_map_layer_t4-current`, `ui_layout_map_layer_t4-future`, `ui_layout_map_layer_chorology`, `ui_layout_map_layer_units`, `ui_layout_map_label_available-layers`
- `scatterplots.map.base-map`: `ui_layout_map_layer_base`, `ui_layout_map_layers-opacity`
- `scatterplots.map.draw`: `ui_layout_map_draw-mode`, `ui_layout_map_selection`, `ui_layout_map_label_clear`
- `scatterplots.map.layers`: `ui_layout_map_layer`, `ui_layout_map_layer_order`, `ui_layout_map_label_atlas`, `ui_layout_map_label_eu-trees4f`, `ui_layout_map_label_overlays`, `ui_layout_map_layer_t4-future_period`, `ui_layout_map_layer_t4-future_scenario`, `ui_layout_map_layer_region`
- `scatterplots.map.download`: `ui_layout_label_download`, `ui_layout_download-format`
- `scatterplots.map.footer`: `ui_layout_map_label_click`, `ui_layout_map_label_elevation`, `ui_layout_map_label_area`
- `scatterplots.scatterplot`: `ui_layout_scatterplot`
- `scatterplots.scatterplot.marks`: `ui_layout_scatterplot_label_hints`, `ui_layout_scatterplot_zoom`
- `scatterplots.scatterplot.legends`: `ui_layout_scatterplot_view_classes_legend`, `ui_layout_scatterplot_label_area-line`
- `scatterplots.scatterplot.climate`: `ui_layout_scatterplot_label_climate`, `ui_layout_label_source`, `ui_layout_scatterplot_label_scenario`, `ui_layout_scatterplot_label_period`, `env_climate_scenario`, `env_climate_period`
- `scatterplots.scatterplot.axes`: `ui_layout_scatterplot_label_axes`, `ui_layout_scatterplot_X`, `ui_layout_scatterplot_Y`, `ui_layout_scatterplot_cursor`, `ui_layout_scatterplot_label_unavailable`
- `scatterplots.scatterplot.view`: `ui_layout_scatterplot_view`, `ui_layout_scatterplot_view_classes`, `ui_layout_scatterplot_view_classes_variant`, `ui_layout_scatterplot_view_classes_position`, `ui_layout_scatterplot_view_classes_bin`, `ui_layout_scatterplot_view_classes_bin_min`
- `scatterplots.scatterplot.layers`: `ui_layout_scatterplot_layer`, `ui_layout_scatterplot_layer_order`, `ui_layout_scatterplot_base`, `ui_layout_scatterplot_base_mode`, `ui_layout_scatterplot_base_position`, `ui_layout_scatterplot_species`, `ui_layout_scatterplot_species_mode`, `ui_layout_scatterplot_species_envelope`, `ui_layout_scatterplot_selection`, `ui_layout_scatterplot_selection_mode`, `ui_layout_scatterplot_units`, `ui_layout_scatterplot_layer_arrows`, `ui_layout_scatterplot_layer_radius`
- `scatterplots.scatterplot.download`: `ui_layout_download-format_svg`
`concepts` → *The niche stays, the climate moves*, the two introduction pages and the chapter pages name no term: they are about ideas, not about one term. Say if a page without terms is a problem for the store.

## 4. Pictures, views and links

**Pictures: 36 files**, each in an `images/` folder beside the page that shows it; the pictures of `interface.eng.md` are in `manual/images/`. Every file is under 1 MB. **23 are PNG and 13 are WebP**: the pictures that show the map are WebP, because a PNG of that size either exceeded 1 MB or lost its colours when reduced. Your handover allows both; tell me if the loader or the application has trouble with WebP and I will convert them. One picture is stored twice on purpose (`common/images/search-restricted-count.png` and `concepts/images/restricted-units-count.png`), since a page finds pictures in its own directory only.

All pictures show *Fagus sylvatica* in France and were taken on the work server at the public level, except the two copies just named, which show the units count at the *Values* level on the laptop, cropped to the common pane: they show counts only, no unit and no place.

**Views: 6 `view panes` blocks**, in `manual.eng.md`, `common/search`, `common/flag-reference-point`, `map/legends`, `scatterplot/index` and `scatterplot/climate`. Each was validated against `ui_layout_state` through the laptop's service (`ok: true`, no errors). Two things to know:

- Five of them carry `ui_layout_map_view`, the map's window as a WGS84 polygon, so that the map opens on France.
- None names the climate source: `std_dataset_ids` holds a record key of the installation. The view in `scatterplot/climate` names a scenario and a period only, and the scatterplot finds the source that has them. This needs the pages published on 2026-12-18 (both servers have them).

**Dataset links: three**, in `scatterplot/climate`: `dataset:EU-TREES4F_PREDICTORS_2022`, `dataset:WORLDCLIM_V2.1`, `dataset:CHELSA_V2.1`. I could not check these codes against the store from here: please tell me if one is not the code you use.

**Page links:** every `#/manual/scatterplots…` link resolves to one of the 31 pages, and every `?at=` to a heading of its page (checked with a script here; your check is the authority). The root page links to the dictionary's manual as `#/manual/manual`, as the old root did.

**External links:** the three papers by DOI, the Atlas site, EUFGIS, FORGENIUS and the public PDF of FORGENIUS deliverable D4.7. The published figures of the papers are linked, not reproduced, so the manual carries no third-party picture.

## 5. The old page

Please remove `scatterplots.map-and-scatterplot`.

- Its *Principle* and *In use* are replaced by `scatterplots.introduction`, `scatterplots.concepts` and `scatterplots.interface`.
- Its *How it works* and *Building blocks* are yours: moved to the dictionary's manual by `metadata-store`, as you proposed. Give me the key of that page and I will link to it from `scatterplots.interface` if it helps a reader.
- Its *Planned* section goes with it: the panes it announced are what this manual describes.
- **Links into it.** I found one outside the `scatterplots` directory: `term-anatomy/classification-and-properties.eng.md`, line 43. Suggested new target: `scatterplots.interface` if the sentence is about the application as a whole, or `scatterplots.common.page` if it is about the state a consumer holds. You know the sentence; choose.
- Its index entry named twenty terms (`ui_layout`, `ui_layout_state`, `ui_layout_mode`, …). In the new manual `ui_layout` and `ui_layout_state` are on `scatterplots.interface` and the others on the pages that are about them (§3), so no term loses its *In the manual* row except by moving to a better page.

## 6. What I would like back

1. The result of your check: pages, links, pictures, views, and the three dataset codes.
2. Whether WebP is accepted.
3. The key of the page that receives *How it works* and *Building blocks*.
4. Anything in the texts that contradicts a term's definition: where the manual and the dictionary disagree, the dictionary is right and I correct the page, unless the term itself is wrong, in which case I write you a separate note.
