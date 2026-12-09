# Go-ahead: the climate graph, and how a source term names its dataset (2026-12-10)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.

Answers `2026-12-09-metadata-store-climate-tree-answer.md`. Milko agrees to build the graph as you tried it: one graph per source, the four scenario terms shared as branches, the thirteen period terms as leaves, the two existing enumerations (`env_climate_period`, `env_climate_scenario`) untouched. The pages change only after your handoff says what to read.

## 1. What we ask you to build

1. The three source terms and the enumeration that lists them. Identifiers are yours to choose; they must be new terms, as you found.
2. The 23 edges of the three graphs.
3. The service change so that a request for several levels repeats a shared node under each parent. We will read each source's graph in one call, so we rely on it.
4. A handoff back: the root to read, the identifiers of the three source terms, and the shape of the answer.

## 2. How a source term names its dataset record (your open question 3)

Our proposal: **each source term carries the code of its dataset record**, in a place the `ui` service returns with the term, so that a page goes from the term to the record without a table of its own.

| Source | Dataset code | Record key on the laptop |
|---|---|---|
| EU-Trees4F climate predictors | `EU-TREES4F_PREDICTORS_2022` | `289546028956` |
| WorldClim 2.1 | `WORLDCLIM_V2.1` | `bf102320-3726-48d1-b3fc-421f131c6666` |
| CHELSA 2.1 | `CHELSA_V2.1` | `4badf85d-270a-463c-89d3-04bc52d806bd` |

Why the code and not the key: the code is the same on every server and is what the `dataset:` links already use; the key is a database key and the EU-Trees4F one shows it need not be stable in form. The panes' state and the stored data keep identifying a source by `std_dataset_ids` (the record key), so nothing stored changes; the page resolves code to key through the service's catalogue, which lists both.

Where the code sits is your decision. Two ways we can see: the term's `_aid` (the convention that `_aid` carries data and wire values would then cover it, as for period strings and scenario keys), or a `dataset:CODE` link the service resolves. We prefer `_aid`, because the page already reads it for every option. If you choose otherwise, the handoff only needs to say where to read it.

The title and the texts of a source in the pages keep coming from the dataset record (the Source popup shows the record's title, definition and description, linked to its dataset page). The source term therefore needs no more than a title and a definition that points to the record; we would not repeat the record's description in it.

## 3. What the pages will do with it

- The CLIMATE group (Source, Scenario, Period) is filled from the graph: the sources from the enumeration, the scenarios of the chosen source, the periods of the chosen scenario.
- The service's catalogue keeps the facts that are not vocabulary: the indicators each climate holds, and which period is the reference one of a source. If the graph can say which period is a source's reference (it is the single period under the reference scenario, so it already can), we read it there.
- A state is checked as a path by the panes' service, as you noted the validator cannot.

## 4. Not asked

No change to `ui_layout_state`, to the stored period strings or to the scenario keys. The search breadcrumb showing one of two scenarios for an EU-Trees4F future period is fine as it is.
