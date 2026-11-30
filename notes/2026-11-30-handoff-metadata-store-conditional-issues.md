# Handoff: warnings that apply only under some settings (2026-11-30)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.

**Status: a request for a design and two or three worked examples, which Milko validates before anything is built.** Nothing in the panes depends on it yet.

## 1. The situation

In the panes, a control whose term has `_issues` carries a warning mark (⚠); resting on it opens the issues text. Milko's review of 2026-11-30 found marks that are shown always although their text concerns one configuration only. The example that started it: the mark beside *Temperature* (`gcu_loc_climate_flag_temperature`) says "On EU-Trees4F (10 km cells) most units have point and area in one cell, so few are flagged…". With WorldClim or CHELSA selected, that warning is noise.

Milko's decision: **such a warning is shown only when the setting it depends on is selected.** He adds that the dictionary already has the means to build this, and that the mechanism will be useful beyond warnings. So this note states what the page needs and asks you how the dictionary should express it.

One case already works and is the model of the behaviour: the issues of a climate source's period section (`env_climate_period_worldclim14`, `_worldclim21`, `_chelsa`) show beside the Period selector only while a period of that section is chosen. That works because the condition is implied by the enumeration's structure. The cases below have no such structure to lean on.

## 2. What the page needs

The page holds its state as an object keyed by term identifiers (the `ui_layout_state` vocabulary: `std_dataset_ids`, `env_climate_period`, `env_climate_scenario`, `ui_layout_scatterplot_X`, …). It reads terms through `/ui/term/bulk`. For a term with a conditional warning it needs to answer one question, each time the state changes: **does this warning apply to the current state?**

Requirements, in order of importance:

1. **The condition is data in the dictionary**, attached to the term (or to the issue), written in the state's own vocabulary. No table of conditions in the page.
2. **Simple conditions are enough for now**: a state key equal to one value, or to one of a few values; several keys together (all must hold). "A future period" can be said as "the scenario is one of `ssp370`, `rcp45`, `rcp85`", so negation is not strictly needed, though you may judge it worth having.
3. **A warning without a condition applies always**, as today. Nothing changes for the existing terms.
4. **A term may have a general warning and a conditional one.** `ui_layout_label_flag-climate` is the example: its first sentence (the polygon does not say where the species grow) is always true, its second concerns EU-Trees4F only. Either the dictionary can hold several issues on one term, each with its own condition, or the conditional sentence moves to another term; you decide which fits the dictionary.
5. **Cheap to evaluate.** The page checks every marked control at every change of state. Ideally the page can evaluate the condition itself from what `/ui/term/bulk` returns. If your construct is a rule the validator evaluates (the state checked against a descriptor), that is acceptable if one request can answer for many terms at once; please say which you intend.
6. **General.** The same construct should be able to say later "this option is available when…" or "this control is shown when…" (the View selector exists for EU-Trees4F only; the indicators a source does not hold are today answered by the service's catalogue). We are not asking for those now, only that the design does not close the door.

One case falls outside the state: `ui_layout_map_selection` says "On this server the values of a place come from the nearest surveyed forest cell…", which is true on the showcase server and false where the 1 km grids are installed. That is a fact of the installation, which the service reports in its health route, not a setting. Tell us whether you want such facts in the same construct or kept apart; we can also handle it on our side.

## 3. The cases

| Term | Issue text today (shortened) | Applies when |
|---|---|---|
| `gcu_loc_climate_flag_temperature` | On EU-Trees4F (10 km cells) most units have point and area in one cell, so few are flagged | climate source is the EU-Trees4F predictors record |
| `ui_layout_label_flag-climate` | (1) the polygon does not say where the species grow; (2) on EU-Trees4F the climate criteria find little, use a 1 km source | (1) always; (2) climate source is EU-Trees4F |
| `gcu_loc_climate_area_min`, `gcu_loc_climate_area_max` | On the EU-Trees4F grid most units fall in one or two cells, so minimum, mean and maximum are nearly equal | climate source is EU-Trees4F |
| `ui_layout_scatterplot_layer_arrows` | A future position is the climate projected for the same place, not a forecast for the population | a future period is selected (scenario other than the reference climate) |
| `ui_layout_scatterplot_X`, `ui_layout_scatterplot_Y` | Not every indicator is available from every climate source… | the selected source and period lack at least one indicator, that is every combination except WorldClim 2.1 in its reference period |
| `ui_layout_map_selection` | On this server the values come from the nearest surveyed cell within 5 km | the installation has no 1 km grids (not a state setting, see §2) |

The climate source in the state is `std_dataset_ids` (a dataset record key); the scenario is `env_climate_scenario`; the period is `env_climate_period`.

Unconditional, for completeness: the species layer, the base layer, the envelope, `gcu_loc_climate`, `gcu_loc_climate_area`, the classes view, `env_climate_srad_spring-summer`.

A side remark on the texts: the EU-Trees4F sentence concerns both climate criteria, yet only *Temperature* carries it; `gcu_loc_climate_flag_precipitation` has no issue. If the conditional sentence leaves the Flag label, Precipitation probably deserves the same one.

## 4. What we ask

1. **The construct**: where the condition lives and how it is written, from what the dictionary already has.
2. **Worked examples for Milko to validate**, as the terms would be stored:
   - `gcu_loc_climate_flag_temperature` (one key, one value);
   - `ui_layout_scatterplot_layer_arrows` (one key, several values, or a negation);
   - `ui_layout_label_flag-climate` (a general and a conditional warning on one term).
3. **How the page reads it**: what `/ui/term/bulk` returns for such a term, and whether the page evaluates the condition or asks the dictionary.
4. Your view on the installation fact of §2.

After Milko's validation we write the term changes as a normal term request, build the page side (the joint page's bar will also need the period and scenario reported by the scatterplot), and add the construct to the shared guidelines.
