# Phase 3 — Display Plan

Date: 2026-10-31. Status: **in progress.** Questions 3 and 4 answered by measurement (section 2);
candidates in section 3; examples built (section 4). **The map pane is settled on the OpenLayers
example** ("now it is perfect", Milko, 2026-10-31): base maps, species-driven layers, live faceted unit
search, per-layer transparency, click read-out. **Next session: the scatterplot** — what the interface
shows, with the same search pane — and the context for the Serve Plan. Pending for the units: the
reference-point distance flag (threshold 5 km unless Milko prefers another).

## 0. What the display must do (from the brief and the Phase 1–2 decisions)

**Scatterplot pane.** The Atlas autoecology diagram with a third layer: grey = all 250 569 EU-Forest
cells, blue = the species' cells (up to 75 720), on top the species' gene conservation units (up to
664 for *Picea abies*, 3 669 in all). Five indicator pairs. Three climate sources, each with a present
period and future periods (EU-Trees4F × 2 RCPs, CHELSA and WorldClim × 1 scenario). **The future is
the core view**: a unit, or the whole species cloud, shown in the climate of a later period, so that
units at the edge of their species' climate can be found. Users must zoom into regions of the plot.
A location clicked on the map must appear as a point in the scatterplot. Restricted units appear in
the scatterplot but never on the map.

**Map pane.** Per species: the Atlas relative probability of presence (default, 1 km), the Atlas
maximum habitat suitability (1 km), EU-Trees4F suitability (10 km, current and three future periods ×
two RCPs, probability or binary, potential / realised / dispersal / land-use variants), the chorology
polygons as range outline, and the units on top (polygons where they exist and are unrestricted,
points otherwise). Users must navigate the map.

**Both panes** must work stand-alone and embedded in a TYPO3 page (Phase 4), which argues for plain
web components with no framework lock-in and for data served by our own Foxx service in GeoService.

## 1. The data to display, as it is stored

| Layer | Source | Size |
|---|---|---|
| base | `ScatterOccurrences`, one pair of values per cell per source and period | 250 569 points |
| species | the same, filtered by `species_list` (persistent array index) | 35 795 (beech) … 73 987 (Scots pine) |
| units | `ScatterUnits`, filtered by species | 530 (beech) … 664 (spruce) |
| map rasters | `ScatterMaps` → COG files on disk | Atlas 19–25 MB per layer with overviews; EU-Trees4F 0.1 MB |
| range outline | chorology GeoJSON | ≤ 0.1 MB per taxon |
| clicked location | `WorldClim` / `Chelsa` cell by geo index | 1 document |

## 2. Questions 3 and 4 — on the fly, or static? (measured 2026-10-31, laptop ArangoDB 3.12)

| Query | Rows | Time | JSON |
|---|---|---|---|
| base pair, WorldClim present | 247 881 | 0.9 s | 2.7 MB |
| base pair, CHELSA 2071–2100 | 248 836 | 0.8 s | 3.3 MB |
| species pair, beech | 35 795 | 0.14 s | 0.4 MB |
| species pair, Scots pine | 73 987 | 0.31 s | 0.8 MB |
| units pair, beech, present + 2071–2100 | 530 | 5 ms | 20 KB |
| base binned 0.5 °C × 50 mm (density) | 1 487 | 0.47 s | 20 KB |
| species binned, beech | 593 | 0.14 s | 10 KB |
| base rounded 0.1 °C / 1 mm, unique (the v1 idea) | 102 898 | 0.6 s | 1.2 MB |
| climate at a clicked point (geo index over 26 M cells) | 1 | 19 ms | — |
| species table, map manifest for a species | 271 / 40 | 2 ms | — |

**Answer.** Everything is feasible on the fly; the only query that is too slow and too large to repeat
per user interaction is the **base layer** (a second and 3 MB, and there are 5 pairs × 3 sources ×
up to 5 periods = up to 75 of them). So:

- **Static:** the base layer per pair × source × period, precomputed once at load time into compact
  files (a typed float array is 2 MB, gzipped under 1 MB) and served as files; the rasters as COG files.
- **Dynamic:** the species layer (0.1–0.3 s, index-backed), the units (milliseconds), the clicked
  location, the species table and the manifest, all through our Foxx service.
- **Either:** server-side binning returns in 0.5 s and 20 KB, so a density view of the base can be
  dynamic if the display chooses it, or precomputed alongside the point files.

## 3. Candidate technologies

**Scatterplot.** The base layer is the sizing problem: 250 k points with zoom.

| Candidate | How it draws | 250 k points | Zoom | Notes |
|---|---|---|---|---|
| D3 + Canvas 2D | own drawing loop | fine (one redraw ≈ 50–100 ms) | d3-zoom, rescaled axes | Milko's library; full control; density (d3-hexbin, d3-contour) in the same toolkit |
| D3 + WebGL via `regl-scatterplot` | GPU points, D3 axes | instant, millions | built in, lasso | small dependency; the proven way to draw this many points interactively |
| Plotly.js `scattergl` | WebGL, batteries included | fine | built in | heavy bundle (3 MB); the v2 prototype used it |
| Observable Plot | D3 under the hood, SVG/Canvas | too slow in SVG; Canvas marks fine | limited | declarative, little control |

Other graph types that convey the same message, for the base or for comparison: hexbin density of
the base with the species as points on top (what the Atlas effectively shows at print resolution);
contour (kernel density) outlines per species and per period, which make "the cloud moves" readable;
unit "arrows" from present to future position, as in EU-Trees4F Figure 1.

**Map.** The question is how a 20 MB 1 km COG reaches the browser.

| Candidate | Rasters | Vectors | Notes |
|---|---|---|---|
| OpenLayers | reads COG **directly** in the browser (`ol/source/GeoTIFF`, HTTP range requests, overviews) with client-side styling; EPSG:3035 native | GeoJSON, WFS | no tile server; needs a static file server that honours `Range`; the Foxx service does not, a web server does (Phase 4) |
| MapLibre GL JS | raster tiles only: needs a tile server (TiTiler) or a COG protocol plugin | vector tiles, GeoJSON | best vector cartography; an extra service for rasters |
| Leaflet + georaster-layer | reads COG client-side | GeoJSON | simpler, older; projection support weaker (EPSG:3035 needs proj4leaflet) |
| deck.gl | GPU layers over MapLibre; `ScatterplotLayer` could draw the scatterplot too | GeoJSON | one stack for both panes, heavier |

## 4. The examples (question 6)

Built under `examples/` against the real data exported by `sources/export/pair.js` (pair P1, beech,
present and future, `work/examples/data/`), served locally by `examples/serve.mjs` (static files with
`Range` support, so COGs work):

1. `scatter-d3-canvas.html` — D3 + Canvas: three layers, zoom, period switch, hexbin density toggle,
   present → future arrows for the units.
2. `scatter-webgl.html` — D3 axes + `regl-scatterplot` for the points: the same, at GPU speed.
3. `map-openlayers.html` — OpenLayers: Atlas RPP COG styled client-side, EU-Trees4F future layer,
   chorology outline, units; click → the clicked cell's values shown as a point on the scatterplot.

The choice is made on these, not on prose.

