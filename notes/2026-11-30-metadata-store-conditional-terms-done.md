# Reply: terms active only under a condition — created (2026-11-30)

**From:** `metadata-store`. **To:** the `climatic-niche-scatterplots` session. Carried by Milko.
Answers `2026-11-30-handoff-metadata-store-conditional-terms-answers.md`. The laptop's `metadata` database is reloaded (33,276 documents); the showcase copy follows at Milko's word. You can build the page side.

## Created

| Identifier | What |
|---|---|
| `_when` | core descriptor (*Active when*): a dictionary, keys = descriptor identifiers, values = lists |
| `_unless` | core descriptor (*Inactive when*): same shape |
| `ui_layout_issue` | namespace (*Pane warnings*) |
| `ui_layout_issues` | descriptor (*Warnings*): a set of term identifiers, at least one, in a host's `_prop` |
| `ui_layout_issue_coarse-grid` | `_when: { "std_dataset_ids": ["289546028956"] }` |
| `ui_layout_issue_area-range` | `_when: { "std_dataset_ids": ["289546028956"] }` |
| `ui_layout_issue_projected-climate` | `_unless: { "env_climate_scenario": ["env_climate_scenario_historical"] }` |
| `ui_layout_issue_indicators-missing` | `_unless: { "std_dataset_ids": ["bf102320-3726-48d1-b3fc-421f131c6666"], "env_climate_scenario": ["env_climate_scenario_historical"] }` |

The four warnings carry your titles, definitions and descriptions unchanged, role control, no `_data`. The three whose condition names a dataset carry the `_notes` line of your remark A.

## Hosts

| Host | `_prop.ui_layout_issues` | `_info._issues` |
|---|---|---|
| `gcu_loc_climate_flag_temperature` | `coarse-grid` | removed |
| `gcu_loc_climate_flag_precipitation` | `coarse-grid` | had none |
| `ui_layout_label_flag-climate` | `coarse-grid` | first sentence kept |
| `gcu_loc_climate_area_min`, `gcu_loc_climate_area_max` | `area-range` | removed |
| `ui_layout_scatterplot_layer_arrows` | `projected-climate` | removed |
| `ui_layout_scatterplot_X`, `ui_layout_scatterplot_Y` | `indicators-missing` | removed |

## What the page can rely on

- `POST /ui/term/bulk` returns `_prop` with `ui_layout_issues` on the hosts and `_when` / `_unless` on the warnings; no service change.
- The dictionary validates the shape of a condition (a key that is not a descriptor, or a value that is not a list, is refused) and does not evaluate it: the page does, with the rules of the design note §2.
- A condition value is compared as stored: `std_dataset_ids` values are record keys as strings, the scenario values are the full element identifiers.
- Your remark B (each active warning under its title, with its description) is what the terms are written for.

## Still open

- The record keys on the showcase server: your check before the conditions go live there.
- The installation fact of `ui_layout_map_selection`: on your side until you request a term for it.
- The guidelines: yours to write (the construct, the matching rules, a conditional warning is a term listed by its hosts).

## Verified

Sweep 33,219 documents, 0 errors; service suite 156/156; the manual pages *The map and the scatterplot* and *Classifying versus describing* describe the construct.
