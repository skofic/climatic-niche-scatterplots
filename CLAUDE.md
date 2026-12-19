# CLAUDE.md

Authoritative context for working in **`climatic-niche-scatterplots`** (named `indicator-pair-scatterplots` until 2026-11-23). Read this first in every
session. The original brief is [`notes/Indicator Pair Scatterplots.md`](notes/Indicator%20Pair%20Scatterplots.md);
this file is the **living plan** derived from it and is amended as decisions are reached.

---

## 1. What this project is

This repository is built for the **[EUFGIS](http://www.eufgis.org)** portal (the European forest
gene conservation unit information system) within the
**[FORGENIUS](https://www.forgenius.eu)** project.

> **Mission:** build a database of tree species observations and environmental data, and use it to
> generate **tree species distribution maps** and **climatic niche scatterplots** (named *indicator pair scatterplots* until 2026-11-23), both served as
> web panes that work stand-alone *and* embedded in the existing EUFGIS TYPO3 portal.

The work follows the four-phase plan in section 5; phases 1 and 2 are complete, 3 and 4 run together.

---

## 2. Background

Two studies provide the scientific basis:

- **[EU-Forest](https://www.nature.com/articles/sdata2016123)** — a high-resolution pan-European
  tree occurrence dataset (genus and species level, ~1 km grid).
- **[EU-Trees4F](https://www.nature.com/articles/s41597-022-01128-5)** — joins the EU-Forest
  occurrences with present and modelled future environmental data to produce
  [tree species distribution maps](https://www.nature.com/articles/s41597-022-01128-5/figures/2) and
  [indicator pair scatterplots](https://www.nature.com/articles/s41597-022-01128-5/figures/1).

A third source turned out to matter as much as the first two (found in Phase 1, item 1):

- **[European Atlas of Forest Tree Species](https://forest.jrc.ec.europa.eu/en/european-atlas/)**
  (San-Miguel-Ayanz et al. 2016, JRC) — built from the same harmonised plot data as EU-Forest. It
  publishes, per species, the 1 km **relative probability of presence** map (C-SMFA model), the 1 km
  **maximum habitat suitability** map (RDS-MHS model), chorology polygons, and the **autoecology
  diagrams** that are the model for our scatterplots. See
  [`notes/2026-10-29-phase1-01-eu-forest-study.md`](notes/2026-10-29-phase1-01-eu-forest-study.md).

### The two products

1. **Climatic niche scatterplots** (web pane). Three layers, bottom to top:
   - *Base* (grey dots): indicator pair values for **all** occurrence locations.
   - *Species* (coloured dots): indicator pair values for occurrences of the **target species**.
   - *Units* (not in the paper's figure): the EUFGIS **gene conservation unit (GCU)** locations.
   Example images: `notes/scatterplot-example-simple.jpeg`, `notes/scatterplot-example.png.webp`.
2. **Tree species distribution maps** (web pane), as in the
   [EU-Trees4F figure](https://www.nature.com/articles/s41597-022-01128-5/figures/6), with the GCU
   locations added as a top layer.

### The improvement we are after

EU-Trees4F used **WorldClim 1.4**, which is obsolete. The goal is to replicate the workflow with
**[WorldClim 2.1](https://www.worldclim.org/data/worldclim21.html)** and/or
**[CHELSA](https://www.chelsa-climate.org)** data, both of which already exist as grids in the
`GeoService` database (see section 3).

---

## 3. Ecosystem

EUFGIS is an [ArangoDB](https://arangodb.com) backend (Milko develops it) with a
[TYPO3](https://typo3.org) portal UI built by an external company. All backend repositories share
one ArangoDB instance (`http://localhost:8529`), distinguished by database name.

| Repo / resource | Role for this project | Local path |
|---|---|---|
| **`climatic-niche-scatterplots`** (this repo) | Data + web panes for scatterplots and distribution maps | `/Users/milko/Local/Development/Git/Projects/Metadata/climatic-niche-scatterplots` |
| **`climatic-niche-service`** | **This project's Foxx service**, installed in `GeoService` at `/panes` (since 2026-11-09): the read API of the panes on the `ui_layout_state` vocabulary (catalogue, base layer, species cells and units, selection, classes, units index and geo, maps, state validation, health); setup creates the `Scatter*` collections and named indexes idempotently; its `README.md` and `MILKO.md` document it. GitHub [`skofic/climatic-niche-service`](https://github.com/skofic/climatic-niche-service) | `/Users/milko/Local/Development/Git/Projects/Metadata/climatic-niche-service` |
| **`metadata-external-databases`** | Ingestion side of the `GeoService` database: environmental grids incl. **WorldClim 2.1** and **CHELSA** covering the project region. Read its `CLAUDE.md` for the database layout and credentials. `GeoService` on the work server is the only reference database (`NeoGeoService` was erased). | `/Users/milko/Local/Development/Git/Projects/Metadata/metadata-external-databases` |
| **`skofic.io`** | The showcase server's configuration and installation recipe (Compose, Caddy, users, fail2ban, slim export / import). Split out of this repository's `deploy/` on 2026-11-13. Not on GitHub yet | `/Users/milko/Local/Development/Git/Projects/Metadata/skofic.io` |
| **`metadata-store`** | Central data dictionary: standards and metadata used by all project databases | `/Users/milko/Local/Development/Git/Projects/Metadata/metadata-store` |
| **`species-distribution`** (v1, reference only) | The earlier attempt at the scatterplot data side, see section 4; GitHub [`skofic/species-distribution`](https://github.com/skofic/species-distribution) | `/Users/milko/Local/Development/Workshop/species-distribution` |
| **`ecological-niche-data`**, **`ecological-niche-service`** (installed as Foxx `scat` in `GeoService`), **`ecological-niche-scatterplots`** (v2, 2025–2026, **proof of concept, not vetted; reference only, do not build on it**) | A second prior attempt built on EU-Trees4F at 5′: `OCCURRENCE` (species probabilities per grid point, current and future), `PAIRS` (EU-Trees4F climate indicators per cell), `CHOROLOGY`; a Foxx API with `/species`, `/map`, `/pair` incl. per-unit routes; a Flask + Plotly prototype. See [`notes/2026-10-30-phase1-03-geoservice-study.md`](notes/2026-10-30-phase1-03-geoservice-study.md) §6. GitHub `skofic/ecological-niche-{data,service,scatterplots}` | `/Users/milko/Local/Development/Workshop/ecological-niche-data`, `/Users/milko/Local/Accounts/ArangoDB/Apps/_db/GeoService/scat/APP`, `/Users/milko/Local/Development/Projects/EUFGIS/ecological-niche-scatterplots` |
| **GeoService Foxx services** (`env`, `grid`, `area`, `scat`) | The served read API over `GeoService` (`/chelsa/click`, `/worldclim/click`, `/data/climate` per unit, `/hash`). **From the previous GeoService version; to be updated** (`Dataset` changed most). This project will write its own Foxx service, future base of the new GeoService service | `/Users/milko/Local/Accounts/ArangoDB/Apps/_db/GeoService/<service>/APP` |
| **Local EU-Trees4F data** | The published dataset (`EU-Trees4F_dataset`: `ens_clim`, `ens_sdms`, `single_models`, `pngs`), the paper PDF, the FORGENIUS D4.7 deliverable, and **`Reproducibility_scripts`** (R functions, `maxent.jar`, chorology shapefiles, climate / soil / land-use predictors, species occurrences) | `/Users/milko/Local/Development/Workshop/EU-Trees4F` |

**Cross-repository facts** (which server runs what, behind what): [`../shared/deployments.md`](../shared/deployments.md) — read it before assuming anything about a server; do not copy its content here.

GitHub: [`skofic/climatic-niche-scatterplots`](https://github.com/skofic/climatic-niche-scatterplots).

---

## 4. Prior work (v1) — reference only

[`notes/old-version-readme.md`](notes/old-version-readme.md) is the README of an earlier attempt at
the scatterplot **data** side (the `species-distribution` repository, see section 3). It is a useful head start for the Data Plan, but it must be
**re-evaluated, not imported blindly**. What it did:

- Three layers as ArangoDB collections: **CHELSA** grid (base), **EU-Forest** occurrences crossed
  with the CHELSA grid (species), **EUFGIS** GCU shapes crossed with the grid (units).
- Pair collections named `<pair prefix>_<chelsa|eu|eufgis>_<full|round>`, keyed by the hash of the
  indicator pair values, with a `count` weight (usable for heat maps), `properties` holding the pair,
  plus `species_list` (EU-Forest) or GCU id lists (EUFGIS).
- `_full` = full resolution; `_round` = values binned by an interval per axis to cut point counts.
- A `Stats` collection with min / avg / max per indicator and per pair collection.

Known problems it documented, which this project must solve properly:

- **Point volume**: temperature × precipitation for CHELSA alone is >27 million points. Rounding was
  the v1 answer; binning / density rendering on the display side is the likely v2 answer.
- **Long AQL queries from Node.js timed out** unpredictably; v1 fell back to shell scripts.
- All indicators used had to be indexed in the CHELSA collection or aggregations were unworkable.

---

## 5. Plan

Phases run **in order, one item at a time**. Each phase ends in decisions that are recorded here
(with the date) and that may amend the following phases.

### Phase 1 — Scientific study
**Status: complete (2026-10-29 … 2026-10-30). All four items done, all decisions confirmed. Phase 2 is next.**

1. Study the **EU-Forest** project and data.
   1. Its distribution maps show species as **continuous areas** rather than the point occurrences in
      the data. Understand how that was done and what additional datasets were used to interpolate /
      spread the points, so the technique can be replicated.
      → **Done.** Study note: [`notes/2026-10-29-phase1-01-eu-forest-study.md`](notes/2026-10-29-phase1-01-eu-forest-study.md).
      EU-Forest publishes 1 km cell centroids (EPSG:3035) only; the continuous maps are the Atlas
      RPP / MHS rasters (modelled, not interpolated); the Atlas autoecology diagram defines our
      scatterplot, with the base layer = all surveyed plots including absences.
2. Study the **EU-Trees4F** project and data.
   1. Understand the process used to **join occurrence data with environmental data**, so it can be
      replicated with WorldClim 2.1 and/or CHELSA.
   2. Understand how the **continuous colour maps** were obtained (same question as 1.1).
   3. Select the **indicator pairs** that make scientific sense for the scatterplots.
   → **Done.** Study note: [`notes/2026-10-30-phase1-02-eu-trees4f-study.md`](notes/2026-10-30-phase1-02-eu-trees4f-study.md).
   The join is a containing-cell raster lookup on a 5′ WorldClim 1.4 (1961–1990) grid; the maps are
   biomod2 ensemble-SDM probability surfaces (6 algorithms, MESS mask, chorology mask, MigClim
   dispersal, land-use clip); core pairs proposed: annual T × annual P, summer T × summer P,
   continentality × winter P, with the two remaining Atlas pairs added on the 1 km sources.
   FORGENIUS D4.7 already placed 1 706 single-species GCUs (42 species) in the EU-Trees4F climate space.
3. Study `metadata-external-databases` and the `GeoService` database, in particular the WorldClim and
   CHELSA grids covering the project region.
   → **Done.** Study note: [`notes/2026-10-30-phase1-03-geoservice-study.md`](notes/2026-10-30-phase1-03-geoservice-study.md).
   Both grids are loaded and validated on the work server (27.1 M CHELSA cells 1981–2010, 26.2 M
   WorldClim cells 1970–2000, one SSP3-7.0 future each), awaiting the production cutover; cell keys
   are derivable offline, so the batch join can be key lookups instead of v1's geo query; `Units`
   carries a climate probe point per unit; CHELSA has no monthly radiation. A second prior attempt
   (v2, EU-Trees4F-based, 2025–2026) was found, see the ecosystem table.
4. Study `metadata-store` for the metadata and standards used across project databases.
   → **Done.** Study note: [`notes/2026-10-30-phase1-04-metadata-store-study.md`](notes/2026-10-30-phase1-04-metadata-store-study.md).
   Every property name is a term GID; all loaded climate variables have terms, our derived axes do
   not yet; dataset records follow the `std_dataset` target shape; species are Latin binomials
   reconciled against the EUFGIS `taxa` collection. Dictionary corrections for the `metadata-store`
   Claude: [`notes/2026-10-30-handoff-metadata-store-climate-terms.md`](notes/2026-10-30-handoff-metadata-store-climate-terms.md).

**Questions to answer**
- Can the old WorldClim 1.4 data be substituted with other sources?
- Given the occurrence dataset, can we build a system that is fed environmental data and generates
  both distribution maps and indicator pair scatterplots?
- If not, can the existing EU-Trees4F data be used to generate the maps and scatterplots?

**Things to keep in mind**
- Solutions must have a **scientific background**; any deviation from the published workflow must
  be backed by scientific evidence.
- We need **grid data** (or equivalent) because users must be able to indicate a location on the map
  and see that location rendered in the scatterplot.
- Note from the first read of the brief (2026-10-29): the scatterplots need only a climate-grid
  lookup at occurrence points, whereas the EU-Trees4F maps are **species distribution models**
  (MaxEnt / ensembles with chorology masks and soil / land-use predictors), i.e. a modelling exercise
  rather than an interpolation. Phase 1 must size that honestly; reusing the published EU-Trees4F
  rasters for the maps while recomputing the scatterplots with current climate data is a legitimate
  outcome of the Data Plan.

### Phase 2 — Data plan
**Status: complete (2026-10-30 … 2026-10-31). All nine steps done, future climate loaded, the three closing items decided. Phase 3 is next.** (plan: [`notes/2026-10-30-phase2-data-plan.md`](notes/2026-10-30-phase2-data-plan.md) §6; coverage: [`notes/2026-10-30-species-coverage.csv`](notes/2026-10-30-species-coverage.csv); term requests: [`notes/2026-10-30-term-requests-derived-indicators.md`](notes/2026-10-30-term-requests-derived-indicators.md); comparison: [`notes/2026-10-30-phase2-step9-source-comparison.md`](notes/2026-10-30-phase2-step9-source-comparison.md)).

What is in `GeoService` now (laptop): `ScatterSpecies` 271 taxa (242 EU-Forest, 67 EU-Trees4F, 43 Atlas, 123 unit target species, 4 synonyms folded); `ScatterOccurrences` 250 569 cells with EU-Trees4F, WorldClim 2.1 and CHELSA 2.1 blocks, **present and future**, nested `properties.<source>.<period>[.<model>.<ssp> | .<rcp>]` (EU-Trees4F 1961–1990 + 1991–2020 / 2021–2050 / 2051–2080 × RCP 4.5 / 8.5; WorldClim 1970–2000 + four periods to 2100 under MPI-ESM1-2-HR SSP3-7.0, future temperature indicators from (tasmax + tasmin)/2, no future radiation; CHELSA 1981–2010 + three periods to 2100, same model and scenario); `ScatterCells` 251 234 climate cells with the same per-period blocks; `ScatterUnits` 3 669 units (340 restricted, climate only; every unit carries `gcu_loc_climate_distance` and, since 2026-11-24, `gcu_loc_climate_area`, the mean climate over its polygon, with `gcu_loc_climate_area_min` / `_max` since 2026-11-25; the unrestricted ones `gcu_loc_climate`); `ScatterMaps` 2 515 manifest documents (EU-Trees4F SDM-ensemble COGs 2 211, Atlas RPP 39 and MHS 27 COGs at 1 km EPSG:3035, chorology GeoJSON 238); ten `Dataset` records (EU-Forest, EU-Trees4F predictors incl. future and maps, Atlas RPP, MHS, chorology, and one per Scatter collection, with `count` filled). **The seven derived indicators are stored** (terms created in `metadata-store` on 2026-10-30, commit `b06aee3`; all three collections reloaded with `--on-missing fail`, 0 errors; the EU-Trees4F predictors Dataset record completed). Known data facts: 1 715 occurrence cells lie outside the land mask and have no 1 km climate; 26 unit target species (e.g. *Fagus orientalis*, 28 units) match no source; one unit (ESP00372) repeats a species in `Units.species_list`; EU-Trees4F rasters store temperatures × 10 and seasonal precipitation as three-month totals; the published EU-Trees4F dispersal binary rasters (804 files) carry no projection and get EPSG:3035 assigned at conversion; **EU-Trees4F names four Sorbus species by their modern genera** (Aria edulis, Cormus domestica, Borkhausenia intermedia, Torminalis glaberrima) — folded into the Sorbus names by `data/species-aliases.json` in `ScatterSpecies`, the maps manifest and the suitability loader, so every lookup goes by the accepted name.

Compile the Phase 1 findings into a proposal:

1. What data can we use?
2. Advantages and issues of each data choice.
3. Where does the data come from? Can the `GeoService` database be used?
4. Settle on one solution.
5. Data collection plan.

Outcome: the plan to collect and compile the data, probably into a database — `GeoService` if the
data matches what is already there, otherwise a new database for this task.

### Phase 3 — Display plan
**Status: the panes are built and reviewed; work continues round by round.** Every round since 2026-10-31 is one numbered iteration of [`notes/2026-10-31-phase3-display-plan.md`](notes/2026-10-31-phase3-display-plan.md) (iteration 47 on 2026-12-19); the status paragraph that stood here until 2026-12-15 is in [`notes/progress-history.md`](notes/progress-history.md).

- **The pages** are in `examples/`: `linked.html` (the joint page, host of the shared state), `map-openlayers.html` (OpenLayers), `scatter-d3-canvas.html` (D3 + Canvas), with `panes.js`, `panes.css`, `dictionary.js` (texts, options and defaults from the dictionary's `metadata/ui`) and `service.js` (the panes' Foxx service, `/_db/GeoService/panes`). Run them with `node examples/serve.mjs 8080` → http://localhost:8080/examples/linked.html .
- **Every label, option, hover and default comes from the dictionary**; the state is keyed by term identifiers and declared by `ui_layout_state`. A new control means a term requested from `metadata-store` by a handoff note; the page is built on the proposed identifier meanwhile.
- **Decisions that shape the display:** the species layer and its envelope stay at the reference period, units and the map selection move with the climate (2026-11-09, 2026-11-13); default climate EU-Trees4F, reference period (2026-11-12); the reference point flag compares the point with the minimum and maximum of the unit's area, plus the distance (2026-11-25); the browser remembers the work and the settings, never the privacy level, restricted units for the browser session only (2026-12-10); the order of the layers on both panes is the reader's (2026-12-14).
- **Headless checks:** `node scrapbook/cdp-run.mjs <url> [--shot f.png] [--wait ms] <expr>…` (one run at a time; it does not paint the map's raster layers).

1. Users must be able to navigate the maps.
2. Users must be able to zoom on areas of the scatterplot.
3. Is it feasible to create maps and scatterplots on the fly from database data?
4. What share of the data can be dynamic and what must be static?
5. Do we use GeoTIFF maps as the base?
6. Which technologies draw the plots? (Milko knows **D3.js**; it can do virtually anything,
   including **other graph types that convey the same message** as the scatterplots — relevant given
   the point volumes in section 4.)
7. Final decision on all of the above.

Outcome: a set of examples to choose from, the chosen libraries, and the technical foundations.

### Phase 4 — Serve plan
**Status: published on two servers and reviewed section by section by Milko since 2026-11-30; the manual is next.** The history of this phase until 2026-12-15 is in [`notes/progress-history.md`](notes/progress-history.md); the server notes are [`notes/2026-11-11-work-server-publication.md`](notes/2026-11-11-work-server-publication.md) and [`notes/2026-11-12-showcase-host.md`](notes/2026-11-12-showcase-host.md).

- **Work server:** `https://work.eufgis.org/panes/examples/linked.html` (public level only; 16 GB since 2026-12-02). Pages by `rclone sync examples ":sftp,host=node70438-work-eufgis-1.j.scaleforce.net,port=11021,user=milko,key_use_agent=true,known_hosts_file=none:/files/examples" --exclude serve.mjs`; its dictionary is loaded by `metadata-store`; its nginx and container belong to the administrator.
- **Showcase server:** `https://panes.skofic.io/examples/linked.html`, dictionary interface at `https://dictionary.skofic.io` (Milko's own server, configuration in `../skofic.io`; no restricted coordinate on the machine; a request-rate guard). Pages by `sh deploy/publish.sh root@62.83.125.116:/opt/panes pages`; its dictionary is imported by Milko.
- **A publication is usually pages only.** Run `node deploy/stamp.mjs` first (version stamps on scripts, styles and panes, against the servers' one-hour browser cache; `publish.sh` runs it, the work server's `rclone` does not). After a service upgrade: run the service tests and warm the base cache (`deploy/warm.mjs`). Map files travel with `publish.sh` (2.45 GB, rarely).
- **The way of working (since 2026-11-30):** Milko reviews or asks; I return a plan and the terms needed before building; I build on the laptop on proposed identifiers and write a handoff note in `notes/` that Milko carries to `metadata-store`; its reply comes back as a note; I verify the pages on the terms; **nothing goes to either server without Milko's word**, and the ssh key is unlocked by him in his own Terminal (`SSH_AUTH_SOCK=<this session's value> ssh-add ~/.ssh/id_ed25519`). `metadata-store` is read-only for this session.
- **State on 2026-12-16:** both servers hold the map rows and the layers' common opacity (iterations 39–40, published 2026-12-15). **Download** too (a pane as a figure: scatterplot SVG / PNG, map PNG at 1×, 2×, 4×; `Export` in `panes.js`; iteration 41, tried by Milko and published the same day): its terms ([request](notes/2026-12-15-handoff-metadata-store-download.md), [reply](notes/2026-12-16-metadata-store-download-done.md)) are in the three dictionaries since 2026-12-16 and the pages read them; the credits in the map's figure stay written in the page (a dataset record has no short citation). **Published 2026-12-16 (iteration 42), the common base version on laptop and both servers:** Download as a mark over each pane's top right corner; the common pane in three captioned rows (*Units*, *Flag reference point*, *Page*); the version stamps.
- **Next:** the application's manual, written here in `manual/` and stored by `metadata-store` (rooted at `scatterplots`; [handover](notes/2026-12-10-handoff-from-metadata-store-application-manual.md), shared guidelines §10; a view opens the panes with a fenced block `view panes <words>` holding a partial state). **All 31 pages are drafted with their 36 pictures (2026-12-18)**, following [`notes/2026-12-18-manual-developed-outline.md`](notes/2026-12-18-manual-developed-outline.md); the keys are agreed with `metadata-store` ([answer](notes/2026-12-18-metadata-store-manual-outline-answer.md)). **Delivered and stored on the laptop (2026-12-18):** `metadata-store` checked it ([reply](notes/2026-12-18-metadata-store-manual-delivery-done.md)), eight places where pages and terms disagreed were settled ([answer](notes/2026-12-18-handoff-metadata-store-manual-eight-places.md), [done](notes/2026-12-18-metadata-store-manual-eight-places-done.md): three pages and eleven term texts corrected), and the 31 pages, 36 pictures and 6 views were read in the dictionary's interface. A mark at the top right of the common pane opens the manual (iteration 45, term `ui_layout_label_manual`, in the three dictionaries; published on both servers 2026-12-18, where the manual's 31 pages are deployed too). Milko is reading it: his remarks are answered by notes to `metadata-store`, which stores and deploys the pages. Pictures are *Fagus sylvatica* in France on the work server, taken by `scrapbook/shot.mjs` (GPU on, paints the rasters) with `scrapbook/pic-helper.js`, `pic-save.py`, `pic-join.py`. Three faults found on the way are fixed and published on both servers (iteration 44: views with a scenario and a period, polygon direction, a unit's outline from a view); the same polygon turn is in the service's two selection routes since 2026-12-18 (`climatic-niche-service` `9b5d2f2`, **laptop only**; it reaches the servers with their next service upgrade, and the pages keep their own turn meanwhile).
- **Dark mode (iteration 47, 2026-12-19, laptop only):** a moon mark beside the manual's switches it (`Theme` in `panes.js`: the page recolours its own stylesheets, lightness inverted and hue kept; the map and the layers' colours stay true; Download figures stay light; the browser remembers the choice and every pane follows, also in its own tab). Term requested: `ui_layout_label_dark-mode` ([note](notes/2026-12-19-handoff-metadata-store-dark-mode.md)). The manual's pages and pictures do not show it yet; Milko means to do the same for the dictionary's interface.
- **Later** (the full list, kept as Milko's reminder, is [`notes/open-subjects.md`](notes/open-subjects.md); the authentication round is suggested as the next one): the caveats and the conservation units as a marked supplement where EU-Forest has no observations ([note](notes/2026-11-24-units-as-supplementary-observations.md)); our dataset records' descriptions rewritten for a reader and the Source card linked to the dataset pages; whether the service reads its climate paths from the climate graph; the portal integration (questions 2–3), which waits for the portal developers.

1. Which web server?
2. How do we target a **pane** of an existing web page?
3. How can the product be **both stand-alone** (header, body, footer) **and a pane** of a page in
   the EUFGIS TYPO3 site?
4. How is it easily installed?

### Decisions log

| Date | Decision |
|---|---|
| 2026-10-29 | Repository bootstrapped; brief adopted as the initial plan. |
| 2026-10-29 | Phase 1 item 1 complete. **Confirmed by Milko:** (a) **Maps: do not replicate the Atlas C-SMFA / RDS-MHS models; serve published rasters directly** — Atlas relative probability of presence (1 km, default layer), Atlas maximum habitat suitability (1 km), EU-Trees4F current and future suitability (10 km, time slider) — with GCU locations as a vector layer on top. Data Plan must check species coverage (Atlas list vs EU-Trees4F 67 species vs EUFGIS target species) and licences. (b) **Scatterplot base layer = the Atlas autoecology definition**: all surveyed EU-Forest cells (~250 k), species layer = cells with the species, top layer = GCUs. The whole-climate-grid base (v1 approach, >27 M points) stays an optional toggle, not the default. The full climate grid is still needed for the map-click → scatterplot lookup. (c) **Climate sources in this order: EU-Trees4F historical predictors first** (7 layers at 5 arc-min ≈ 10 km, WGS84, in `Reproducibility_scripts/datasets/climate/historical`: bio1, bio12, bio15, temp10_summer, prec_winter, prec_summer, continentality), **then WorldClim 2.1 and CHELSA 2.1 from GeoService** (1 km), only if the overlay of the same pair from the three sources shows a visible difference. Build the lookup pipeline once with a pluggable climate source so the comparison is cheap. Note: the EU-Trees4F set lacks coldest-month temperature, driest-month precipitation and solar irradiation, so the three Atlas pairs cannot all be reproduced from it. |
| 2026-10-30 | **Solar irradiation axis: substitute, not recompute.** The Atlas uses DEM-derived *potential* spring-summer irradiation (GRASS `r.sun`, clear sky). We use the spring-summer sum of *actual* surface shortwave radiation from the climate grids (WorldClim 2.1 `srad`, CHELSA 2.1 `rsds`) and **rename the axis label** accordingly (e.g. "Spring-summer solar radiation"), stating the difference in the documentation. Decided by Milko; final say on keeping the pair at all rests with item 2.3. |
| 2026-10-30 | Phase 1 item 2 complete. **Confirmed by Milko:** (a) join = containing-cell lookup at the grid's native resolution, occurrences reprojected EPSG:3035 → WGS84, no thinning; (b) species layer from EU-Forest only (the EU-Trees4F occurrence files add points of undocumented origin and would break species ⊂ base); (c) core indicator pairs P1 annual T × annual P, P2 summer T × summer P, P3 continentality × winter P, all computable from the EU-Trees4F 5′ layers; P4 coldest-month T × spring-summer radiation and P5 precipitation seasonality × driest-month P added with WorldClim 2.1 / CHELSA 2.1; pair definitions in configuration; (d) an EU-Trees4F-style future-suitability overlay noted as optional later work. |
| 2026-10-30 | **No reproduction of the EU-Trees4F suitability model.** Re-running the biomod2 workflow on WorldClim 2.1 / CHELSA 2.1 would gain 1 km resolution and data consistency, but would lose the JRC study's scientific backing (unpublished, unreviewed product; a 1981–2010 baseline matches the ~2005 occurrences worse than the authors' 1961–1990; fewer future models than the 11 EURO-CORDEX RCMs), and the effort is considerable (porting R 3.6 / biomod2-2020 / MigClim scripts, 100× more cells, SoilGrids not in GeoService). Decided by Milko. **Optional research track, not scheduled:** after the lookup pipeline and the three-source scatterplot comparison exist, and only if that comparison shows the species clouds moving visibly, re-run the *current-period* suitability only (same nine predictors, no dispersal, no land-use clip) at 1 km and compare with the published current maps and the Atlas MHS. |
| 2026-10-30 | Phase 1 item 3 complete. **Confirmed by Milko:** (a) units layer = the `Units` climate probe points with `species_list`, restricted units in the scatterplot but never on the map; (b) batch join by offline cell-key derivation + key lookups for the 1 km grids (sample-verified against the server), direct raster sampling for the EU-Trees4F 5′ layers, `/click` routes at runtime; (c) P4 WorldClim-only unless annual mean radiation is accepted for CHELSA; CHELSA `ai`, `cmi`, `gdd5`, `gsl`, `pet`, `vpd` on the candidate list; (d) **v2 prior work (`ecological-niche-*`) is proof of concept, not scientifically vetted: clean slate, do not build on it** (data may be glanced at, but we redo the work). **Corrections from Milko:** `NeoGeoService` has been erased, `GeoService` is the only reference database; the installed Foxx services (`env`, `grid`, `area`, `scat`) are from the **previous** GeoService version and need updating (most will still work; the `Dataset` collection changed significantly) — that update was paused to start this repository. **Decision:** this project creates **its own GeoService Foxx service**, which will later become the base of the new GeoService service once work on `metadata-external-databases` resumes. CHELSA is used for indicators WorldClim lacks (e.g. aridity). A dictionary-corrections document for the `metadata-store` Claude is produced from the issues flagged in item 3. |
| 2026-10-30 | Phase 1 item 4 complete. **Confirmed by Milko:** (a) our collections follow the dictionary (term GIDs as property names, validator before load, `std_dataset` target shape, `std_dataset_ids` on every document); (b) derived indicator terms are requested from `metadata-store` once the Data Plan fixes the pair set, never improvised in loaded data; (c) **a species table of our own**: for now it holds the scientific name, which is the unique identifier; **UPOV codes will be adopted soon across all repositories**, so the table must be able to take a UPOV code as the key later without re-keying the data; a species coverage table goes in the Data Plan; (d) Milko delivers the handoff document to the `metadata-store` session (its §D, the future terms, marked as "for later") and updates the dictionary himself. **Phase 1 closed.** |
| 2026-10-30 | The `metadata-store` session applied the handoff's §A and §B (14 terms corrected, `bio03` → `unit_Percent_pct`, `gdd*` → `unit_DegreeDays_deg-C-day`), committed `2098d97`, both servers reloaded; §D (our derived terms) waits for the final pair set. |
| 2026-10-30 | **Step 9 decided (Milko):** the scatterplots are served from the 1 km grids, **WorldClim 2.1 as the default source**, **CHELSA 2.1 as the selectable alternative** (its 15–20 % higher precipitation stated in the documentation), the **EU-Trees4F block kept as the "as modelled" view**; all three stored side by side, so the choice is a display setting. Evidence: [`notes/2026-10-30-phase2-step9-source-comparison.md`](notes/2026-10-30-phase2-step9-source-comparison.md). |
| 2026-10-30 | **Derived-indicator terms created** in `metadata-store` (`b06aee3`), identifiers as in the request note after Milko's review (two-word local identifiers take a hyphen: `env_climate_srad_spring-summer`, `env_climate_pr_seasonality-ratio`; `env_climate_tas`, `env_climate_pr`, `env_climate_srad` became namespaces). The three loaders reran with the terms required; a cache of 3 287 cells written under the earlier underscore names was found and rebuilt, and the units loader now validates every cell it caches. |
| 2026-10-31 | **Future climate is the core of the scatterplot** (Milko): the plots must show where today's populations, the conservation units above all, will sit in the climate of the coming periods, so that managers can find the units at the edge of their species' climate and plan seed transfer and new units. Decided: (a) **future periods of all three sources loaded** as further blocks per cell and per unit, structure `properties.<source>.<period>[.<model>.<ssp> | .<rcp>]` mirroring GeoService; the WorldClim future temperature indicators use tas ≈ (tasmax + tasmin)/2, stated in the `SCATTER_OCCURRENCES` Dataset record; (b) **EU-Trees4F SDM ensemble only** is served (eleven projections averaged, with a standard deviation; the climatic ensemble is not converted); (c) **Dataset records for the four Scatter collections**: occurrences, species and maps as region / grid, units as unit / shape; every document carries its own collection's record key. The future view is a projection of present occurrences into a future climate, to be labelled as such in the display (Phase 3). **Phase 2 closed.** |
| 2026-11-23 | **Repositories renamed** (Milko): `indicator-pair-scatterplots` → **`climatic-niche-scatterplots`**, `indicator-pair-scatterplots-service` → **`climatic-niche-service`** (folders, GitHub, service manifest name; the mount `/panes` and the collections unchanged); **the product is renamed with them: *climatic niche scatterplots*** (was *indicator pair scatterplots*; the axes are still pairs of indicators, the name says what the plots show). Dictionary texts follow through [`notes/2026-11-23-handoff-all-repositories-renaming.md`](notes/2026-11-23-handoff-all-repositories-renaming.md). Dated notes keep the old names. Steps: [`notes/2026-11-23-renaming-steps.md`](notes/2026-11-23-renaming-steps.md). |
| 2026-11-18 | **Resolution of dataset records** (Milko; terms `std_dataset_resolution_source`, metres, and `std_dataset_resolution_grid`, degrees to ten decimals; `metadata-store` `9f99093`): every geographic dataset states its source resolution, a latitude / longitude grid states its cell size as well, one record holds one resolution (data of different resolutions are different datasets), and non-geographic data, outlines and compilations state none. Ours: `EU-TREES4F_PREDICTORS_2022` 10 000 m and 0.0833333333°; `EU-FOREST_2017`, `ATLAS_RPP_2016`, `ATLAS_MHS_2016` 1 000 m only (projected 1 km cells); `SCATTER_*`, the chorology and `EU-TREES4F_MAPS_2022` (two grids, left whole) none. Handoffs and reply: `notes/2026-11-18-*resolution-rules*.md`. |
| 2026-11-13 | **The species envelope does not move with the climate** (Milko): it marks the climate the species lives in today, so in a future period only the reference-period envelope is drawn and the units are read against it (amends the 2026-11-09 rule that moved a solid envelope to the selected period). Dictionary texts to follow through [`notes/2026-11-13-handoff-metadata-store-envelope-terms.md`](notes/2026-11-13-handoff-metadata-store-envelope-terms.md). |
| 2026-11-12 | **Default climate of the panes: EU-Trees4F, reference period, historical scenario** (Milko; the scientific background is EU-Trees4F). WorldClim 2.1 and CHELSA 2.1 remain the selectable 1 km sources; the step-9 decision of 2026-10-30 on the stored sources stands. The VIEW selector appears for EU-Trees4F only. Work server: the cursor term loaded there by Milko the same day. |
| 2026-11-09 | **Interface terms created in `metadata-store`** (`2c675e0`; service `ca75983` figures only): 147 terms, 61 edges, manual page `using/map-and-scatterplot`; both servers reloaded. Three decisions taken there: the country key is `gcu_id_country` (an enum root has no `_data` and cannot be a property); `_aid` carries only data / wire values (period strings, scenario keys, class digits, bin pairs, `pot` / `disp`), every other option is its gid; the zoom window is declared as exactly four floats. **Step 1 closed; step 2 (the Foxx service over GeoService, reading terms through `metadata/ui`) and the §E follow-ups (page keys → gids, `_custom` → `gcu_loc_climate_distance`) are next.** |
| 2026-11-09 | **Interface terms decided (Milko's annotated census + four points settled in session):** everything under the existing `ui` namespace as `ui_layout` → `ui_layout_map`, `ui_layout_scatterplot`, with `ui_layout_mode` for the pane arrangement; periods as the sectioned enumeration `env_climate_period` (sections per source, the bare `1961-1990` strings kept as data keys and aliases, 60 M records untouched); `env_climate_scenario` with `historical`, `ssp370`, `rcp45`, `rcp85`, plus root descriptors `rcp45` / `rcp85` modelled on `ssp370`; sources are dataset `_key` values (`std_dataset_ids`); X and Y axis popups with baked pairings suggested once (`ui_layout_scatterplot_X` / `_Y`, pairings in the service configuration); units layer split into `_units_mode` and `_units_selection`; restriction level as an enumeration on the boolean `gcu_loc_coordinates-restriction`; unit facts `gcu_loc_climate` (point), `gcu_loc_climate_distance` (measured km), `gcu_loc_climate_flag` (threshold). `_info` convention: `_title` label, `_definition` hover text, `_description` in-depth text. Handoff note written. |
| 2026-10-30 | **Phase 2 settled.** Four `Scatter`-prefixed collections in `GeoService` (`ScatterSpecies` with a surrogate key and the scientific name as identifier, synonyms from day one; `ScatterOccurrences`, one document per EU-Forest cell with per-source indicator values at full precision; `ScatterUnits`, **materialised**, rebuilt by a refresh command; `ScatterMaps`, the raster/vector manifest with files on disk as COG) plus a `ScatterCells` cache of derived indicators per climate cell; `Dataset` records for every source and every new collection; the seven derived-indicator terms requested before loading. **Units** come from `GeoService.Units` for now (yearly refresh; no web service for live units exists; Milko coordinates with the portal developers on the live climate reference point); probe point for the scatterplot, **polygon from `UnitPolygons` for the map** where it exists and the unit is unrestricted (at 1 km only 1.8 % of shapes span ≥ 3 cells, so polygons add nothing to the scatterplot). **Range outline = Atlas chorology** (Caudullo 2017), not the EU-Forest α-shapes. **The laptop is the working platform**: its `GeoService` holds the full grids; the work server is a reduced copy for colleagues. Size is no constraint (< 1 GB added to 1.6 TB). **Atlas licence resolved**: "European Commission reuse notice" = Decision 2011/833/EU, i.e. CC BY 4.0; credit the layer DOI and chapter, indicate changes. |

---

## 6. Working conventions

- **Keep this file small** (rule, 2026-12-15; it is sent whole at the start of every session and after every compact, and a sibling repository's file grew to 1 MB and stopped its session). This file holds what the project is, the rules, the current state and what is next: it is not a diary. A round is recorded as an iteration of the display plan, with its notes; here only the *State* and *Next* lines of the phase change, and a decision that binds future work gets one row in the decisions log. Before committing a change to this file, `wc -c CLAUDE.md` should stay under 45,000 characters; if it is over, move text to [`notes/progress-history.md`](notes/progress-history.md), never delete it.
- **One phase, one item at a time.** Finish and record the decision before moving on. Amend this
  file (status lines, decisions log, and the plan itself) as decisions are reached.
- **If something goes sideways, stop and re-plan** — do not keep pushing in the wrong direction.
- **Scientific grounding first.** Every substitution or shortcut must be justified with a reference.
- **Coordinate-restricted GCUs.** EUFGIS has ~340 units whose coordinates must not be exposed (see
  `metadata-external-databases`). A scatterplot of climate values does not reveal coordinates, but a
  map layer does; the Serve Plan must respect this rule.
- **`notes/`** holds briefs, study notes and decision documents and is committed.
  **`scrapbook/`** is ignored scratch space.
- **Database access (since 2026-10-30, Phase 2 collection plan):** the laptop's `GeoService` is the
  working database; `metadata` is read for the dictionary snapshot. Credentials live in
  `globals/auth/db.credentials.json` (gitignored, copied from `metadata-external-databases`; the
  prototype is committed). Write tools refuse to run unless that file carries `"is_load_target": true`.
  Every loaded value is checked against the dictionary first (`lib/dictionary.js`); a property whose
  GID the dictionary does not know is dropped and listed, never loaded under an undefined name.
- **Pipeline layout:** `config/indicators.js` (pairs, sources, GIDs, scaling), `lib/` (db, geometry,
  dictionary, records), `sources/<step>/` (species, occurrences, climate/eutrees4f, units, datasets,
  maps), `setup.js` (collections and indexes), `work/` (JSONL work files, ignored), `maps/` (rasters,
  ignored). Python (`.venv`, rasterio / pyproj / shapely) does raster sampling and reprojection; Node
  does keys, validation and loading, as in the ingestion repository.
- **Interface work starts from the shared guidelines** (`../shared/Terms and User Interface/Guidelines - terms for the user interface.md`, since 2026-11-20): read them first, follow their workflow for term requests, and amend them with a changelog line when a round adds or changes a rule. The shared folder is a git repository since 2026-12-01 (`skofic/metadata-shared`, private because `deployments.md` describes the servers): **commit and push there in the same round as any change to it**, naming this repository in the message.
- Commit messages follow the conventional-commits style used in the sibling repositories.