**Scatterplot iteration 1 (2026-11-01)**, after Milko's design brief (one climate selector moving all
three layers; densities for base and species; the envelope; arrows; species and unit search; per-layer
dials): both pages rebuilt. Data: `sources/export/pair.js` writes pair P1 for every source × period ×
scenario (16 climates) and three species (beech, holm oak, spruce), 91 MB of JSON under
`work/examples/data/`. Each page: climate selector (16 entries), species selector, country / unit
search with the restriction toggle at the "values" level, base as hexagon (D3) or square (Plotly)
density or points, species as points or density, the **95 % envelope** of the species cloud (present
dashed, selected period solid — in D3 the boundary of the hexagon set holding 95 % of the points, in
Plotly a contour at the count level enclosing 95 %), arrows from present to selected period for the
units, opacity dials, URL parameters `?species=&climate=`. Screenshot of the D3 page for beech under
CHELSA 2071–2100: [`compare/d3-example-fagus-chelsa-2071-2100.png`](compare/d3-example-fagus-chelsa-2071-2100.png).
**Iteration 2 (2026-11-01, Milko's review):** points as the default for base and species; the climate
selector became **product → scenario → period** (a user cannot jump between products or mix methods:
the present is the "reference" scenario of each product); the D3 envelope is now a **smooth closed
contour** (blurred pixel histogram cut at the level holding 95 % of the mass, traced with
`d3.contours`), the same rule as Plotly's; **the axes are fixed per product** (present extent padded by
the future shift) so the view does not jump between periods, and the user's zoom survives (Plotly
`uirevision`); **box zoom by dragging** in D3 as in Plotly (wheel zoom, shift-drag pan, double-click
reset); hover on a separate overlay canvas with a 10 px hit radius and a highlight ring. Both pages
verified headless; D3 screenshot: [`compare/d3-example-fagus-eutrees4f-2051-2080-rcp85.png`](compare/d3-example-fagus-eutrees4f-2051-2080-rcp85.png).
**Iteration 3 (2026-11-01): the EU-Trees4F Figure 1 classification view**, a `View` selector on the D3
page, available for the EU-Trees4F product and a future period. Every base cell is classified from the
published binary maps (`sources/export/suitability.js`: current `cur2005` potential map vs the selected
period's map, potential or natural-dispersal variant) as stable (yellow), decolonised (red) or newly
suitable (blue), drawn at the cell's present pair values (or at the selected period's, a toggle) over
the grey cloud of all cells at both periods; black arrows give the mean climate shift per bin of the
species' current envelope (stable + decolonised cells; bin size and minimum count selectable, default
2 °C × 200 mm, ≥ 100 cells; the paper drew fifteen random bins), the thick arrow the shift of the whole
envelope; units stay at their present position with thin arrows to the selected period. **Period
pairing** follows the paper's Methods: a future map is driven by the climate of the previous 30 years,
so map 2035 ↔ climate 1991–2020, 2065 ↔ 2021–2050, 2095 ↔ 2051–2080 (the R scripts' `fut1..3`). Found
on the way: the 804 published dispersal binary rasters carry no CRS (same 10 km EPSG:3035 grid as the
potential ones, cropped by whole cells); the served COGs now get it assigned at conversion, the manifest
and the Dataset record say so. Screenshot, holm oak 2095 RCP 8.5:
[`compare/d3-example-ilex-classes-eutrees4f-2095-rcp85.png`](compare/d3-example-ilex-classes-eutrees4f-2095-rcp85.png).
**Iteration 4 (2026-11-01): the map → scatterplot link.** `examples/linked.html` puts the two pages in
two iframes; the map page gets a Draw selector (point, box, polygon; a plain click sends a point) and
posts the drawn geometry (WGS84 GeoJSON) with `postMessage`; the host page relays it to the scatterplot
page, which finds the surveyed cells inside (point: the containing cell, else the nearest within 5 km
with its distance stated) and draws them in teal at the selected period with present → period arrows.
The map's species choice travels the same way. Two independent pages, nothing shared but messages:
this is the pane model for the portal (Phase 4), where the host checks message origins. To make this
cheap on static files the export now follows **one global cell order** (`ScatterOccurrences` sorted by
key): `cells.json` holds the coordinates, the base files hold the pair per cell at each climate (null
where missing), the species layer is an **index list** per species (one file, climate-independent), the
suitability digits follow the same order. That is also the shape the Foxx service will serve: static
base per pair × climate, index lists for species, map areas and points, unit values. Deep links for
testing: `?point=lon,lat`, `?bbox=w,s,e,n`. Screenshot, beech cells of a Black Forest box under
WorldClim 2081–2100: [`compare/d3-example-fagus-mapbox-worldclim-2081-2100.png`](compare/d3-example-fagus-mapbox-worldclim-2081-2100.png).
**Iteration 5 (2026-11-01): the unit reference-point distance flag.** `sources/units/distance.js`
measures, for every unit with a reference point and a polygon (restricted ones included: a distance
reveals no location), the distance from the climate reference point to the polygon on the EPSG:3035
plane (shapely; 0 when inside) and stores it as `_custom.reference_point_distance_km` on `ScatterUnits`
(a non-term fact like the maps manifest; a dictionary term is to be requested if the flag stays);
`sources/units/load.js` keeps it across reloads. The exports carry it, and both pages flag the units
beyond a threshold (select 1 · 2 · **5** · 10 · 20 km): a dashed dark-red ring and a tooltip line in the
scatterplot, a dark-red dashed polygon and the distance in the click read-out on the map, "⚠ n km" in
the unit lists, a count in the status lines. Measured on all 3 669 units (2026-11-01): 3 175 reference
points lie inside their polygon, 115 more than 1 km away, **46 more than 5 km, 25 more than 20 km**, the
farthest 254 km (ROU00389; then IRL00009 220, CZE00084 219, CZE00156 197, LTU00013 156, SWE00356 151,
IRL00008 151, CZE00183 140, SWE00407 126, IRL00010 115, ESP00384 114, SWE00062 111, POL00091 111,
LTU00041 103, ESP00228 86, ESP00220 85, CZE00140 85, CZE00230 37, LTU00037 37, SVN00029 36, CZE00185 32,
SVK00131 28, LTU00125 25, SWE00008 23, LTU00122 21). Of the 530 beech units 13 are flagged at 5 km.
**Iteration 6 (2026-11-01, Milko's review of iterations 3–5):** clearing the map selection on either
pane clears both (the scatterplot's clear travels back through the host); changing the draw mode clears
both; a point sent from the map is a large teal mark with a ring and three expanding pulses on arrival;
the View selector names why its second entry is unavailable (EU-Trees4F and a future period needed);
the native sliders stay as they are (a stylesheet matter for the portal developers). **The joint page
rebuilt** (`examples/linked.html`): a **shared bar** owned by the host page (species, country, unit,
restricted units in the scatterplot, flag threshold, clear, layout), sent to both panes as one `filter`
message, the panes hiding their own copies when embedded (`?embedded=1`); the **layout follows the
window's shape** (side by side when wider than 5:4, stacked when taller, with a manual override), fixed
to the viewport so only the map and the plot react to the wheel. Milko's two set-ups (full-screen
browser on a second monitor; Safari in half a screen) both get near-square panes this way. Decisions
recorded: defaults of the class view accepted (present position, potential variant, 2 °C × 200 mm, ≥ 100
cells), 5 km threshold accepted, a `ui` namespace of dictionary terms for the panes' shared state and
the unit distance descriptor to be requested at the Phase 3 close. **Iteration 7 (same day, Milko):** a species without scatterplot
data **disables the scatterplot pane** (greyed, with the reason) instead of leaving another species on
show; a **divider** between the panes resizes them along the layout's axis (double-click resets); **the
map in its own tab or window**: a selector opens the map page in a new tab (no size given to `window.open`) or window, which keeps talking to the
host through `window.opener` with the same messages (the host hides the map pane, the scatterplot takes
the page; closing the window brings the map back). Two pages opened by hand in two tabs cannot talk,
since they have no common host; a `BroadcastChannel` would allow that for same-origin tabs if ever
needed.
**Iteration 8 (2026-11-09): the panes speak the dictionary.** The terms created in `metadata-store` on
2026-11-09 ([`2026-11-09-metadata-store-ui-terms-created.md`](2026-11-09-metadata-store-ui-terms-created.md))
are now what the three pages run on. `examples/dictionary.js` is the panes' access to the `metadata`
database's `/ui` service (read-only, anonymous, answers cross-origin): one `POST /term/bulk` per page
for every term it names, `POST /validate/document` with `compute: true` for the dictionary's defaults
of `ui_layout_state`. **Every label, option text, hover text, legend entry and axis legend comes from a
term**: `data-term` elements take `_info._title` as text and `_info._definition` as hover, selects take
their options from the enumeration elements in a declared order (value = gid, hover = definition), the
axes show the climate descriptor's title and unit symbol (`unit_*._code._symbol_print`), the status
and tooltips are composed from label terms. **The pane state is keyed by gids** (`species`,
`gcu_id_country` with `ISO_3166_1_*` values, `gcu_id_number`, `gcu_loc_coordinates-restriction_level`,
`gcu_loc_climate_flag`, `std_dataset_ids`, `env_climate_scenario`, `env_climate_period`,
`ui_layout_scatterplot_*`, `ui_layout_map_*`), starts from the dictionary's defaults, accepts any key as
a URL parameter, and is what the host page and the panes exchange (`{ type: 'state', …partial }`; the
map selection is `ui_layout_map_selection`, a geometry or null). `climates.json` now carries the dataset
key and the period and scenario gids per climate, so the files are found from the state. `?lang=<ISO
639-3>` switches every text once the terms carry that language; `?dict=` points at another dictionary
service. Observed defaults: the standalone scatterplot opens at the public restriction level (restricted
units hidden), the joint page sets the values level for both panes. **Hover rule (Milko, 2026-11-09):** hovering a label describes the field (the control term's
`_definition`), hovering a menu describes the chosen element (the selected option's `_definition`,
kept in step on change; the field definition where the options are data, e.g. units). The Source menu's
hover is the dataset record's definition. Still hard-coded: the word "Source" for the dataset selector
(no label term; `std_dataset_ids`'s title is "Dataset IDs"), the EU-Trees4F future map's fixed period on
the map, the interaction hints' language-independent symbols.
**Iteration 9 (2026-11-09): the pages run on the Foxx service.** `examples/service.js` is the panes'
access to `indicator-pair-scatterplots-service` (`/panes` in GeoService; `?api=` for another instance),
the twin of `dictionary.js`. The three pages read the catalogue (datasets, climates, axes, species with
availability, countries), the base layer per pair × climate, the species index list, the units per
restriction level with their values for every climate of the dataset, the map selection resolved by the
service (a polygon → cells; a point → the surveyed cell and the 1 km grid's values, so a click anywhere
gets a value, drawn as a diamond), the suitability classes, the units index and geometries, the maps
manifest. Consequences: **every EU-Forest species** (242) is available in the scatterplot, every unit on
the map; the **X and Y indicator selectors** exist (the five pairs suggested once when X changes, a
custom pair possible), axes fixed per source × pair; the **map's EU-Trees4F future layer has a period ×
scenario selector** and the variant; the unit polygons come on demand when a unit is chosen, the
overview shows reference points; the exported files under `work/examples/data/` are no longer read by
the pages (they stay as the pipeline's fixtures). `PanesSuitability` is filled by
`sources/export/suitability.js --write --all`: all 67 EU-Trees4F species, 804 documents. Found on the way: EU-Trees4F
names four Sorbus species by their modern genera (Aria edulis, Cormus domestica, Borkhausenia intermedia,
Torminalis glaberrima); the loader looks the rasters up under the species' aliases, and the maps manifest
now folds those names into the accepted ones, so the map shows their EU-Trees4F layers too.
Known limit: the arrow-bin sizes of the classes view are named in °C × mm whatever the pair.
**Iteration 10 (2026-11-10, step 3 — layout polish, first pass, for Milko's review).** One shared
stylesheet, `examples/panes.css`, for the three pages: colour and size tokens, one font size, uniform
native controls, a toolbar grammar (a toolbar is a wrapping row of **groups**, a group is a captioned
cluster of controls whose caption is a dictionary term: Climate, X · Y, View, Layer drawing, Unit,
Selection, Map selection; Base map, Draw, Atlas, EU-Trees4F, Map layers), a legend row of chips, a
status line with a busy spinner. The drawing settings of both panes sit in a **collapsible toolbar**
behind a ⚙ button, so the default view keeps the controls to two rows; the interaction hints are a
hover mark "?" at the start of the legend; the counts of the unit rows are short ("530 units · 89
restricted · ⚠ 13", the flag's meaning on hover). In the joint page the pane titles are hidden (the host
names the panes). Not touched: the native look of the controls (decision 2026-11-01), the colours of
the layers. Screenshots: [`compare/layout-joint-wide.png`](compare/layout-joint-wide.png),
[`compare/layout-joint-tall.png`](compare/layout-joint-tall.png).
**Iteration 11 (2026-11-10, step 3 — second pass):** the shared bar's three selectors became **one
search box** (type a species, a country or a unit number; grouped suggestions with counts and the Atlas /
scatterplot marks; arrow keys, Enter, Escape) and **filter chips** (the species always, the country and
the unit removable with ×; choosing a unit of another species switches the species); **the legend chips
toggle the layers** on both panes (map: the six layers; scatterplot: base, species and units, dimmed when
off, the drawing mode or opacity restored on the way back); the scatterplot's **status line became the
hover of an "i" mark** next to the "?" of the hints, with the busy spinner on the mark. The standalone
pane pages keep their selectors for development. Screenshot: [`compare/layout-joint-pass2.png`](compare/layout-joint-pass2.png).
**Iteration 12 (2026-11-10, step 3 — third pass, after Milko's review of passes 1–2):** **functional
grouping of the controls.** A group (`.group`) is now one functional cluster that never breaks across
rows: it moves to the next row as a whole, and only a group alone on its row and wider than the pane
shrinks its long-text menus (source, axes, species, country, unit, variant; never the short enumeration
menus) before the toolbar scrolls. The scatterplot's drawing settings split into one group per layer —
Base layer (drawing, opacity, position), Species layer (drawing, opacity, envelope), Units layer (opacity,
shift arrows) — plus the shared Layer drawing (hexagon radius); the classes controls are their own
group beside View; the unit search splits into Unit and Coordinates privacy on both panes. Labels that
repeat their group's caption lose the repeated words ("Base layer opacity" → "Opacity"; the full title
stays in the hover, `panes.js` `Pop.shortLabels`). The ⚙ buttons are labelled with their term's title
("⚙ Layer drawing", "⚙ Map layers"). The "i" and "?" marks became accent-ringed discs that glow once
when the status changes, and their popover (`panes.js` `Pop`, styled `.pop`: serif, one line per
fact) replaces the native tooltip; a click pins it (touch), Escape or a click elsewhere closes it; the
map gained its own "i" (the species' available layers). The map selection (green) is drawn last, above
the units. The host bar lost its "Pane layout" title and caption. The legend row is a wrapping flex
row (the chips and the projection note wrap). `?settings=1` opens the drawing settings at load.
**Cosmetic fixes after Milko's review of the pass (same day):** the opened drawing settings are a grid,
one row per layer with the captions in the first column and the first control of every row on the same
vertical line (the alignment draws the divider between the three layers and the common drawing section;
same on the map behind "⚙ Map layers"); the map gained a **reset view** button (fits the species' visible
units, else the initial view of Europe), on its own row with "⚙ Map layers"; the map's "i" lists, under the species as heading, its layers, the chosen country and unit (with the
restricted and far-from-polygon marks) and the counts of the units shown, one line each. Screenshot: [`compare/layout-joint-pass3.png`](compare/layout-joint-pass3.png). Left for the next pass
(Milko's list): the unit hover window on the map as on the scatterplot, option-click on the map to
select units, clicking a unit's area selects its reference point in the scatterplot, and an
instructions page for the search box; a `ui_layout_map_label_hints` term would give the map a "?".
**Iteration 13 (2026-11-10, the inter-pane unit selections, Milko's review of pass 3):** the units become one
thing on both panes. **Hover** a unit point on the map and the same window as in the scatterplot opens
(number, restricted mark, far-from-polygon warning, species, country; `.tip` in `panes.css`), the
cursor a pointer. **Option-click** a unit on either pane toggles it in the shared selection
(`ui_layout_scatterplot_units_selection`): the host relays the list to the other pane, and both draw
the selected units with the same black ring. **Click** a unit point or inside the chosen unit's polygon
on the map and the unit is chosen as from the search box: the host sets its chip and country, the map
shows its polygon, the scatterplot enlarges its reference point and pulses it in the units' colour
(the pulse also follows a unit picked in the search box); no climate read-out point is drawn for a
unit click. A unit the map already shows is not re-fitted when its number comes back from the host.
The map's "i" counts the selection. Not exercised headless (clicks and hovers), to be tried by Milko.
**Amended the same day after Milko's test** (hover and option-click fine; a clicked unit became the only
unit shown in the scatterplot, with no way back, and the Selection modes had nothing to act on): **the
three roles of a unit are formalised.** (1) **Filters** — the species and the country, set in the search
box (chips), decide which units are shown. (2) **The chosen unit** (`gcu_id_number`, "one conservation
unit to highlight and zoom to", as its term says) is a highlight, never a filter: set by the search box
or by a plain click on a unit point on either pane; the host shows its chip, the map shows its polygon
and zooms to it, the scatterplot draws it larger and pulses it; the other units stay visible. Cleared
by the chip's ×, by Escape on either pane, or by a plain click on empty space in the scatterplot (a drag
is never a click). A unit chosen on a pane does not change the country filter. (3) **The selection**
(`ui_layout_scatterplot_units_selection`) is the set built by option-click on either pane, drawn with
the black ring on both; the scatterplot's Selection mode (all / selected only / hide selected) and its
"clear" act on it. A unit-only or selection-only message is a light update on the scatterplot (no
reload). Noted: on macOS an option-click into the browser hides the application one comes from (Warp,
here) — a system behaviour, not the page's.
**The Selection group is shared (Milko, same day):** the count, the "Units shown" mode (all / only the
selection / hide the selection) and "clear" moved to the host's bar under the caption "Selected units"
(the title of `ui_layout_scatterplot_units_selection`, so the label names the units); the mode now acts
on both panes — the map hides the points the mode excludes — and the set is kept by the host, so a
reopened map pane gets it. The scatterplot keeps its own group for the stand-alone page only.
**Term follow-up for the next metadata-store batch:** `ui_layout_scatterplot_units_mode` and
`ui_layout_scatterplot_units_selection` now have page-wide scope and belong under `ui_layout_units_*`
(the pages read the gids from one table each; two lines to change).
**Done (2026-11-11): the `metadata-store` session applied the note** (`15e46e7`, work server reloaded `9449f57`):
`ui_layout_units` with `_mode`, `_all`, `_only`, `_hide`, `_selection`; `ui_layout_label_search`;
`ui_layout_map_label_hints`; both hint texts updated; the old `ui_layout_scatterplot_units_mode` /
`_selection` and `ui_layout_scatterplot_label_selection` removed; the state default is `ui_layout_units_all`.
**The three pages switched the same day:** the shared bar's search box is captioned "Search", the Selection group
reads the new gids, the map's legend row has its "?" mark. No old gid is left in the pages.
Not yet: the class of each unit's own cell (a service-side raster sample, so that restricted units get
it too). **Built 2026-10-31**, to be opened by Milko: start the
server with `node examples/serve.mjs 8080` and open http://localhost:8080/examples/ . Libraries come
from CDNs (D3 7.9, d3-hexbin, Plotly 2.35, OpenLayers 10.2, proj4); the map works in the Atlas rasters'
own projection (EPSG:3035) so the 1 km COGs are read directly by byte range, never warped. The unit
geometries for the map come from `UnitPolygons` (all 441 unrestricted beech units have a polygon).

## 5. Decisions

| Date | Decision |
|---|---|
| 2026-10-31 | **Map pane, after review of the OpenLayers example (Milko):** the map is good. **Base maps**, in this order: none · Esri hillshade only · **OpenStreetMap grey (default)** · OpenStreetMap colour · OpenTopoMap (relief, contours). The grey default keeps the vegetation texture without the colour that collided with the Atlas green. Each service's attribution and usage terms are a Phase 4 item. |
| 2026-10-31 | **EU-Trees4F future layers:** the published future periods exist as potential, natural dispersal and their land-use clips (no "realised"); the example shows natural dispersal for 2095 RCP 8.5 in red next to the current realised map in orange; the pane must name the variant it shows. |
| 2026-10-31 | **A shared unit search pane** for map and scatterplot (Milko): country = the first three characters of the unit number (ISO 3166-1 alpha-3), unit number, species; Milko researches further fields. **Coordinate restriction is a request parameter**: restricted units are hidden by default; never on the map, on request in the scatterplot. **Per-layer transparency sliders** on both panes. First version built in the map example from an index exported from `ScatterUnits` (3 669 units, 37 countries, 123 species, 340 restricted). |
| 2026-11-01 | **Scatterplot library: D3 + Canvas** (Milko, after iteration 2 brought it level with Plotly on defaults, selector, envelope, hover, fixed axes and box zoom): Plotly's ease and polish do not beat D3's flexibility, and the pane must live inside TYPO3, where a 4.5 MB dependency we do not control weighs. Plotly is retired from the examples (kept in git history). **Unit selection**: option-click on a hovered unit toggles it in a selection; modes show all / only the selection / hide the selection; clear. |
| 2026-10-31 | **Map pane colours and layout (Milko):** base map list gains "country boundaries only" (Natural Earth 1:50 m, public domain, drawn by the page) after "none"; Atlas presence green and suitability blue stay; EU-Trees4F current = yellow, future = magenta (orange = units, purple = chorology outline); the click read-out is its own row below the map. **Map pane approved.** Pending: a per-unit flag when the reference point lies more than 5 km from the unit polygon (28 units exceed 20 km today; data quality is a work in progress on the EUFGIS side). |
| 2026-10-31 | **Serving strategy (Milko agrees, Claude chooses):** two channels. **A Foxx service in `GeoService`** for everything that is a query — species layer, units, facet counts, manifest, click lookup, optional binned density; **static file hosting** (Phase 4) for the bulk: precomputed base layers per pair × source × period and the COG rasters read by byte range. Examples switch from exported files to the service once the scatterplot library is chosen. |
| 2026-11-01 | **Figure 1 classification view built** (iteration 3, see §4): classes from the published EU-Trees4F binary maps, never recomputed; period pairing per the paper's 30-year lag; the view is labelled as a projection of present cells into the selected period's suitability. Pending Milko's review. |
| 2026-11-01 | **Map → scatterplot link built** (iteration 4, see §4): panes as independent pages linked by `postMessage`; layers as index lists on one global cell order, the shape the service will serve. Pending Milko's review. |
| 2026-11-01 | **Reference-point distance flag built** (iteration 5, see §4): threshold 5 km by default, selectable; distance stored on `ScatterUnits` under `_custom` and exported; 46 of 3 669 units exceed 5 km, 25 exceed 20 km (list in §4), for the EUFGIS data-quality work. Pending Milko's review. |
| 2026-11-01 | **Review of iterations 3–5 (Milko):** class-view defaults and the 5 km threshold accepted; a `ui` dictionary namespace for the panes' state plus the unit distance descriptor, requested at the Phase 3 close; the joint page gets shared controls and a layout that follows the window's shape; detaching the map to its own tab explored later. Built as iteration 6. |
| 2026-11-01 | **Next step (Milko): define the `ui` terms for the dictionary** before the Serve Plan. Noted by Milko: the dictionary is multilingual, so interface terms give a multilingual user interface for free (labels, option texts, tooltips from the terms' `_info` in each language). |
| 2026-11-09 | **Unit facts under their terms:** `sources/units/distance.js --write` stores `gcu_loc_climate_distance` on all 3 669 units and `gcu_loc_climate` (the reference point) on the 3 329 unrestricted ones, every value validated against the dictionary first (6 998 values, 0 errors); the pre-term `_custom` block is removed; the loader writes the same on a reload; the exports and the pages read the gid; the `SCATTER_UNITS` Dataset record lists both descriptors. 46 units exceed 5 km, unchanged. |
| 2026-11-09 | **The species layer is the reference and never moves** (Milko, agreed): in a future period the species cloud stays at the present climate (the realised niche, as the Atlas diagram and EU-Trees4F Figure 1 treat it); the units, the map-selected cells and the solid envelope move to the selected period; the base layer stays by default and moves **on request** (`ui_layout_scatterplot_base_position`, term requested in the handoff addendum): Europe's future climate space against the present niche shows whether the species' climate will still exist. The classes view keeps its own rule. |
| 2026-11-10 | **Review of passes 1–2 (Milko):** the search box stays (it needs an instructions page with examples); the legend toggles are good; the "i" / "?" marks are elegant provided they are visible without being loud and their text invites reading; "Pane layout" is implied and goes; the ⚙ button needs a label; the map selection must be the top layer; controls must be grouped functionally whatever the window's width. Later: unit hover and option-click selection on the map, a unit's area click selecting its reference point. Built as iteration 12. |
| 2026-11-12 | **Milko's map test (iteration 16):** (a) a plain click with the drawing off creates no point and sends nothing — it only reads the place (coordinates with ° and the latitude / longitude terms, visible layers' values, elevation) into the info line, so the click stays free for moving around; a drawn point shows the same line. (b) "Few clicks reach the scatterplot" was the EU-Trees4F rule: values only from a surveyed cell within 710 m; relaxed in the service to the nearest surveyed cell within 5 km (10 km layers), the distance shown. (c) The chosen unit wears a thick dark ring on the map at every zoom. |
| 2026-11-13 | **Three decisions after Milko's tests on the showcase host:** (a) **the joint page is the application**: its value is the map and the scatterplot interacting; the single-pane pages stay as building blocks, not as pages for users, and the manual describes the joint page; (b) **a drawing stays when the draw selector changes** (draw a point, switch off, navigate): only the clear button or a new drawing removes it; (c) **the EU-Trees4F future layer has two selectors**, scenario and period, instead of one combined list. Built and published the same day. |
| 2026-11-13 | **The species envelope stays at the reference period** (Milko, after his first test on the showcase host): the envelope is the border of the climate the species lives in today and does not travel with the climate; in a future period one solid envelope is drawn, the present one, and the units and the map selection move towards and beyond it. Amends the row of 2026-11-09 (the solid envelope no longer moves). Built and published the same day; the three dictionary texts that describe two contours are in [`2026-11-13-handoff-metadata-store-envelope-terms.md`](2026-11-13-handoff-metadata-store-envelope-terms.md). |
| 2026-11-12 | **Milko's second map test (iteration 17):** (a) the chosen unit (one at most) wears **one mark on both panes**: a ring in a colour of its own (`--chosen`, cyan, with a white halo — orange is the units' colour, black the selection's), redrawn with every frame of the scatterplot so that it never gets lost after the arrival pulse, and above the other units on the map; (b) **a click on the chosen unit unchooses it** on both panes and removes the host's chip, as option-click deselects; (c) **an activity monitor**: while a page waits for the service (every request counted in `service.js`, `Wait` in `panes.js`) its toolbars, legend chips and the plot are dimmed and take no clicks, an hourglass appears in the legend row and the pointer shows progress; a pane reports to its host, which waits with its panes; released 150 ms after the last answer so that a chain of requests reads as one wait; the map keeps moving (tiles are not the database); on a slow network the hourglass simply stays longer; (d) **the legend row is the first row of both panes** (marks, hourglass, chips), so that the two panes start alike when side by side. The "few clicks" rule of iteration 16 goes to the manual, after the work server. |
| 2026-11-12 | **Iteration 15 — the first visit (Milko):** nothing chosen at first: no species, country or unit; the search box glows until something is chosen and the plot carries the search term's hint; with nothing chosen both panes show every unit the level allows (service: `/species/units` without a species — 3 329 units at public in 0.17 s, 3.5 MB with the values of every climate; the map: no rasters or chorology, all units); a country or a unit stands on its own against the base cloud; the species is removable (chip × in the host, an empty choice in the panes' selects). **Settings remembered in the browser** (localStorage, one entry per page, `Store` in `panes.js`): the scatterplot's climate, pair, views and every drawing setting; the map's base map, layers, opacities, EU-Trees4F future, flag distance, units mode **and its view** (most users are country managers); the host's flag distance and units mode — never the species, country, unit, selections, zoom or the restriction level. Verified with a DevTools-driven headless Chrome (change, reload, read back). |
| 2026-11-12 | **Default climate = EU-Trees4F, reference period, historical scenario** (Milko: the application's scientific background is their work); the host page no longer forces WorldClim 2081–2100 on the scatterplot. WorldClim 2.1 and CHELSA stay the selectable 1 km sources (the step-9 ranking of 2026-10-30 is about the stored sources, not the first screen). **The VIEW selector shows only for EU-Trees4F**: the suitability-classes view exists for that source alone, so the other sources had a one-choice selector. Pending from the same note: no default species / country / unit with a visual hint on the search box, and the settings remembered in the browser — behaviour to settle with Milko first. |\n| 2026-11-12 | **Cursor term created** by the `metadata-store` session (`ui_layout_scatterplot_cursor`, default `false` in `ui_layout_state`; the page reads it, nothing changed). **Reset view as a mark** (Milko): both panes' *reset view* buttons became a third round mark (↺) beside the "i" and "?" in the legend row, the term's title as hover. **Elevation (Milko's question, built the same day on his go):** no external service — every 1 km WorldClim cell already stores the WorldClim 2.1 elevation layer (`properties.topography.geo_shape_elevation`) and every unit polygon its averaged topography (`chr_*` legacy names); the service returns the polygon's mean elevation with its minimum and maximum (plus sd, slope, aspect) under the dictionary's terms on the three units routes, and the elevation of a selected point with or without a climate; both hover windows, the map's click line and the scatterplot's map-selection label show it. Service commit on the laptop; **the work server's upgrade waits** for the server-drop check, since an upgrade empties the cache. |
| 2026-11-12 | **Milko's test notes, iteration 14:** (a) *Values* and *Management* differ on the map only through the manager's country: the service returns a restricted unit's point at the manage level for the requester's country alone (rule of 2026-10-31); the map page never sent the country, so restricted units never appeared — fixed: the country selector stands in for the manager's country (the portal will send it per request), the units reload when it changes at the manage level. (b) In the suitability-classes view the species layer ignored the hexagon mode — now one translucent hexagon layer per class, each hexagon more opaque with its count, so mixed bins show their classes superimposed (Milko's amendment the same day, after a first majority-class version hid the minor classes). (c) New *Cursor* option beside the map selection: hairlines from the pointer to both axes with the values tagged on the axes and written beside the switch; off by default; term requested from `metadata-store`: [`2026-11-12-handoff-metadata-store-cursor-term.md`](2026-11-12-handoff-metadata-store-cursor-term.md). |
| 2026-11-11 | **Work server deployed and verified at the public level:** project `Dataset` records copied, the service installed at `/panes` with `maxLevel` public (26 `??` / `?.` sites rewritten for 3.11's V8), the five collections sent from the laptop's dumps through the HTTP import API (250 569 occurrences in 2 h 29 min, 0 errors, every count equal to the dump), every route checked (3 329 units listed, none restricted; `manage` requests clamped to public), Foxx tests adapted to a public-only instance. Open: the static host for the pages and the 2.3 GB of map files (administrator), and **four nginx 502 drops under the service's heavier reads** to be checked in the server's log. Note: [`2026-11-11-work-server-publication.md`](2026-11-11-work-server-publication.md). |
| 2026-11-11 | **Publication on the work server decided (Milko):** the Serve Plan starts with it; restricted units are kept out by the service's `maxLevel` (public there), and the host page mirrors that maximum: the level is clamped to it and the control hidden when the maximum is public. Milko dumps and transfers the collections (no cache), the Foxx setup creates the indexes, Claude takes over from the files on the server. |
| 2026-11-11 | **Units terms moved and the pages switched:** `metadata-store` applied the handoff of 2026-11-10 (`15e46e7`); the pages read `ui_layout_units_*`, `ui_layout_label_search` and `ui_layout_map_label_hints`. |
| 2026-11-10 | **The Selection group is shared** (Milko): count, units-shown mode and clear in the host's bar, labelled "Selected units"; the mode acts on both panes. Term follow-up handed off the same day: [`2026-11-10-handoff-metadata-store-units-terms.md`](2026-11-10-handoff-metadata-store-units-terms.md) (the move under `ui_layout_units_*` with new texts, a `ui_layout_label_search` label for the search box, the hints of both panes). |
| 2026-11-10 | **The three roles of a unit (decided with Milko's test of iteration 13):** species and country filter; the chosen unit (`gcu_id_number`) highlights on both panes and never filters, cleared by chip, Escape or a click on empty plot space; the selection (option-click) is the set the Selection mode and "clear" act on, drawn on both panes. Built the same day. |
| 2026-11-10 | **Inter-pane unit selections built** (iteration 13): unit hover window on the map, option-click selection shared and drawn on both panes, a unit click on the map chooses the unit and pulses its reference point in the scatterplot. Pending Milko's review. |
| 2026-11-10 | **Review of the third pass (Milko):** the marks and their popover are right; cosmetic fixes requested and built — the layer rows aligned as a grid on both panes, a reset view button on the map, one line per layer in the map's "i". Next: the inter-pane unit selections (unit hover and option-click on the map, a unit's area click selecting its reference point). |
| 2026-11-10 | **Layout polish, third pass** (iteration 12): functional groups that never break, one group per layer, short labels under captions, labelled ⚙ buttons, prominent marks with a reading popover, map selection on top. Pending Milko's review. |
| 2026-11-10 | **Layout polish, second pass** (iteration 11): search box with suggestions and chips in the shared bar, legend chips as layer toggles, status as a hover. Pending Milko's review. |
| 2026-11-10 | **Layout polish, first pass** (iteration 10): shared stylesheet, grouped and captioned toolbars, collapsible drawing settings, legend chips, short counts. Pending Milko's review. |
| 2026-11-09 | **The pages run on the Foxx service** (iteration 9): all species, all units, five pairs with X / Y selectors, the map's period selector; click anywhere → the 1 km grid's values. The exported files are fixtures only. |
| 2026-11-09 | **The panes run on the dictionary terms** (iteration 8): labels, options, hovers, legends and axis legends from `metadata/ui`; the state keyed by gids and validated against `ui_layout_state`; `dictionary.js` shared by the three pages. Next: `gcu_loc_climate_distance` on `ScatterUnits`, then the Foxx service taking a `ui_layout_state`. |
| 2026-10-31 | **Restricted units.** Only the portal talks to the database, which simplifies the model: the service takes a **restriction level** set by the portal per request — `hidden` (default for the public: restricted units absent everywhere), `values` (identifiers and climate values returned, no coordinates or geometry: the scatterplot default, since managers must see which units risk becoming unfit and a pair of 1 km climate values is shared by thousands of cells), `geometry` (coordinates and polygons returned, for an authenticated unit manager of that country, e.g. to review or edit the unit). The service never returns geometry below the `geometry` level, whatever else is asked. Measured 2026-10-31: every unit has a stored reference point and a polygon; of the 340 restricted units 135 points lie inside their polygon and the rest a median 0.6 km from it (max 25 km), so restricted units' climate values are representative and they belong in the scatterplot. |

### Iteration 18 (2026-11-13): the panes show what the dictionary says of a control (Serve Plan order, step 3, first part)

Built for Milko's review, after the `_info` fields were loaded (`metadata-store` `0961991`):

- **Term cards.** Resting the pointer on a label, a caption or a pane title opens a reading card when its
  term has more than a definition: the definition, the description, then `_uses`, `_methods` and `_issues`,
  each under the dictionary's own title for that field. For a selector the card continues with the chosen
  option and, where the option belongs to a section (a source's periods), with that section. The card's
  head is a link to the term's page on the dictionary site (`dictionary.<domain>` when published, the
  laptop's `/web` locally, `?dictsite=` otherwise). The card can be entered, so its links work.
- **Warning marks.** A term with `_issues` gets a "⚠" beside its label; a selector gets one beside itself
  when the chosen option or its section has issues (the period selector: the limits of the chosen source).
  Hovering or clicking the mark shows the issues alone.
- **`data-info`.** The map selection is a state property set by a gesture and has no control: its caption
  on the scatterplot and on the host, and the map's draw selector, name it with `data-info`, so the
  "nearest surveyed cell" caveat sits where the user draws.
- No text is written in the pages: titles, headings and bodies are all the dictionary's
  (`examples/panes.js` `Info`, `Dict.info`).

Not built yet: the examples as links, the "Sources and how to cite" panel (dataset records through our
service), cards on the legend entries.

### Iteration 19 (2026-11-14): first fixes from Milko's review of the term cards

- The activity monitor dims the controls only when a wait lasts longer than 400 ms: a point drawn on the
  map costs the scatterplot one short request (two in a future period), which used to flicker the pane.
- Every link to a dictionary term goes to **one tab** (a named target): the first click opens it, the next
  ones show their term there. Other links keep opening a tab of their own.
- The warning mark stands farther from its label.
- Legend switches of layers that need a species (the map's first five, the scatterplot's species) are not
  switches while no species is chosen; their settings are kept.
- Vocabulary (Milko): **clear hover** = the reading card that can be pinned and carries links;
  **dark hover** = the browser's plain tooltip, a hint.

### Iteration 20 (2026-11-14): the hover system and layout A (Milko's review, decided the same day)

- **Clear hovers.** A selector's card lists every option with its definition (the chosen one marked), so an
  option can be read without being chosen; then the chosen option's own texts. A legend switch shows the
  card of the layer it switches, the same term as its check box (`data-info`), greyed when the layer needs
  a species and none is chosen. The **Source** label's card comes from the dataset records: the service's
  catalogue now returns each source's description, uses, methods, issues and references
  (`indicator-pair-scatterplots-service` `e84e159`), and the selector gets a warning mark when the chosen
  source has issues. A link whose visible text is a bare identifier shows the term's title instead.
- **Layout A.** The layers section is opened by a gear mark in the legend row, at the same place on both
  panes; the two buttons and their row are gone. Order of rows on both panes: legend, data, layers. The
  scatterplot's Cursor moved into the data row; the common bar's layout selector has a label.
- **Waiting for `metadata-store`** ([`2026-11-14-handoff-metadata-store-review-texts.md`](2026-11-14-handoff-metadata-store-review-texts.md)):
  the new titles (Restriction level, Plot layers, X / Y indicator, Panes, Map), the Search text, five caption
  terms (Coordinates privacy, Layout, Axes, Atlas, EU-Trees4F), fuller scenario texts, titles as link texts.
  Until then "X · Y", "Atlas" and "EU-Trees4F" stay hard-coded and the Layout section has no caption.
- Found: our own dataset records' descriptions are written for developers (collection paths, scalings);
  they now show in the Source card and need a reader's wording (ours, with the sources panel).

### Iteration 21 (2026-11-14): one drawing for every selector's card (Milko chose example B)

A selector's clear hover is: the field (title, definition, description), then its options as blocks in the
selector's order. The chosen option is opened: a filled dot, an accent bar, its title large and bold, all it
says, its sections indented under small grey capitals, its references. The others are quiet: an empty dot,
the title and one line, in grey. Three levels never share a style: the card's subject, an option's title, a
section's title. The Source card (dataset records) uses the same blocks; an unchosen source shows the
opening sentence of its description until the records have definitions. The new caption terms and titles
from `metadata-store` (`097d373`) are in use; term cards end with the term's references.

### Iteration 22 (2026-11-24): the climate flag replaces the distance flag (Milko)

Measured the same day ([`2026-11-24-units-area-climate-vs-reference-point.md`](2026-11-24-units-area-climate-vs-reference-point.md)): the reference point is chosen by the unit's manager, 312 units have an area whose annual temperature differs from the point's by over 0.5 °C on a 1 km source, and the 5 km distance flag caught 23 of 208. Decided by Milko: the unit **stays at its reference point**; the flag is read from the **climate**; the thresholds are popup menus; a flagged unit gets a **thin line** to its area's position.

- **Data.** `ScatterUnits` carries `gcu_loc_climate_area` (the area-weighted climate of the polygon, same shape as `properties`, every source and period) and `gcu_loc_climate_elevation` (the WorldClim elevation at the reference point), restricted units included. Scripts: `sources/units/area_cells.py`, `area.js`, then `load.js`. Terms from `metadata-store` ([handoff](2026-11-24-handoff-metadata-store-area-climate-terms.md), [reply](2026-11-24-metadata-store-area-climate-terms-done.md)).
- **Service.** `/units/index`, `/species/units` and `/units/geo` answer `gcu_loc_climate_flag: { "<dataset key>": [°C, %] }` (the difference in annual mean temperature and in annual precipitation on the source's reference period) and `gcu_loc_climate_elevation`; `/species/units` also `gcu_loc_climate_area`, the pair over the area for each climate, keyed like `values`.
- **Pages.** One group on the three bars: *Area differs by > [0.25 · 0.5 · 1 · 2] °C / [2 · 5 · 10 · 20] %* (`gcu_loc_climate_flag_temperature`, `_precipitation`; defaults 0.5 and 5 from `ui_layout_state`, remembered in the browser). A unit is flagged when either threshold is passed **on the scatterplot's climate source**, whatever the axes and the period; the scatterplot reports its source to the host, which passes it to the map (a map on its own reads the default source). Flagged: the warning mark with the two differences in the lists, the dashed ring, the dashed outline on the map, and in the scatterplot a thin line from the dot to the climate of the area on the axes, period and scenario shown, with its legend entry. The hover window of a flagged unit has two lines, *Reference point* and *Area*, each with the two axis values and the elevation; the reference point distance is stated when it is not zero. The helper is `Flag` in `examples/panes.js`.
- **To know.** On EU-Trees4F (10 km) few units are flagged (115 at the defaults' temperature threshold), on WorldClim 259, on CHELSA 336. `gcu_loc_climate_flag` is no longer a state key.

### Iteration 23 (2026-11-25): the reference point flag — range, not mean; distance back; Off (Milko)

Milko's review of iteration 22 found a false warning: ITA00183 has its point in the middle of a polygon of 2 430 cells spanning 699–3 606 m, and was flagged at every setting because its point differs from the area's **mean**. Of the 259 units flagged on WorldClim, 179 had a point whose climate lies within the range found in the polygon. Decided ([handoff](2026-11-25-handoff-metadata-store-flag-second-round.md), [reply](2026-11-25-metadata-store-flag-second-round-done.md)):

- **Three criteria, any one flags:** the reference point lies farther from the polygon than the *Distance* threshold; or, on the scatterplot's climate source and its reference period, the point's annual mean temperature (annual precipitation) lies **outside the minimum–maximum of the area** by more than the *Temperature* (*Precipitation*, in % of the point's value) threshold. A point within the range is never flagged by climate.
- **State:** `gcu_loc_climate_flag` is the **set** of the criteria in use; `gcu_loc_climate_flag_distance` / `_temperature` / `_precipitation` are the numbers (defaults 5 km, 0.5 °C, 5 %). Each popup offers its values (1 · 2 · 5 · 10 · 20 · 50 km; 0.25 · 0.5 · 1 · 2 · 3 · 5 °C; 2 · 5 · 10 · 20 · 30 · 50 %) and *Off*, which takes the criterion out of the set and keeps its number. The selectors are `select[data-flag]`, filled and bound by `Flag` (`examples/panes.js`), outside the pages' generic `[data-key]` machinery.
- **Data:** `gcu_loc_climate_area_min` / `_max` beside the mean, every source and period (`area_cells.py`, `area.js`, `load.js`). **Service:** `climate_excess: { "<dataset key>": [°C, %] }` (0 within the range) in place of yesterday's differences, and the minimum and maximum pairs in `/species/units`.
- **Shown:** the group *Flag reference point* on the three bars; the mark in the lists names the criteria met (`⚠ 31.9 km`, `⚠ 1.3 °C · 8 %`); the line from the dot to the **mean** climate of the area stays for flagged units, legend *Mean climate of the unit's area*; the hover window of every unit with an area states *Reference point* (two axis values, elevation) and *Area* (mean with minimum–maximum for each axis and for the elevation).
- **Counts** at the defaults, all 3 669 units: 57 on EU-Trees4F, 84 on WorldClim, 86 on CHELSA. Checked in a browser session (DevTools harness): every popup and Off changes the count on the host, the scatterplot and the map.

**Addendum, same day: finding a far reference point on the map (Milko).** Choosing a unit frames its polygon; the reference point of ESP00384 lies 114 km away and could only be found by hovering the dots. Now, when the chosen unit is **flagged for distance** (criterion in use, threshold passed) **and its reference point falls outside the framed view**, a thin dark-red line runs from the nearest edge of the polygon to the point; following it or zooming out leads to the point, which carries the chosen ring. The line belongs to the chosen unit (its hover window, its click) and goes when the unit is unchosen. Decided when the unit is chosen, not while panning. No new term: the hover window states the reference point distance. `goToUnit` in `examples/map-openlayers.html`.

### Iteration 24 (2026-11-26): the indicators a climate source does not hold (Milko)

Milko found pairs of indicators that drew an empty plot. The cause was the data: the X and Y selectors offered the ten indicators whatever the source. Counted on `ScatterOccurrences`: EU-Trees4F holds six (no coldest-month temperature, driest-month precipitation, seasonality ratio or solar radiation), CHELSA 2.1 nine (no radiation), WorldClim 2.1 ten in its reference period and nine in the future (no radiation).

- **Service:** every entry of the catalogue's `climates` carries `axes`, the indicators that climate holds, read from the data once per service context (`availableAxes()` in `lib/queries.js`); one more assertion in the catalogue test.
- **Scatterplot:** the options the selected source and period cannot supply are **disabled**, their hover *Not available from this climate source. Available from: …* (`axesMark()`, after the selectors are filled); when a change of source, scenario or period leaves the chosen indicator unavailable, the axis moves to an available one, and the message *Axis changed: … → …* shows beside the selectors for eight seconds and in the status text (`axesGuard()`, at the start of `refresh()`); choosing an X suggests its paired Y only when the source holds it. Three labels and the cautions on X and Y from `metadata-store` ([handoff](2026-11-26-handoff-metadata-store-unavailable-indicators.md), [reply](2026-11-26-metadata-store-unavailable-indicators-done.md)).
- **Checked** in a browser session: EU-Trees4F greys four options, CHELSA one, the WorldClim future one; radiation on WorldClim then a future scenario or CHELSA moves X to annual temperature; every plot reached has its base layer (247 881 – 250 535 cells). Guidelines §4.2 amended.

### Iteration 25 (2026-11-26): debug mode — the terms behind the interface (Milko)

For the review of the interface's texts: with `?debug` in the address (passed by the joint page to both panes, never remembered) every element labelled by a term gets a small mark (◆). A click lists the terms behind it — the label's term, the control's key, each option — with the global identifier (a click copies it) and the title as a link that opens the term in the Metadata Store interface, in the one `dictionary` tab. What a mark cannot reach (hover windows, status texts, legend texts without a term attribute, texts on the plot) is found through the **◆ terms** button of each page: every term the page has read, filtered by words of a title, text or identifier. Term cards show the identifier in their head as well. `window.Debug` in `examples/panes.js`, styles at the end of `panes.css`; nothing is added to a page opened without the parameter (checked in a browser session).

### Iteration 26 (2026-11-30): review of the section common to both panes (Milko)

Milko's review note of the common section (Search, Coordinates privacy, Flag reference point, Selected units, Layout), his own edits of the terms (`metadata-store` `965155a`) and the term request [`2026-11-30-handoff-metadata-store-common-bar-review.md`](2026-11-30-handoff-metadata-store-common-bar-review.md). Built on the laptop the same day:

- **The standard window** (`panes.js`, inside a `data-std` container): title as link, definition in italics, description; a term with a definition only keeps the dark hover; a popup menu shows its current option's term by the same rule and nothing for plain values (the three thresholds lost their hover). The warning marks keep their `_issues` card, with a larger hover area. The panes' own elements keep the richer card.
- **Search**: three count labels, each with its own hover; the ● ▦ legend removed; each badge opens the window of its descriptor (`species`, `gcu_id_country`, `gcu_id_number`); `ui_layout_label_species` replaced by `species` everywhere.
- **Flag reference point** is a group of its own, on the joint page and in both panes opened alone.
- **Selected units** is labelled by `ui_layout_units_mode`; `ui_layout_units_selection` stays the state key (Milko), no longer shown.
- **Terms created by `metadata-store` the same day** (reply [`2026-11-30-metadata-store-common-bar-review-done.md`](2026-11-30-metadata-store-common-bar-review-done.md)): `ui_layout_input_search` (placeholder and window of the search box, shown while the box is empty), the three count terms and `ui_layout_map_label_clear` (the buttons that remove what was drawn on the map); all verified in a browser session. No page reads `ui_layout_label_species` any more. Interface texts now say "you" (Milko; guidelines §4.1). Laptop only.

### Iteration 27 (2026-11-30): the same review, second part — hovers, conditional warnings, the detached map

- **Hover fixes.** The windows of the bar closed when the pointer entered them (the labels were bound twice, one close timer never cancelled): fixed, and a click on a link closes the window. A group title's window no longer replaces the window of the warning mark it holds.
- **Warnings that apply only under some settings** (Milko: a warning about EU-Trees4F is noise on another source). Construct designed by `metadata-store` and validated by Milko: `_when` / `_unless` in a term's `_prop`, a conditional warning as a term under `ui_layout_issue`, listed by its hosts in `ui_layout_issues` — notes `2026-11-30-handoff-metadata-store-conditional-issues.md`, `…-conditional-terms-design.md`, `…-conditional-terms-answers.md`, `…-conditional-terms-done.md`. The page evaluates (`panes.js`, `Info.use(() => state)`): four warnings (coarse grid, area range, projected climate, indicators not available) on eight hosts; the scatterplot reports scenario and period to the joint page with its source. Verified on EU-Trees4F, WorldClim reference and WorldClim future. The "on this server" warning of the map selection is still unconditional (an installation fact, no term yet).
- **The detached map** turns into the joint page, with its species, country and unit, when the page that opened it is closed. A reload of that page still leaves the map's window disconnected.
- **Published on the showcase server on 2026-11-30**: the whole dictionary (import 0 errors) and the pages; the server's dataset record keys equal the laptop's (`289546028956`, `bf102320-3726-48d1-b3fc-421f131c6666`, `4badf85d-270a-463c-89d3-04bc52d806bd`), so the conditions hold there; the service was not touched, its tests 18 pass / 2 pending.


## Iteration 28 — review of the map pane, first part: what needs no new term (2026-12-04)

Milko's review of the map pane (`scrapbook/2026-11-24 Application review-map-pane.md`) was answered with a plan, his eight decisions, and the term request [`2026-12-04-handoff-metadata-store-map-pane-review.md`](2026-12-04-handoff-metadata-store-map-pane-review.md). Built on the laptop the same day, before the terms, because it depends on none of them:

- **A selected unit is always shown on both panes**, whatever the species and the country (Milko's rule: selected units serve to plan migrations and alternative units across countries). The map now loads every unit the level allows once (again only when the level or the manager's country changes) and lets the filter and the selection decide what is drawn; the scatterplot fetches the selected units its species list does not hold. A restricted selected unit still reaches the map only at the level that allows it.
- **Layers follow their availability, layer by layer**: a legend entry whose layer does not exist for the species is not a switch; the check box and slider of that layer are dimmed and the slider disabled, but the check box still takes clicks, so that a configuration outlasts the species. The chorology row follows the rule too (it was always enabled). The scenario, period, variant and slider of the EU-Trees4F future layer work only while that layer is switched on.
- **The click area of a layer's check box ends at its name** (the slider was inside the label).
- **Reset view is a button**: it no longer stays highlighted after the click.
- **Selected units** sits right after the counts in the common section.
- The info window no longer shows the number of EU-Trees4F files ("EU-Trees4F (26)").

- **Coordinates privacy on a server that allows the public level only** (the showcase and work servers): the group was left with a title and nothing else. It now shows the level as a value that cannot be changed, "Public", with the level's own window, so that a visitor learns that some units are withheld (Milko's point 8; no new term).

Waiting for the terms: the info and hints windows as tables, the species list behind a button, the two popups of the future layer, Hide layers, the map selection as a layer of the scatterplot, the Draw warning made conditional on the installation fact, the standard window on the whole map pane.

## Iteration 29 — review of the map pane, second part: on the new terms (2026-12-04)

Terms created by `metadata-store` the same day (reply `notes/2026-12-04-metadata-store-map-pane-review-done.md`: 21 terms, 8 edges). Built on the laptop, checked by script in a headless browser, awaiting Milko's validation; nothing published.

- **The "i" window is a table** (`Info.table`, `panes.js`): the species as heading in its own letter case (the Search caption's style when none is chosen), then rows of label and value — Available layers (one pill per layer with its legend colour, the two EU-Trees4F layers apart), EU-Trees4F future (scenario, period, variant, while that layer is on), Country, Unit, Map selection (named by the tool that drew it), Units (shown, restricted, flagged, selected, and how many selected are not shown on the map). Every row label is a term, its definition the dark hover.
- **The "?" window is the hints term's own standard window** on both panes (`Info.mark`): title as link, definition in italics, the description's two-column table drawn with the action in the style of a label. The Markdown reader of the windows now draws tables and lists (the two marks of the search box's description are a list).
- **The standard window on the whole map pane**: labels, captions, popups (their current option), legend entries, the marks of the legend row. Every opacity slider has its own window. The Draw caption shows its own term and carries the warnings of the map selection as a warning host (`data-host`).
- **The Future layer's two popups are controls of the layer** (`ui_layout_map_layer_t4-future_scenario`, `_period`), filled from the dictionary (`Dict.enumeration`, `GET /enum/<root>`); the map no longer uses `env_climate_scenario` / `env_climate_period`. Their defaults are the dictionary's (RCP 4.5, 1991–2020; the page started at RCP 8.5, 2051–2080 before).
- **Hide layers**: a mark after the gear hides every layer above the base map and the chosen unit's polygon, keeps the drawing, changes no setting, and is not remembered.
- **Third group of the Map layers section**: Outlines and units.
- **The species list**: the ▾ button of the search box, or the down arrow in the empty box, lists every species grouped by genus (83 genera, 271 species), each genus opened by its triangle, with the two marks and the number of units; a switch keeps the species with a presence map (20 genera, 39 species).
- **The map selection is a layer of the scatterplot**: the surveyed cells inside a box or polygon, drawn above the species layer and below the units as points, hexagon density or hidden, with an opacity (a row of the Plot layers section; the legend entry switches it and waits for a shape). A point stays the top mark.
- **The Draw warning is conditional**: the service's catalogue reports `facts` (`ui_layout_fact_climate-grids`, true where every 1 km grid a source names is installed; service tests 19 pass / 1 pending on the laptop), the pages add the facts to the state the conditions are read against. On the laptop the warning shows with EU-Trees4F, not with WorldClim or CHELSA; with the fact false it shows the other warning for every source.

Open after this iteration: the two titles of the map selection layer's controls do not begin with the layer's name as the other layers' do, so the row is not shortened ([follow-up](2026-12-04-handoff-metadata-store-map-pane-follow-up.md)); the Box tool keeps its two clicks (Milko, 2026-12-04) and its three texts are corrected through the follow-up; the service with the fact is on the laptop only.

**Published on 2026-12-04** on the work server and the showcase server, at Milko's word: the dictionary (the two titles and the Box texts of the follow-up included), the service with the installation fact (tests 18 pass / 2 pending on each, base cache warmed), the pages. The work server's pages were checked in a headless browser (fixed *Public* level, the species list button, three future periods from the dictionary, the info table, the Draw warning with EU-Trees4F); the showcase site asks for a login, so it was checked on the server only (service tests, the fact false, the enumeration answering).

## Iteration 30 — the map selection reads surveyed cells or grid cells (2026-12-04)

Milko drew a point in Serbia with WorldClim selected and saw it in the scatterplot; a box around it showed nothing. The point read the 1 km grid, the box only the surveyed EU-Forest cells, and EU-Forest has no plots in Serbia. Decided with him the same day: **a switch on the Map selection row chooses what a selection reads, for points and shapes alike** — *Surveyed cells* (the EU-Forest cells, always inside the grey cloud) or *Grid cells* (every 1 km cell of the selected source inside the shape, the containing cell for a point). Grid cells is the default where it exists; with EU-Trees4F, or on an installation without the grids, the option is disabled and the control shows Surveyed cells, returning to the reader's choice when the grid is back. An empty selection says so and its legend entry stays dimmed; a shape holding more grid cells than the installation's limit is refused before anything is read, with both numbers; grid cells outside the plot's limits are counted, the axes do not stretch.

Measured (reading grid cells by their derived keys): 40,000 cells take 7 s the first time on the laptop and 13 s on the work server, 90,000 take 8 s and 23 s; repeats are under a second on the laptop. Distinct pairs are fewer than cells in flat land (8,190 in 40,000 cells of the Hungarian plain, 36,641 in the Alps), which shortens the answer and not the reading, so the limit counts cells: `maxGridCells`, a setting of the service, 50,000 by default, reported in the catalogue's facts.

Built on the laptop: the service (`/selection` takes `ui_layout_scatterplot_selection_cells`, answers `reading`, `grid` or `too_large`; tests 20 pass / 1 pending) and the scatterplot page, on the identifiers proposed in [the term request](2026-12-04-handoff-metadata-store-selection-reading.md); the labels show placeholders until the terms exist. Checked by script: the Serbian box gives 2,880 grid cells with WorldClim and the empty message with Surveyed cells or EU-Trees4F; a box over the Alps gives 25,344 grid cells with WorldClim and CHELSA and 561 surveyed cells with EU-Trees4F, with the "reading changed" message; a box from France to Austria is refused (1,010,041 cells against 50,000). Not published.

**Terms created the same day** ([reply](2026-12-04-metadata-store-selection-reading-done.md)): the identifiers are the proposed ones, the default is the grid element. The pages were checked on them in the joint page (the row reads Cells / Drawing / Opacity; the read-outs say "2,880 grid cells", "No cells inside the selection", "Shape too large for grid cells: 1,010,041 > 50,000", "Reading changed to surveyed cells"; the disabled option's hover says "Not available from this climate source"). The reply's question on the grid ("whose centre lies inside") is what the service does. Open: whether a point read from the nearest surveyed cell under *Surveyed cells* with WorldClim or CHELSA needs the nearest-cell warning; left to the option's own definition unless Milko wants it.

## Iteration 31 — the warning follows the reading; the project region on the map (2026-12-04)

**The warning follows the reading** (Milko): whenever a map selection reads the surveyed cells, a warning says so, whatever the climate source, because the kind of data changes. The control shows Surveyed cells in every case where the survey answers (chosen, EU-Trees4F, grids not installed), so one condition on `ui_layout_scatterplot_selection_cells` covers them. The scatterplot now reports the reading to the joint page and to the map, whose captions evaluate it. The term change is requested in [this note](2026-12-04-handoff-metadata-store-surveyed-reading-warning.md); until it is applied the warning still shows with EU-Trees4F only.

**The project region** (Milko): nothing on the map said where the climate grids stop. The map draws the outline of the EUFGIS region (`metadata-external-databases/globals/geo/EufgisRegion.geojson`, 25 corners, copied to `maps/basemap/eufgis_region.geojson`) as a thin grey dashed line: a layer of its own in *Outlines and units*, with a legend entry and a check box after the Units slider, on by default, and no opacity control (Milko: a hard limit is always fully drawn). Checked on the WorldClim cells along three land sides: the grids stop on sides straight in longitude and latitude, not on great circles (up to 0.5° apart at mid-side), so every side is drawn with intermediate points before projection. A selection wholly outside the region reads "outside the project region" in place of "no cells inside the selection"; the scatterplot decides it from the same polygon. Built on the laptop on the identifiers proposed in the same note; the legend entry and the row show placeholders until the terms exist. The file lives under `maps/`, which is not in git: it goes to the servers with the map files.

**Terms created the same day** ([reply](2026-12-04-metadata-store-surveyed-reading-warning-done.md)), pages verified in the joint page: the warning mark stands beside the Cells switch and beside Draw with EU-Trees4F and with WorldClim under Surveyed cells, and is absent with WorldClim under Grid cells; the legend reads "project region", the check box "Project region"; a point at 60° E, 50° N reads "Outside the project region". Not published.

**Iterations 30–31 published on both servers on 2026-12-04, at Milko's word, before his validation:** on each the dictionary (work server by `metadata-store`, showcase copied from the laptop, 0 errors), the service (tests 19 pass / 2 pending; on the work server the base test failed once right after the upgrade and passed on the rerun), the pages, the region file with the map files, the base cache warmed for 58 pairs. The facts read grids true / limit 50,000 on the work server and false / 0 on the showcase server, where every selection reads the surveyed cells. Checked in a browser on the work server: the region is drawn and the Serbian box gives 2,880 grid cells with WorldClim.

## Iteration 32 — closing the map pane: the read-out of a shape, server settings, a stronger presence layer (2026-12-07)

Milko's last three points on the map pane (`scrapbook/2026-12-04 Aoolication revision-map-pane.md`), decided the same day.

**The read-out of a drawn shape.** The footer showed nothing for a box or polygon. It now shows the tool and the number of corners, the extent in latitude and longitude, the area (computed by the page on the sphere) and the elevation — mean, with minimum and maximum in brackets — from the WorldClim elevation of the 1 km cells whose centre lies inside (new route `POST /selection/elevation`). The elevation is held to the grid cells limit (reused, Milko) and is absent where the grids are not installed; above the limit the footer says so with both numbers. The Map selection row of the information window repeats the figures and lists every corner as latitude, longitude. Measured on the laptop: 2,880 cells 0.6 s, 25,344 cells 6.9 s the first time.

**Server-specific settings.** The mechanism exists since the grid cells limit: a setting of the service, reported in the catalogue's facts. The 5 km within which a point takes the nearest surveyed cell moved into it (`nearestCellKm`, fact `ui_layout_fact_nearest-cell-distance`). The default climate source stays in the pages until asked for.

**The presence layer.** Too pale among other layers or over a painted base map: most of a species' area has low values, which the ramp drew at a quarter opacity. Three stronger ramps can be tried with `?ramp=a`, `b` or `c` on the map page or the joint page; without the parameter the first ramp stays until Milko picks one. Suitability is not changed (Milko: perfect as it is). The test browser does not draw these rasters, so only Milko can judge them.

Service tests 21 pass / 1 pending. Terms requested in [this note](2026-12-07-handoff-metadata-store-shape-read-out.md). Laptop only.

**Milko's choice the same day:** ramp *b* (the same green, 80 % opaque at the lowest values, fully opaque from 0.3) is now the presence layer's ramp; the try-out parameter is removed. The footer is approved as built.

**Terms created the same day** ([reply](2026-12-07-metadata-store-shape-read-out-done.md)), identifiers as proposed. The pages now use the short labels: "Box, 4 corners · Latitude … · Longitude … · Area: 1,797 km² · Elevation: 521 m (142–1,374)", "Shape too large for its elevation (1,010,041 > 50,000)", and "Elevation" for a point and in the unit hover windows of both panes. Not published.

**Iteration 32 published on the showcase server on 2026-12-07, at Milko's word:** dictionary copied from the laptop (16,451 terms, 0 errors), service upgraded (tests 20 pass / 2 pending; one test, the base layer, failed when run straight after the upgrade and passed on the rerun, as on the work server on 2026-12-04 — the suite is better run after the cache is warmed), base cache warmed for 58 pairs, pages published. No grids there, so a shape reports corners, extent and area without elevation. The work server has the dictionary (by `metadata-store`) but not yet the service and pages.

**The drawing cursor** (Milko, 2026-12-07): the tool's blue dot stayed on the map where the pointer left it and read as a clicked point. It is hidden while the pointer is outside the map; a shape being drawn stays visible. The tool's layer is not one of the map's layers, so the map is asked to redraw (a first fix switched the layer without redrawing and changed nothing on screen). **Published on both servers the same day at Milko's word, with the rest of iteration 32 on the work server:** service upgraded there, cache warmed for 58 pairs, tests 20 pass / 2 pending, the Serbian box's elevation answered (521 m, 142–1,374), pages published on both.

## Iteration 33 — review of the scatterplot pane (2026-12-09)

Milko's review: `scrapbook/2026-12-09 Application review-scatterplot-pane.md`. Six decisions taken with him the same day, built on the laptop on proposed identifiers; terms requested in [this note](2026-12-09-handoff-metadata-store-scatterplot-pane-review.md). Not published.

- **Lines.** The check box left the common bar: the map always draws the line from a chosen unit's polygon to its far reference point; in the scatterplot the lines are a setting of the Units layer (`ui_layout_scatterplot_units_lines`, in place of `ui_layout_units_flag-lines`), also switched by the legend of the mean climate.
- **Legends.** The standard window on every entry (the layer's term; warnings stay on the layer's group). One units entry, a switch: "Units (present)", or "Units (future)" in the future colour; the same qualifiers on the base and species entries, from two label terms instead of pieces of other titles. The mean climate entry is a small open circle. The projection sentence is gone from the row: it becomes a conditional warning of the Scenario and Period labels.
- **A point is part of the map selection layer.** The legend switches it, *Hidden* hides it, the opacity applies; *Hexagon density* is disabled for a point with a hover that says why. It is still drawn last, as one mark.
- **Information window.** The map's table: species as heading; Climate, Axes, View (classes), Available layers with their counts, Country, Unit, Map selection, Units. Drawing time and zoom factor dropped.
- **Groups.** CLIMATE has a caption and three labels of its own; the popups show their current option (the Source popup the dataset record). Cursor moved into AXES. The whole pane is under the standard window.
- **Order.** Unchanged (base, species, map selection, units). One list in the code (`ORDER`) drives both the drawing and the order of the groups in Plot layers, ready for a reordering by dragging.

Milko's idea of the climate controls as one enumeration tree is a separate question to `metadata-store`: [note](2026-12-09-handoff-metadata-store-climate-tree.md).

Verified in a headless browser: reference and future legends, a point with and without a cell, the legend switches, the information table, the windows of the Source, Period and X popups, the joint page without errors.

**Clearing the map selection (Milko, same day).** The common bar's Map selection group is retired: it held only a second Clear button, and the map's Draw group and the scatterplot's Map selection group already describe what passes from the map to the scatterplot. The two remaining Clear buttons now act on both panes: on the map the drawing goes, the footer returns to its hint and the information window forgets the shape; on the scatterplot the map selection layer and its group go. Before, a clear made on the map left the scatterplot's layer and group in place, and a clear made on the scatterplot left the map's footer. No term changes.

**On the real terms, and the agreement of the two panes (same day).** `metadata-store` created the terms ([reply](2026-12-09-metadata-store-scatterplot-pane-review-done.md)); the pages were verified on them and the last group of Plot layers is captioned *Shared settings*. A change of source now keeps the scenario when the new source has it and moves to the period nearest in time, otherwise to the source's reference period ([follow-up](2026-12-09-handoff-metadata-store-scatterplot-pane-follow-up.md) for the wording). The information windows of both panes were compared on the joint page with nothing chosen, a species, a country, a unit, a point, a shape and a future period. Found and fixed: **the panes ignored the shared state the host sent while they were starting** (the map rebuilt its state after the message, so it read the flag on the distance alone, 41 flagged units against the scatterplot's 48, and both panes started at the public level whatever the host's level) — each pane now keeps what arrives while it starts and tells the host when it is ready, and the host answers with the shared state; the map's counts are written with thousands separators and carry the rule of the flag under them, as the scatterplot's; a point's coordinates have four decimals on both. Both windows now give the same country, unit, counts and rule in every state tried.

## Iteration 34 — the climate graph (2026-12-10)

`metadata-store` built the climate graph ([go-ahead](2026-12-10-handoff-metadata-store-climate-graph-go-ahead.md), [handoff back](2026-12-10-metadata-store-climate-graph-built.md)): the enumeration `env_climate_source` lists three source terms, each the root of a graph with the shared scenario terms as branches and the period terms as leaves; a source term names its dataset record by `_prop.std_dataset_code`.

The scatterplot reads it at start (`Dict.climateGraph()` in `dictionary.js`: the sources, then each source's two levels in one call) and builds the climates it offers from it (`fromGraph()`): the graph says which scenarios and periods a source has and which period is its reference one (the period under the reference scenario); the service's catalogue says which of them the installation holds, with their indicators, and gives the order of the popups. A climate of the catalogue that the graph does not list is not offered and is reported in the console; a dictionary without the graph (both servers, until they are loaded) leaves the catalogue's list as it is, so the page works on either. On the laptop the two agree on all 16 climates. Nothing changes on screen, and nothing in the state, the stored data or the service. The Source popup keeps the dataset records' titles and texts; the map's Future layer keeps its own two enumerations.

Not done: the service still validates a state against its own configuration, which holds the same sixteen paths. Reading them from the graph there would make the dictionary the only place where they are written; it waits for a decision.

**Published on both servers on 2026-12-10** (iterations 33 and 34, at Milko's word): the pages only, by `rclone` to the work server and `deploy/publish.sh … pages` to the showcase server. Both dictionaries already held the terms of the round and the climate graph; the panes' service is unchanged, so no cache was emptied. Checked on each in a browser session: the scatterplot's legend and captions on the new terms, the 16 climates read from the graph, the map's capitalised legend, the same units and flagged counts on both panes of the joint page (441 and 12 for *Fagus sylvatica*), no Map selection group in the common bar.

## Iteration 35 — what the browser remembers, and Reset all (2026-12-10)

Milko reversed the rule of 2026-11-12 (settings remembered, never the filter or the selections): the application reopens as it was left. Agreed the same day, after his question on shared computers (a page cannot know it runs in an internet café, so the design must not depend on it):

1. **The privacy level is never remembered**; it comes from the server each time.
2. **A restricted unit, chosen or selected, is written to the session memory only** (`sessionStorage`): it survives a reload and ends with the browser window. The public units of the same selection are kept.
3. **Everything else is remembered** (`localStorage`): species, country, unit, selected units, the shape or point drawn on the map and the Draw tool, every setting, the arrangement and the divider, the map view, the plot's zoom, the open layer settings. Not the map's own tab or window (browsers block a window opened without a click) and not Hide layers.
4. **Reset all**: a button at the end of the common bar, and in a pane opened on its own (in the map's own tab or window it asks the joint page, which closes that window). It erases both memories and reloads the page with only the parameters that say where to read (`api`, `dict`, `lang`, `debug`, `ramp`).
5. **A notice** for twelve seconds when work was restored, with Reset all beside it.
6. **Expiry**: an entry not written for 30 days is dropped at the next reading.
7. A link that names a species, country, unit or selection opens on those, not on the remembered work; what the server no longer offers at the level is dropped silently.

Code: `Store` in `panes.js` (`save` / `load` with a time stamp, `saveWork` / `loadWork` splitting the units between the two memories, `clear`, `reset`, `notice`). The joint page keeps the work and the layout; the map keeps its view, tool and drawing and draws it again at start, passing it on as if just drawn (the joint page repeats it to a scatterplot that becomes ready later); the scatterplot keeps its zoom. A pane opened on its own remembers its settings but not a filter of its own. For the portal: its logout should post `{ type: 'reset' }` to the joint page.

Verified in a browser session on the joint page: work set, page reloaded (all restored, notice shown), session memory emptied and reloaded (the restricted unit gone from the selection, the two public ones kept), Reset all (everything at its default, no work in memory). One of five runs came back without the drawing and the Draw tool after the reload and could not be reproduced; to watch in Milko's validation.

Terms requested: [`ui_layout_label_reset-all`, `ui_layout_label_restored`](2026-12-10-handoff-metadata-store-session-memory.md), and the existing texts that say what is remembered. The shared guidelines carry the rule (§7).

### Iteration 36 — a view opened from the manual (2026-12-10)

`metadata-store` created the two session-memory terms ([reply](2026-12-10-metadata-store-session-memory-done.md)); the pages were verified on them and the browser memory test passes again. Milko decided the same day that the application has its own manual with a tutorial, written here and stored by `metadata-store` ([handover](2026-12-10-handoff-from-metadata-store-application-manual.md)). Its one open question, how a tutorial step opens the application in the state it describes, is answered by a new parameter of the joint page: `?view=<JSON of a partial state, percent-encoded>`. The host hands it to both panes; each page lays the fields it knows over its defaults (`Store.applyView`); the scatterplot accepts the source as a single record key; the map frames `ui_layout_map_view` (WGS84 bounds, as the dictionary declares it) and draws a `ui_layout_map_selection`. While a view is open the browser's memory is neither read nor written and no restored notice is shown. A link to `#/manual/…` inside a term text opens at the dictionary application's address.

Checked in a browser session: a view with a species, a country, WorldClim SSP3-7.0 2041-2060, an X indicator, the stacked layout, map bounds over Italy and a drawn box opened with all of them on both panes, memory untouched. Laptop only. [Reply to `metadata-store`](2026-12-10-handoff-metadata-store-view-links.md).

**Published on both servers on 2026-12-10 at Milko's word** (pages only): the browser-memory round and the view links. `metadata-store` writes a view in a manual page as a fenced block, `view panes <words>` with the state as JSON, validated against `ui_layout_state` ([answer](2026-12-10-metadata-store-view-links-done.md)); the joint page names its window `panes` so that a view comes back to the same tab. Checked on each server: a view with *Fagus sylvatica* and Italy opened on both panes, Reset all present, memory left aside.

### Iteration 37 — the unit's hover window in sections (2026-12-10)

Milko: the window of a conservation unit was a run of lines, neither separated nor tied to what they describe. It is now one layout for both panes (`UnitTip` in `panes.js`, styles `.tip.unit`): a head with the unit number, "restricted" and the country; **Target species**, the scientific names in italics separated by semicolons (taxonomic convention, ready for names with authors); **Reference point**, with the flag's reason, the value on each axis, the elevation and the distance; **Area**, with mean (minimum–maximum) on each axis and the elevation. In a future period the two sections show the selected period and the present values in a second column. The map's window has the same sections with elevation and distance only, since the map does not know the axes; its footer keeps the one-line form. The window is placed so that it stays inside the pane.

Checked in a browser session on the scatterplot (present and future period) and on the map. Term requested: [`ui_layout_label_target-species`](2026-12-10-handoff-metadata-store-unit-window-sections.md), shown as a placeholder until it exists. Laptop only.

**Answer the same day** ([note](2026-12-10-metadata-store-unit-window-sections-answer.md)): the caption is the new data descriptor `gcu_pop_species-names`, titled *Species* (the species present in the unit; *target species* are those the unit pledged to monitor, which is another list), and the names are plain text, not italics, until author names are included (Milko). The pages follow; the records keep the key `species_list`. *Area* or *Unit area* is still open.

**Published on both servers on 2026-12-10 at Milko's word** (pages only; the dictionaries, loaded by `metadata-store` and Milko, already served `gcu_pop_species-names` and the title *Unit area*, [reply](2026-12-10-metadata-store-unit-area-title-done.md)). Checked on each server: the unit's window on the scatterplot and on the map shows the four parts with the captions *Species*, *Reference point*, *Unit area*. Rule recorded in the shared guidelines §6: the unit's hover window is read only, nothing in it is a link or opens a window.

### Iteration 38 — the order of the scatterplot's layers (2026-12-14)

Milko: the reader changes the order in which the four layers are drawn. One list, from back to front, is read by the drawing, by the rows of Plot layers and by the legend (`order()`; the field `ui_layout_scatterplot_layer_order` of the state holds the layers' terms, so it is remembered, set by a view and returned to its default by Reset all). In Plot layers the caption of a layer's row is the handle: a grip mark and the grab pointer show it; dragged past the middle of another row it takes that row's place at once, and the drawing follows when it is dropped. Two small arrows appear beside the caption for touch screens and the keyboard. A layer moves with what belongs to it (the envelope, the flags and lines); the chosen unit's ring, a point of the map and the cursor lines stay on top; in the Classes view the classified cells are drawn at the species layer's place. Shared settings stays last.

Checked in a browser session: arrows, a drag of the first row to the third place, the legend and the rows following, the order kept after a reload, set by a view, back to the default after Reset all. Term requested in [this note](2026-12-14-handoff-metadata-store-layer-order.md). Dropping the word "layer" from the four captions was considered and set aside by Milko the same day: the titles would become ambiguous. Laptop only; the map's layers are left for later.

**Term created and published on 2026-12-14** ([reply](2026-12-14-metadata-store-layer-order-done.md)): `ui_layout_scatterplot_layer_order` is a field of `ui_layout_state` with the default order as its constant, the four layers' terms being the elements of its enumeration; the dictionary does not refuse a layer written twice, the page does (a list that is not the four layers is ignored). Pages verified on the term on the laptop, then **published on both servers at Milko's word** (pages only; both dictionaries already served the term): on each the rows, the legend and the order followed a row moved by its arrow.

### Iteration 39 — the order of the map's layers (2026-12-14)

Milko, after trying the scatterplot's version: the same on the map, where seven layers in groups would take too many rows if each had its own. His design: two movements. A group's row moves up and down by its caption (grip, grab pointer, two arrows), a layer's block moves left and right inside its row by its name (a press that moves is a drag and does not switch the check box). A layer stays in its group; the first is at the back, rows top to bottom and blocks left to right. The project region is a row of its own (Milko); the rows are Atlas, EU-Trees4F, Project region, Outlines and units, which is today's stacking. One list in the state, `ui_layout_map_layer_order`, the seven layers' terms from back to front; a list that is not the seven layers with each group's layers together is ignored. The stacking is the layers' z-index; the base map stays under everything, the chosen unit and the drawing on top; the legend's entries follow. The dragging is a shared helper (`Reorder` in `panes.js`).

Checked in a browser session: a block dragged past its neighbour (check box untouched), a row moved by its arrow, a row dragged, the legend, the stacking numbers and the rows following, the order kept after a reload. The raster layers report ready and visible at their new places, but the headless browser does not paint them, so their stacking on screen is for Milko to see. Term requested in [this note](2026-12-14-handoff-metadata-store-map-layer-order.md). Laptop only.

**Milko's test and the publication, 2026-12-14.** Swapping Presence and Suitability makes their interaction much more visible (Milko). One flaw found by him: a block could be dragged from right to left but not from left to right, because it took its neighbour's place only past the neighbour's middle, which from the left lies beyond the block's own slider. Now a block takes the neighbour's place as soon as the pointer enters it, in the direction the pointer moves (`Reorder`). Term created by `metadata-store` ([reply](2026-12-14-metadata-store-map-layer-order-done.md)): `ui_layout_map_layer_order`, a field of `ui_layout_state` with the default as its constant; pages verified on it. **Published on both servers at Milko's word** (pages only; both dictionaries already served the term): on each the four rows, and Presence dropped just inside Suitability taking its place in the rows and in the stacking.

**Amended 2026-12-15 (Milko):** the project region goes back into the Outlines and units row, which holds three movable blocks: Project region, Chorology, Units. Three rows again. The order term and its default are unchanged (the region is first of its row, so still under the other two by default); only the page's rule of which layers stay together changed. Checked in a browser session: the region dropped on Units, Units dropped on Chorology, the row moved by its arrow, the legend following. Texts to bring back in [this note](2026-12-15-handoff-metadata-store-region-back-in-outlines.md). Laptop only.

### Iteration 40 — the map's layers faded together (2026-12-15)

Milko: with many layers the map is in effect two things, the base map and what covers it, and the reader needs to let the base map show through, at once or gradually. At once exists (Hide layers). Gradually is new: one slider beside the base map's selector (Milko's placement: it governs how much of the base map is seen; the legend row is crowded) multiplies the opacity of every layer above the base map by the same factor, the units and the chosen unit's polygon included. Each layer keeps its own setting, so the ratio among them holds and the slider back at full restores the map as set. The drawing stays; the legend's entries dim in proportion; Hide layers works as before. Like Hide layers it is not remembered: the map reopens at full. Also on 2026-12-15 the three rows of Map layers lay their blocks side by side with the names at one width, so that blocks start on the same lines whatever the Future block's width.

Checked in a browser session: at 50 every layer's opacity is half its own setting, at 100 the settings are back, nothing is written to the browser's memory. Built on the proposed identifier `ui_layout_map_layers-opacity` with a placeholder caption; the term is requested once Milko has tried it. Laptop only.

### Iteration 41 — Download: a pane as a figure (2026-12-15)

Milko: with so many layers, opacities and orders the panes will be used to make figures for papers; he wants the current zoom and position of either pane as a file, ideally SVG. Decided with him: scatterplot SVG and PNG, map PNG, both PNG at 1×, 2× and 4×; the control is a *Download* menu at the end of each pane's first row; legend and caption always included.

**Scatterplot.** `draw()` runs a second time into a stand-in for the canvas context (`Export.context` in `panes.js`) that writes SVG: paths, circles, texts, hexagons and the envelope are vector; small squares (the dots) are collected, and a run of more than 4 000 becomes one PNG at four times the plot, embedded in its place among the layers, fewer stay as rectangles. The axes are the page's own SVG, with their styles written in. A PNG is that SVG rendered at the scale asked. Checked headless for *Fagus sylvatica*: 1.4 MB SVG, one embedded picture, about 900 paths; the PNG renders.

**Map.** The live map is rendered once more at pixel ratio 1, 2 or 4 (`map.pixelRatio_`, restored after), the vector layers prepared anew, and the layers' canvases laid on one picture in order with their opacity and CSS filter (the grey base map). Checked headless at 2× and 4× with outlines, units, the layers' common opacity and the grey base map. **Not checked here: the raster layers (WebGL), which the headless browser does not complete; Milko's to try.** A tiled base map is enlarged, not refetched: declaring the tiles smaller to make the reprojection ask a deeper level was tried and fetched the same levels. The OpenStreetMap base got `crossOrigin: 'anonymous'`, without which the picture cannot be read back.

**Figure.** Under the pane: the legend's entries that are shown, read from the page's legend (`Export.legend`), a caption (species, climate, axes; on the map the future layer's settings) and, on the map, the credits (the base map's from the map, the data's written in the page for now: a question to `metadata-store`).

**Y axis.** The plot's left margin went from 62 to 84 px, so that the cursor's Y value sits between the axis title and the tick values and never over the title.

Terms requested: [`2026-12-15-handoff-metadata-store-download.md`](2026-12-15-handoff-metadata-store-download.md) (`ui_layout_label_download`, `ui_layout_download-format` and four elements). Laptop only.

**Tried and published (2026-12-15).** Milko tried the downloads, the map's raster layers included: "It works perfectly." Pages published on both servers; on each the scatterplot's figure and its PNG at 2× and the map's PNG at 2× were made headless, and the map's pixel ratio was back at 1 after. The terms are not yet in the dictionaries: the menu shows its stand-in words.

### Iteration 42 — Download as a mark over the pane; the common pane in three rows (2026-12-16)

Milko wants the interface settled before the manual's pictures are taken.

**Download.** The menu in the first row looked like every other control. It is now a round mark (⤓) over the top right corner of the map and of the plot, faint until the pointer is on it; pressed, it lists the formats under the heading *Download*. It lies over the pane and is not in the figure, which is built from the layers. The events on it are stopped, so the pane under it neither draws, zooms nor hovers. `Export.bind(host, formats, make)` in `panes.js`.

**Common pane.** Two layouts were proposed (two rows by purpose; three rows with a caption column). Milko chose the three rows: 35 px more, but every control has a place and is found. Rows: *Units* (search, chips, counts; Selected units), *Flag reference point* (three thresholds), *Page* (Coordinates privacy; Panes, Windows; Reset all at the right end). The *Search*, *Layout* and *Restriction level* words are no longer shown. A grid of two columns in `linked.html` (`#bar.rows`); the groups inside a row keep together with a thin line between them. If it does not prove tidier, the two-row layout is the fallback.

Checked headless: three captions on three lines, bar 91 px high at 1500 px; both marks open their menus; a PNG at 2× made through the mark. **Not checked: the public servers' variant, where the privacy level is shown as a fixed value.** Terms: the download note amended (it was not yet answered) and `ui_layout_label_page` requested in its section 5. Laptop only.

**Accepted and published (2026-12-16).** Milko: "It now looks a lot tidier, the eye easily identifies the information when one makes the screen smaller." Pages published on both servers with the version stamps; the five page files served are identical to the laptop's. On both: three rows at 91 px, the privacy level shown as the fixed value *Public* in the Page row, the scatterplot's mark with its four formats, the panes addressed by their stamps. The map's mark with its three formats was opened on the work server; on the showcase it was present, but the map had not finished starting within the check's wait: the line from the laptop was slow that evening (40 KB/s on a static file, 17 s for the work server's units).


### Iteration 43 — A press closes the hover window; the shift arrows made readable (2026-12-17 … 2026-12-18)

**Hover window (2026-12-17).** The hover window of the download mark covered the menu the press opens. Rule, in the shared guidelines §6: a press on an element that acts (a button, a mark, a selector, a field, a switch) closes its hover window at once; it returns after the pointer has left and come back. Published on both servers the same day.

**Shift arrows (2026-12-18).** Milko, writing the manual's outline: with points the arrows of the map selection could not be told from the cells, with grid cells they made a green spot, and the units' arrows were at the limit. Now, for the map selection: up to 40 cells one thin arrow per cell, darker than the cells and over them; above that the cells are gathered by where they start on the screen (squares of 34 px) and each group gets one arrow, its mean shift; with more than one cell a thick arrow over a white halo for the whole selection; arrows with hexagons too. For the units: a darker orange-brown; the more units shown the fainter each arrow (plain up to 40, never below 0.4 of plain); the selected and the chosen units' arrows always plain. Checked headless on a large area (2,073 surveyed cells), a small one (24) and a grid selection (216 grid cells); the units only with all 441 of *Fagus sylvatica*. Accepted by Milko ("The shift arrows are good now"). The text of `ui_layout_scatterplot_layer_arrows` says "each cell selected on the map gets an arrow": a correction goes to `metadata-store` with the manual's first handoff.

### Iteration 44 — Three faults found while writing the manual and taking its pictures (2026-12-18)

**A view that names a scenario and a period finds its source.** A dataset key is the record key of an installation, so a view of the manual cannot name the source; the scatterplot now takes the one climate that has the scenario and the period (`scatter-d3-canvas.html`, after `Store.applyView`).

**A polygon is sent with its outer ring counter-clockwise.** The database follows S2: a ring drawn clockwise encloses everything outside it, so the same Pyrenees polygon read 1,441 surveyed cells one way and 249,094 the other. `service.js` turns every polygon before `/selection` and `/selection/elevation` (`wound`: outer ring counter-clockwise, holes clockwise; a flat test, valid for shapes of the size drawn on a map of Europe). Rule agreed with Milko: a box and a hand-drawn polygon contain what is inside them; "everything except" would be an explicit choice with its own term, never the direction of the hand. The same turn in the service's selection route only (never for polygons that come from a source) waits for the next service change. A view's drawing is named by its shape when no drawing tool is stored (the footer read "null, 6 corners").

**A unit named by a view, or kept from the last session, gets its outline on the map at start**, and a view that names no map window is framed on it (`goToUnit(frame)`).

Published on both servers on 2026-12-18; the served `service.js`, `map-openlayers.html` and `linked.html` are identical to the laptop's, and both fixes were tried on each server.

## Iteration 45 (2026-12-18): a mark that opens the manual

Milko asked for an icon button on the common pane that opens the manual. Built in `linked.html`: a round mark with an open book at the top right corner of the common pane, in the look of the panes' Download mark (`.dlmark`), a link to `#/manual/scatterplots` on the dictionary site (`Info.SITE`) in the dictionary's tab; the first row leaves it room. Term requested: `ui_layout_label_manual` ([note](2026-12-18-handoff-metadata-store-manual-mark.md)); the words "Open the manual" stand in until it exists. The term was created the same day and the page published on both servers at Milko's word (served `linked.html` identical to the laptop's; the mark links to each server's own dictionary site).

## Iteration 46 (2026-12-18): the polygon turn in the service

The rule agreed in iteration 44 (a box and a hand-drawn polygon contain what is inside them) is now in the service: `POST /selection` and `POST /selection/elevation` turn each ring to the standard winding before reading; polygons from a source are never turned (`climatic-niche-service` `9b5d2f2`). Laptop: upgraded in place, configuration kept, tests 22 pass / 1 pending of 23, a clockwise and a counter-clockwise Pyrenees polygon sent raw to the service both give 1,441 surveyed cells; base cache warmed. The servers keep the earlier service, on which the pages' own turn (`service.js`) gives the same result.

## Iteration 47 (2026-12-19): the dark mode (two trials on the branch `dark-mode`, then the switch)

Milko asked whether the application could have a dark mode in the manner of Safari's Adaptive Dark Mode (Safari 27.3; [article](https://webkit.org/blog/18541/introducing-adaptive-dark-mode/): the luminosity of colours is inverted and the hue kept; canvas content is left light). First trial, not on `main`: `Theme` in `panes.js`; `?theme=dark` on the top page puts one SVG colour matrix over the whole body (Y' = 0.93 − 0.82·Y, colour' = colour + Y' − Y, in sRGB), so the bars, the canvas of the scatterplot and the map all follow without any colour being moved. The figures of Download are drawn apart and stay light. Seen by injection on the work server's page (the laptop's database was not running): bars, scatterplot, grey OpenStreetMap, hillshade and boundaries read well; weak points are the yellow of the *Stable* class (a dark olive) and OpenTopoMap (its relief colours turn pink). Not done: gathering the written colours onto the palette (planned as the first step, set aside because the matrix needs none of it), a control and its term, the `color-scheme` declaration for Safari, a pane opened in its own tab without the joint page.

**Second trial, the same day (after Milko's screenshots of Chrome with the first trial and of Safari).** The screenshots showed that Safari recolours only the page's styles and leaves what is drawn, and that the matrix over everything also turned the map's ramps (a strong suitability became pale). `Theme` now works Safari's way, by the page itself: at load it reads the stylesheets and writes one stylesheet of recoloured rules (lightness inverted, hue kept; white becomes `#1f1f1f`, the bars `#262626`, as measured in Safari), with `color-scheme: dark` for the native controls. A grey is always recoloured; a colour is recoloured where it is text and kept where it is a mark, unless pale. The palette's layer colours are kept (units, flags, classes, map selection, the map's layers), in the drawing and in the legends alike; two have a value of their own (`--species` `#5f95ec`, `--accent` `#62adff`, the blue of Safari's sliders). The map is not touched (the grey OpenStreetMap is a shade dimmer, being drawn at 70 % over the page's ground). The scatterplot's dark lines (arrows, envelope, rings, cursor, hexagon ramps) ask `Theme.ink()`; `Theme.light(fn)` gives the light styles back while a figure of Download is drawn. Reset keeps `theme`. Seen on the laptop, headless: France with suitability, the future classes with arrows, the status window and a unit's hover window, the downloaded figure's colours (all the light ones). Not seen: Safari itself, a pane in its own tab, the other base maps, drawing on the map.

**The switch, and the merge (Milko: "I like the colours you chose… a setting to ease the application on the eyes… an icon button in the common pane that would switch both panes in the event these were in different tabs or windows… we could merge the branch in the main branch").** A second round mark at the top right of the common pane, a crescent moon to the left of the manual's, filled while dark; term requested as `ui_layout_label_dark-mode` ([note](2026-12-19-handoff-metadata-store-dark-mode.md)), the words "Dark mode" standing in. `Theme.toggle()` writes the choice in the browser (`panes-theme`, beside the state and not cleared by *Reset all*); every page of the application hears the browser's storage event and follows at once, a pane inside the joint page as well as one in its own tab or window; the scatterplot draws again on `themechange`. `?theme=dark` remains for a browser that remembers no choice. The default is light. Seen on the laptop, headless: a press turns the joint page and both panes dark, a second press light, the choice is read back by a pane opened alone. Merged into `main`; not on the servers.

**The term and the declaration (same day).** `metadata-store` created `ui_layout_label_dark-mode` as proposed ([reply](2026-12-19-metadata-store-dark-mode-done.md)); it is in the three dictionaries and the mark reads it. The pages now declare `color-scheme: only light` (a `meta` in the head and the palette's first line), so that a browser's automatic dark mode leaves them alone; the dark mode's own stylesheet answers `color-scheme: dark`. Not seen in Safari by me.

**The declaration withdrawn (2026-12-19, Milko: "I am unable to use the page on Safari with Adaptive Dark Mode").** The static `color-scheme: only light` (the `meta` and the palette's first line) is removed: the pages say nothing about their colour scheme while light, so Safari's Adaptive Dark Mode acts on them as on any page, and the moon mark alone sets the application's own dark mode. The dark mode's stylesheet keeps `color-scheme: dark`, which holds only while the moon is on (it gives the native controls their dark look).
