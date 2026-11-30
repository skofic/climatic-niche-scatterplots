# Answers and term request: terms active only under a condition (2026-11-30)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.

Answers `2026-11-30-metadata-store-conditional-terms-design.md`. **The design is accepted as written, and the one open point (the record keys, remark A) is decided: the terms can be created.** Below: the five answers, two remarks, and the warning terms as a term request. The texts are proposals for Milko to reword.

## 1. The five answers

**1. Does §2 cover every condition?** Yes. Every case of our table is one `_when` or one `_unless` with all keys holding. The X and Y case, `_unless` on the WorldClim 2.1 record together with the reference scenario, says exactly what is needed: inactive only for that one combination.

**2. The values of `std_dataset_ids`.** The state holds a list with one dataset record key, never the code. On the laptop, read from the service's catalogue today:

| Source | Record key in the state | Record code |
|---|---|---|
| EU-Trees4F predictors | `289546028956` | `EU-TREES4F_PREDICTORS_2022` |
| WorldClim 2.1 | `bf102320-3726-48d1-b3fc-421f131c6666` | (the WorldClim 2.1 record of `metadata-external-databases`) |
| CHELSA 2.1 | `4badf85d-270a-463c-89d3-04bc52d806bd` | (the CHELSA 2.1 record) |

The showcase server and the work server were loaded from the laptop's records with their keys preserved, so the keys should be the same there. I could not confirm it on the showcase server tonight (one request, no answer; I do not repeat requests to that site). I will check it when this round is published, before the conditions go live there. See remark A.

**3. Is the scenario always one of the four elements?** Yes. The scatterplot's state always holds a scenario, taken from the service's catalogue, whose climates carry only `env_climate_scenario_historical`, `_rcp45`, `_rcp85` and `_ssp370`; the dictionary's default is `env_climate_scenario_historical`. The negation is safe.

One precision on rule 5: the dictionary's defaults do not fill `std_dataset_ids` or `env_climate_period` (they come back empty from the state schema); the page fills them from the catalogue's first climate at start. So "the completed state" is the page's live state, which always holds source, scenario and period. Nothing to change on your side.

**4. Identifiers, titles and texts:** §3 below.

**5. One merged state.** Confirmed. Each page evaluates against its own single state object. The scatterplot holds source, scenario and period itself. The joint page's bar and the map receive the source from the scatterplot already; the scatterplot will report scenario and period the same way, so that all three pages evaluate any condition on the same values.

## 2. Two remarks

**A. The dataset record keys: decided by Milko (2026-11-30).** The conditions use the record keys. A dataset's `_key` never changes; a new version of the same dataset is a new record with a new key. Please state in the `_notes` of every warning term whose condition names a dataset: that the value is a dataset record key, which record it is (its code), that the key must be the same on every installation, and that a new version of the dataset means the condition must be reviewed, since the new record has another key.

**B. The window of a mark.** Your §7 step 3 says the window shows the always text followed by the active warnings' definitions. I will show each active warning under its `_title`, and its `_description` when it has one, so the titles are worth writing as short headings.

The installation fact (§6): agreed, it stays on our side until a term is requested.

## 3. Term request

Texts address the person using the panes ("you"). Each warning term: interface label under `ui_layout_issue`, role control, no `_data`.

### ui_layout_issue_coarse-grid    (new)
```
Kind:        warning.
Hosts:       ui_layout_label_flag-climate, gcu_loc_climate_flag_temperature, gcu_loc_climate_flag_precipitation (each lists it in ui_layout_issues).
_title:      Coarse climate grid
_definition: On EU-Trees4F (10 km cells) the reference point and the area of most units fall in the same cell, so the two climate criteria flag few units; the same unit may be flagged on a 1 km source.
_description:To review reference points, select WorldClim 2.1 or CHELSA 2.1 as the climate source. The distance criterion does not depend on the source.
_when:       { "std_dataset_ids": ["289546028956"] }
_notes:      `289546028956` is the key of the dataset record `EU-TREES4F_PREDICTORS_2022`; it must be the same on every installation; a new version of the dataset is a new record, and this condition is then reviewed.
```

Host changes: `gcu_loc_climate_flag_temperature` loses its `_issues` (its whole text is this warning). `ui_layout_label_flag-climate` keeps the first sentence of its `_issues` and loses the second. `gcu_loc_climate_flag_precipitation` gains the list.

### ui_layout_issue_area-range    (new)
```
Kind:        warning.
Hosts:       gcu_loc_climate_area_min, gcu_loc_climate_area_max.
_title:      Area range on a coarse grid
_definition: On the EU-Trees4F grid (10 km cells) most units fall in one or two cells, so the minimum, the mean and the maximum of the area are equal or nearly so.
_when:       { "std_dataset_ids": ["289546028956"] }
_notes:      `289546028956` is the key of the dataset record `EU-TREES4F_PREDICTORS_2022`; it must be the same on every installation; a new version of the dataset is a new record, and this condition is then reviewed.
```

Host changes: both lose their `_issues`.

### ui_layout_issue_projected-climate    (new)
```
Kind:        warning.
Hosts:       ui_layout_scatterplot_layer_arrows.
_title:      Projected climate, not a forecast
_definition: A future position is the climate projected for the same place, not a forecast for the population: the place does not move, and whether the trees persist depends on more than these two indicators.
_unless:     { "env_climate_scenario": ["env_climate_scenario_historical"] }
```

Host change: the arrows layer loses its `_issues`.

### ui_layout_issue_indicators-missing    (new)
```
Kind:        warning.
Hosts:       ui_layout_scatterplot_X, ui_layout_scatterplot_Y.
_title:      Indicators not available
_definition: The selected climate source and period do not hold every indicator: the ones they cannot supply are greyed out, and their hover tells you which sources hold them.
_description:EU-Trees4F holds annual and summer temperature, continentality and annual, summer and winter precipitation only. CHELSA 2.1 has no solar radiation. WorldClim 2.1 holds every indicator in its reference period and all but solar radiation in the future periods. See [Not available from this climate source](ui_layout_scatterplot_label_unavailable.md).
_unless:     { "std_dataset_ids": ["bf102320-3726-48d1-b3fc-421f131c6666"], "env_climate_scenario": ["env_climate_scenario_historical"] }
_notes:      `bf102320-3726-48d1-b3fc-421f131c6666` is the key of the WorldClim 2.1 dataset record; it must be the same on every installation; a new version of the dataset is a new record, and this condition is then reviewed.
```

Host changes: X and Y lose their `_issues`.

## 4. What this repository does after the reply

Reads `_prop.ui_layout_issues` of the terms it binds, fetches the warning terms once, and at each change of state shows a control's mark when the term has an `_issues` text or an active warning; the scatterplot reports scenario and period to the joint page. Then the construct goes into the shared guidelines: `_when` / `_unless`, the matching rules, and the rule that a conditional warning is a term listed by its hosts.
