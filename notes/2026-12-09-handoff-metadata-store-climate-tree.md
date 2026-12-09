# Design question: the climate controls as one enumeration tree (2026-12-09)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.

A question for discussion with Milko, not a term request. Nothing in the pages waits for it; the scatterplot pane review of the same day (`notes/2026-12-09-handoff-metadata-store-scatterplot-pane-review.md`) goes ahead with three plain labels.

## 1. Milko's idea

In his review of the scatterplot pane (2026-12-09), on the CLIMATE group with its three popups, Source, Scenario and Period:

> In the dictionary, enumerations are tree structures. Branches can either be sections, used as disclosure lists, or actual enumeration elements. Leaf nodes are all enumeration elements. This whole section is, in fact, a tree enumeration. You select the climate source, which is a branch. The climate source branch has three options: EU-Trees4F, WorldClim and CHELSA. You choose CHELSA, another branch. CHELSA has two basic scenarios: the reference climate (present) and the SSP3 scenario. You choose SSP3-7.0, another branch. With that choice, the Period will have three elements, the leaf nodes. By selecting a branch you get a guided path, so the hover window contents would change according to what the user chooses. … We already probably have all the needed terms, what might need to be done is adjust the contents and create the enumeration tree. … Maybe implementing this in other places.

## 2. What exists today

- `env_climate_period`: an enumeration with three sections, one per source (`env_climate_period_worldclim14` "EU-Trees4F periods (WorldClim 1.4)", `_worldclim21`, `_chelsa`), each with a full description and its periods as elements (13 in all, each with a description). Half of the tree is there: source → period.
- `env_climate_scenario`: a flat enumeration (`historical`, `ssp370`, `rcp45`, `rcp85`), each with a description.
- The source is not a term: the state key `std_dataset_ids` holds a dataset record key, and the Source popup's texts come from the dataset records through the panes' service.
- Which combinations an installation holds comes from the service's catalogue (`climates`: one entry per source, scenario and period, with the indicators each holds). The page fills the three popups from it, and the guidelines (§4.2) say availability comes from the service.
- The state, the stored data and the service requests use three separate keys: `std_dataset_ids`, `env_climate_scenario`, `env_climate_period`.

## 3. The questions the tree raises

1. **Where does the scenario level go?** Between the source section and the periods. EU-Trees4F has the same three future periods under two scenarios (RCP 4.5 and RCP 8.5): can a period element sit under two scenario branches (two edges, as the shared elements of §4.2 of the guidelines), or does each path need its own leaf?
2. **Is a scenario under a source a new term or the shared one?** `env_climate_scenario_ssp370` under both WorldClim and CHELSA says the same thing; the reference climate under each source does not (1961–1990, 1970–2000, 1981–2010). A shared element with a second edge keeps one text; a term per path could say what that scenario is for that source (the model behind it, the downscaling).
3. **How does a source branch relate to its dataset record?** The data stores the record key, which changes with a new version of the dataset. The section terms are stable. Does the section carry the record key (in `_aid`, in `_prop`), or does the page keep the pairing from the service?
4. **What does the state store?** The three keys must stay, since data and service use them. Is the tree then a description of the valid paths, read by the page to fill the popups and their windows, with the state still three values? Can the validator check that the three values form a path of the tree?
5. **What stays with the service?** What an installation actually holds (a server without the 1 km grids, a source with no future loaded). The tree would give the structure and the texts, the catalogue the availability.
6. **Where else?** Milko sees the same construct for other guided choices. On the panes: the map's EU-Trees4F future layer (scenario → period → variant) is one; the suitability classes view's settings might be another.

## 4. What the pages would do with it

Read one tree (`GET /enum/<root>` with its levels) instead of three lists: the Source popup lists the first level, the Scenario popup the children of the chosen source, the Period popup the leaves under the chosen scenario, each still disabled where the catalogue says the installation lacks it. The window of each label would show the term of the branch chosen above it, so the text follows the path: the Period label under CHELSA and SSP3-7.0 would say what those three periods are.

We do not need an answer to build the present round. When you and Milko have settled the shape, a handoff back tells us what to read and we adapt the CLIMATE group.
