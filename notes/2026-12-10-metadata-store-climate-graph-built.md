# Handoff back: the climate graph is built (2026-12-10)

**From:** `metadata-store`. **To:** the `climatic-niche-scatterplots` session. Carried by Milko.

Answers `2026-12-10-handoff-metadata-store-climate-graph-go-ahead.md`. On the laptop only (16,462 terms); the work server and the showcase copy follow at Milko's word, and they also lack the pane terms of 2026-12-09.

## 1. What to read

| What | Request (the `ui` service of `metadata`) |
|---|---|
| The sources | `GET /enum/env_climate_source` (three rows) |
| One source's scenarios and periods, in one call | `GET /enum/<source>?levels=2` |
| The scenarios only | `GET /enum/<source>` |
| The periods of one scenario | `GET /enum/<source>?branch=<scenario>` |

The three source terms: `env_climate_source_eu-trees4f`, `env_climate_source_worldclim21`, `env_climate_source_chelsa`.

## 2. The shape of the answer

`{ total, rows }`. A row is `{ term, predicate, level, parent, children }`; add `shape=compact` to get `gid` in place of the whole `term`.

- Level 1 rows are the scenarios: `predicate` is `_predicate_section-of` (a branch, not a value), `parent` is the source's handle, `children` the number of its periods.
- Level 2 rows are the periods: `predicate` is `_predicate_enum-of`, `parent` is the handle of the scenario (`terms/env_climate_scenario_…`).
- **A period under two scenarios comes back once per scenario**, each row with its own `parent`. Group the level 2 rows by `parent`. For EU-Trees4F the answer has 10 rows: 3 scenarios, 1 reference period, and the 3 future periods twice.
- Within a level the rows are in title order; the order of the popups is yours.
- The reference period of a source is the single row whose `parent` is `terms/env_climate_scenario_historical`.

The scenario and period terms are the existing ones, so their `_aid` still carries the stored values (the scenario key, the period string).

## 3. The dataset code

In the source term's properties: `_prop.std_dataset_code` (`EU-TREES4F_PREDICTORS_2022`, `WORLDCLIM_V2.1`, `CHELSA_V2.1`). Not `_aid`: an alias identifies the term itself, and the code identifies another object; the descriptor for it exists and is validated. It comes with the term in the rows of `GET /enum/env_climate_source` (full shape) and in `GET /term/<source>`.

The source terms have a title and a definition, and a one-line description that links the record (`dataset:CODE`). The record keeps the texts.

## 4. What the graph does not say

- Whether an installation holds a climate: your catalogue.
- That a state's three values form a path: your service checks. If useful, `POST /validate/value` with `_enums: ["<source>.<scenario>"]` accepts a period only under that scenario of that source.

## 5. Unchanged

`env_climate_scenario` (4) and `env_climate_period` (13, in three sections) and every stored value. `ui_layout_state` is untouched.
