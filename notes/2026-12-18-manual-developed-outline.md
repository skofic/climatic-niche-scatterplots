# The application's manual: the developed outline (2026-12-18)

The first run asked by Milko's brief (`scrapbook/2026-12-12 Manual.md`): his outline developed into chapters and pages, each with its key, what it will say, the terms it is about and its pictures. **No manual text yet.** Milko corrects this document; then the keys go to `metadata-store` (note A) and the pages are written chapter by chapter in `manual/` (notes B).

## 1. Decisions already taken

- A separate chapter of concepts (Milko, 2026-12-18).
- *Flag reference point* keeps its name; *Coordinates privacy* stays as it is and is described as it is (2026-12-17).
- No detailed use cases bound to particular units, because unit data change. The pictures are the use cases: *Fagus sylvatica*, France, flag at 5 km and / or 0.25 °C, taken on the work server (privacy fixed at *Public*).
- The tutorial is not decided. Nothing in this structure prevents adding it later as a chapter of its own.

## 2. Rules the structure follows

- **Two levels under the root**: chapter, then page; a page cannot have pages. What Milko's outline nests deeper (Map → Map layers → Atlas) becomes headings inside a page; every heading can be linked (`?at=<heading>`).
- **One page per group of controls.** A term's page links back to the manual pages that list the term, and that link points at a page, not at a heading. So a group's page is the place its terms send the reader to.
- **A concept is explained once**, in *Concepts*, and linked from every page that needs it.
- **Every page opens with a picture** of what it is about, cropped to it, and where useful ends with a link that opens the panes in the state of the picture (a `view panes` block). A reader can then try what the page showed.
- The texts say "you", link every interface word to its term (the hover gives the definition), and one paragraph is one line.
- Audience of every page: `explorer` and `consumer`.

## 3. The structure

Keys are `scatterplots` + the path. A chapter's own page (its `index`) is listed first in each table.

### Root: `scatterplots` — *The manual*

What the manual is and who it is for; how it is organised (background, concepts, then the interface pane by pane); how to read it (links to terms open a hover window; a picture's link opens the application in that view); where to start for three kinds of reader (a first visit: *Introduction* and *The interface*; a curator checking units: *Flag reference point*; someone looking for one control: the numbered pictures of *The interface*). Terms: `ui_layout`. No picture.

### Chapter `introduction` — *Introduction*

| Key | Title | What it says | Pictures |
|---|---|---|---|
| `introduction` | Introduction | Two sentences on each page below. | — |
| `introduction.background` | Where the idea comes from | The scientific basis, with references. EU-Forest: where tree species were observed, on a 1 km grid. The European Atlas of Forest Tree Species: presence and suitability maps, and the autoecology diagrams, which are the model of our scatterplots. EU-Trees4F: the present and future distribution of 67 species from observations and climate models, and its climate space figure. FORGENIUS deliverable D4.7: conservation units placed in that climate space to find the units at risk in a future climate. What each study established and what it left open. Written after re-reading the paper, its PDF and D4.7, as the brief asks. | None: the published figures are linked, not reproduced (Milko, 2026-12-18). |
| `introduction.purpose` | What the application is for | The application as a frame into which datasets are plugged: a map and a climate space that show the same places. What was added to the studies: the conservation units as a layer of their own; current climate grids (WorldClim 2.1, CHELSA 2.1) beside the EU-Trees4F predictors; any place on the map read in the climate space. Why this is useful, as general cases: judge a unit's future climate against the species' present niche; find the units at the edge; check a candidate area; check a unit's reference point. What the application does not do: it does not model, it does not predict where a species will be, and it cannot account for adaptation. | One picture of the whole application with *Fagus sylvatica* in France. |

Terms: `ui_layout_map`, `ui_layout_scatterplot` on the purpose page; none on the background page (it is about studies; datasets are linked as datasets).

### Chapter `concepts` — *Concepts*

Four ideas that several pages need. Each page: the idea in plain words, why it matters, where it shows in the interface (links to the pages).

| Key | Title | What it says | Terms |
|---|---|---|---|
| `concepts` | Concepts | One sentence per concept. | — |
| `concepts.surveyed-cells-and-grid-data` | Surveyed cells and grid data | The surveyed cells are the places where forest was inventoried (EU-Forest): the species was looked for there. The climate grid covers every place of the project region, forest or not. The choice when an area of the map is read in the scatterplot: values from places where trees were recorded, or values of the whole area, including places where the species may not grow. What each answer is good for; the limit on the number of grid cells; that the EU-Trees4F predictors have no grid here. This is the page Milko asks to "save a link to". | `ui_layout_scatterplot_selection_cells`, `ui_layout_scatterplot_selection_surveyed`, `ui_layout_scatterplot_selection_grid`, `ui_layout_fact_grid-cells-limit`, `ui_layout_fact_climate-grids` |
| `concepts.reference-point` | The reference point of a unit | A unit is an area; its climate is read at one point chosen by the national curator, the reference point. Why a point: grid data answer at once for any point, so a curator can move the point and see the new values, while a mean over the area must be computed. What can go wrong: a point far from the unit; a point close to the unit but at another elevation, whose climate is found nowhere in the unit. A point inside the unit's area is never flagged by climate (the area's range is read from every grid cell the area touches, the point's cell among them; verified 2026-12-18: none among 3,329 public units at the tightest thresholds), and the page says so. What the application holds per unit: the point's climate, the mean, minimum and maximum over the area, the distance between point and area. The tool as a way for a curator to watch the area the point stands for. | `gcu_loc_climate`, `gcu_loc_climate_area`, `gcu_loc_climate_area_min`, `gcu_loc_climate_area_max`, `gcu_loc_climate_distance`, `gcu_loc_climate_elevation` |
| `concepts.niche-and-future-climate` | The niche stays, the climate moves | The species layer and its envelope are the climate the species lives in today; they are drawn at the reference period and do not move. In a future period the units and the map selection move to their future climate; what leaves the envelope will meet a climate the species does not live in today. A future view is today's places in tomorrow's climate, not a forecast of where the species will be; adaptation is not considered. Scenarios and periods in two sentences, with links to the climate page. | `ui_layout_scatterplot_species_envelope`, `ui_layout_scatterplot_layer_arrows`, `env_climate_scenario`, `env_climate_period` |
| `concepts.restricted-units` | Units with restricted coordinates | Some units' locations may not be published. What a reader without authorisation sees (the count of restricted units, never their place), and that only an authenticated curator sees them. Written to the present behaviour; rewritten when the authentication is decided. | `gcu_loc_coordinates-restriction`, `gcu_loc_coordinates-restriction_level`, `ui_layout_label_restricted-count` |

Pictures: one each, small: the same area as surveyed cells and as grid cells; a flagged unit on the map with its line; a unit's arrow leaving the envelope. None for restricted units.

### Page `interface` — *The interface at a glance* (a page directly under the root)

The eagle's flight: three parts (the common pane, the map, the scatterplot) and what each is for; what is shared (species, country and unit, the units, the selection, the flags) and what belongs to one pane; how the two panes answer each other (draw on the map → read in the plot; select in the plot → see on the map). Then **the three numbered pictures**, one per pane: a screenshot with numbers on the groups of controls and, under it, a numbered list in which each line names the group and links to its page. Terms: `ui_layout`, `ui_layout_state`.

### Chapter `common` — *The common pane*

| Key | Title | What it says | Terms |
|---|---|---|---|
| `common` | The common pane | What the pane governs in both panes; its three rows. Picture: the pane, rows named. | `ui_layout_units` |
| `common.search` | Species, country and unit | The one search box: what you can type, the browse button, the chips of what was chosen and how to remove one. The effect on the map (units shown, layers of the species) and on the scatterplot (species layer, units). The counts beside it: units, restricted, flagged, and what each tells. A chosen unit is a highlight, not a filter. | `ui_layout_input_search`, `ui_layout_input_search_browse`, `species`, `gcu_id_country`, `gcu_id_number`, `ui_layout_label_units-count`, `ui_layout_label_restricted-count`, `ui_layout_label_flagged-count` |
| `common.selected-units` | Selected units | Building a collection of units: clicking them on the map (by where they are), in the scatterplot (by their climate), or through the search box. The count; the three ways of showing (all, only the selected, all but the selected); *Clear*. Why: to follow a few units through periods and settings. | `ui_layout_units_selection`, `ui_layout_units_mode`, `ui_layout_label_selected-count`, `ui_layout_label_clear` |
| `common.flag-reference-point` | Flag reference point | Short recall of the concept (link). The three thresholds: distance, temperature, precipitation; each can be off; what is compared with what (the point against the minimum and maximum of the area). How a flagged unit looks on the map (red point; a line from the area to the point when the distance flags) and in the scatterplot (dashed ring; a thin line to the mean climate of the area). The two typical cases: the point far away, the point beside the unit at another elevation; why a point inside the unit is never flagged by climate. How a curator uses it to frame a unit's climate. The warning marks and what their windows say. | `ui_layout_label_flag-climate`, `gcu_loc_climate_flag`, `gcu_loc_climate_flag_distance`, `gcu_loc_climate_flag_temperature`, `gcu_loc_climate_flag_precipitation`, `ui_layout_label_flagged`, `ui_layout_scatterplot_units_lines` |
| `common.page` | Page | *Coordinates privacy*: one paragraph and a link to the concept. *Panes* and *Windows*: the arrangements, and why give a pane its own window. *Reset all*: back to the settings the application opens with; what the browser remembers between visits and what it never remembers. | `ui_layout_label_page`, `ui_layout_label_coordinates-privacy`, `ui_layout_mode`, `ui_layout_map_placement`, `ui_layout_label_reset-all` |

Pictures: one per page; for the flag, a pair (map and scatterplot) of the same flagged units in France.

### Chapter `map` — *The map*

| Key | Title | What it says | Terms |
|---|---|---|---|
| `map` | The map | What the map can show: the units; presence and suitability from the Atlas; EU-Trees4F current and future suitability; the species' range outline; the project region; your drawing. What it shares with the scatterplot. | `ui_layout_map` |
| `map.marks` | The round marks | Information (what the status window lists); interaction hints; *Reset view* (frames the units shown, else Europe; why that is the useful place to return to); *Map layers* (opens the settings, link to their page); *Hide layers* (reveals the base map at once; the slider in *Base map* does it gradually). | `ui_layout_map_label_hints`, `ui_layout_label_reset`, `ui_layout_map_layers-hidden`, `ui_layout_map_view` |
| `map.legends` | The legends | A legend entry is a switch: click it and the layer is drawn, if the species has it. Which entries are switches and which only explain a symbol. What each layer means, in a paragraph each with its source: presence, suitability, EU-Trees4F current and future, chorology, units, flagged reference point. Why some are missing for some species. | `ui_layout_map_layer`, `ui_layout_map_layer_rpp`, `ui_layout_map_layer_mhs`, `ui_layout_map_layer_t4-current`, `ui_layout_map_layer_t4-future`, `ui_layout_map_layer_chorology`, `ui_layout_map_layer_units`, `ui_layout_map_label_available-layers` |
| `map.base-map` | Base map | The five base maps, what each shows, where it comes from and when to choose it: country boundaries, hillshade, OpenStreetMap grey and colour, OpenTopoMap. The *Layers opacity* slider: fades everything above the base map together, the gradual alternative to *Hide layers*. | `ui_layout_map_layer_base`, `ui_layout_map_layers-opacity` |
| `map.draw` | Draw | Point, box, polygon; how each is drawn and removed. What the scatterplot shows for it (the map selection layer), with a link to *Surveyed cells and grid data*. General cases: a candidate area for a new unit; the surroundings of a unit; one place. *Clear* removes the drawing from the map and the layer from the scatterplot. Limits: too large an area, outside the region. | `ui_layout_map_draw-mode`, `ui_layout_map_selection`, `ui_layout_map_label_clear` |
| `map.layers` | Map layers | The settings behind the mark. The three rows and what each governs; rows are dragged up and down, the blocks inside a row left and right; the first is at the back. Headings: **Atlas** (presence and suitability, opacity, and how their order changes what you see); **EU-Trees4F** (current and future; scenario, period, potential climate or natural dispersal, each explained); **Outlines and units** (project region as the limit of the data, chorology, units: the switch hides whichever units the common pane shows). | `ui_layout_map_layer_order`, `ui_layout_map_label_atlas`, `ui_layout_map_label_eu-trees4f`, `ui_layout_map_label_overlays`, the opacity terms, `ui_layout_map_layer_t4-future_period`, `ui_layout_map_layer_t4-future_scenario`, `ui_layout_scatterplot_view_classes_variant`, `ui_layout_map_layer_region` |
| `map.download` | Download | The mark at the top right; the map as a picture at one, two or four times its size; what the figure contains (the map as you see it, the legend, a caption, the credits); the base map is enlarged, not sharper. | `ui_layout_label_download`, `ui_layout_download-format` |
| `map.footer` | The footer | The principle: the left says what the map is showing and holds, the right says what you last pointed at or clicked. What a click on the map reports (place, elevation, layer values) and the hover window of a unit (read only). | `ui_layout_map_label_click`, `ui_layout_map_label_elevation` |

Pictures: one per page, cropped; `map.layers` two (the same view with Atlas presence above, then suitability above); `map.legends` one per layer kind where a small picture explains better than words.

### Chapter `scatterplot` — *The scatterplot*

| Key | Title | What it says | Terms |
|---|---|---|---|
| `scatterplot` | The scatterplot | How to read it: one mark is one place, put where its two climate values meet; a cloud is a climate. The four layers as four questions (what climate do Europe's surveyed forests have; where in it does the species live; where is my area; where are the units, and where are they going). The groups of controls in one sentence each, with links: *Climate*, *Axes*, *View*, *Plot layers*. | `ui_layout_scatterplot`, `ui_layout_scatterplot_layer` |
| `scatterplot.marks` | The round marks | As on the map, saying only what differs: the status window lists the climate and the counts; *Reset view* undoes the zoom (a double click too); *Plot layers* opens the settings. | `ui_layout_scatterplot_label_hints`, `ui_layout_label_reset`, `ui_layout_scatterplot_zoom` |
| `scatterplot.legends` | The legends | The legend follows *View*: with *Layers*, the four layers; with *Suitability classes*, stable, decolonised and newly suitable in place of the species layer. Which entries are switches. The words *present* and *future* in an entry and what they tell. | `ui_layout_scatterplot_base`, `ui_layout_scatterplot_species`, `ui_layout_scatterplot_selection`, `ui_layout_scatterplot_units`, `ui_layout_scatterplot_view_classes_legend` |
| `scatterplot.climate` | Climate | The three sources (EU-Trees4F predictors at about 10 km; WorldClim 2.1 and CHELSA 2.1 at about 1 km), their reference periods, scenarios and future periods, in a table; that the sources differ (CHELSA wetter) and that a comparison across sources is not a change in time. What changing the period moves and what it leaves (link to the concept). The warning marks. | `ui_layout_scatterplot_label_climate`, `ui_layout_label_source`, `env_climate_scenario`, `env_climate_period` |
| `scatterplot.axes` | Axes | The indicators, what each measures; the suggested pairs and why they are paired (annual, summer, continentality and winter, cold and radiation, seasonality); that a source may lack an indicator. *Cursor*: the values under the pointer. | `ui_layout_scatterplot_label_axes`, `ui_layout_scatterplot_X`, `ui_layout_scatterplot_Y`, `ui_layout_scatterplot_cursor` |
| `scatterplot.view` | View and suitability classes | EU-Trees4F only. What the classes are (the published current and future binary maps compared cell by cell): stable, decolonised, newly suitable. The controls one by one: potential climate or natural dispersal; cells at their present or future position; the bin of the arrows and its minimum; what the thin arrows and the thick arrow show. That the base layer here shows each cell at both climates. | `ui_layout_scatterplot_view`, `ui_layout_scatterplot_view_classes`, `…_variant`, `…_position`, `…_bin`, `…_bin_min` |
| `scatterplot.layers` | Plot layers | The settings behind the mark; rows are dragged to change the order of the layers. The common logic: drawing as points, hexagons or hidden, with an opacity; when hexagons help (many places on few distinct values). Headings: **Base layer** (what it is; *Present climate* or *Selected period climate* and what each lets you see); **Species layer** (the envelope); **Map selection layer** (cells: link to the concept; moves with the climate); **Units layer** (shift arrows: per cell or grouped, the thick mean arrow, fading with the number of units; lines to the area's mean climate); **Shared settings** (hexagon size). | `ui_layout_scatterplot_layer_order`, the `_mode` and `_opacity` terms of the four layers, `ui_layout_scatterplot_base_position`, `ui_layout_scatterplot_species_envelope`, `ui_layout_scatterplot_selection_cells`, `ui_layout_scatterplot_layer_arrows`, `ui_layout_scatterplot_units_lines`, `ui_layout_scatterplot_layer_radius` |
| `scatterplot.download` | Download | As for the map, saying what differs: a vector drawing (SVG) for editing and print, or a picture; what the figure contains (plot, axes, legend, caption with species, source, scenario and period). | `ui_layout_label_download`, `ui_layout_download-format_svg` |

The scatterplot has no footer of its own; the hover window of a unit and the notes under the plot (selection outside the axes, too large) are described in `scatterplot.layers` and `map.draw`.

Pictures: one per page; `scatterplot.climate` a pair (reference period, then 2051–2080 under RCP 8.5, same units); `scatterplot.view` one of the classes with arrows; `scatterplot.layers` points beside hexagons.

## 4. Count

Seven parts, 31 pages (root, 3 introduction, 5 concepts, 1 interface, 5 common, 8 map, 8 scatterplot), about 40 pictures.

## 5. Pictures: how they are made

- On the work server, at one window size for whole-pane pictures; cropped to the subject otherwise; PNG, under 1 MB.
- Numbers on the three reference pictures are drawn on the image; the list under each picture carries the links.
- The headless browser used for checks does not paint the map's Atlas and EU-Trees4F layers. A visible browser is tried first; failing that, Milko receives a list of exact views (each as a link that opens the panes in that state) to capture.
- Pictures are taken last in each chapter, after the text is agreed, so that a change of text does not cost pictures.

## 6. Collaboration with `metadata-store`

- **Note A (after Milko's corrections to this outline):** the list of keys and titles, to be agreed once; the existing page `scatterplots.map-and-scatterplot` is removed from this manual, its users' account absorbed by the new pages, its part on how the panes are built from terms offered back to the reference manual; the correction to the text of `ui_layout_scatterplot_layer_arrows` (arrows are grouped for large selections, a thick arrow gives the mean shift, the units' arrows fade with their number).
- **Notes B, one per chapter**, in the order of section 3: the commit, the pages new or changed, their pictures, and any sentence proposed for a term's text (for example a link from a term's description to a section of the manual).
- **Replies:** its checks; corrections to identifiers or links, which are applied to the working copy here.
- This session writes files in `manual/` only; it never writes to the dictionary or the manual collection. The servers receive a chapter at Milko's word.
- **New terms:** none foreseen. A help mark in the panes that opens the manual would need one; proposed for after the manual exists.

## 7. Answered by Milko (2026-12-18)

1. **Order of writing:** the interface chapters first (common pane, map, scatterplot), then the concepts, then the interface page with the numbered pictures, the introduction and the root page last.
2. **Download:** two short pages, one per pane, as in section 3.
3. **Published figures:** linked, not reproduced.
