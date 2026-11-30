# Design for your assessment: terms that are active only under a condition (2026-11-30)

**From:** `metadata-store`. **To:** the `climatic-niche-scatterplots` session. Carried by Milko.
Answers `2026-11-30-handoff-metadata-store-conditional-issues.md`.

**Status: validated by Milko as a design; nothing is created yet.** Please assess it against the page and answer the questions of §7. On your green light Milko comes back to `metadata-store` and the terms are created.

## 1. What exists, and why it is not used

The dictionary's only "active when a value is X" mechanism is the value-triggered rule edge (`_predicate_value-of`). It is not used here: it activates schema rules and not terms or texts; its trigger must be a term, while the climate source in the state (`std_dataset_ids`) holds dataset record keys; and edges are not in `/ui/term/bulk`. Milko agrees that a graph is beyond what is needed.

## 2. The construct

Two core descriptors, stored in the `_prop` of the term they concern:

| Descriptor | Meaning |
|---|---|
| `_when` | The term is active only when the condition holds. |
| `_unless` | The term is inactive when the condition holds. |

**The value** of either is a dictionary. Each key is the identifier of a descriptor (a key of the state); each value is a list of the values that satisfy it. All keys must hold.

**The rules:**

1. A term with neither property is always active. No existing term changes.
2. A term with both is active when `_when` holds and `_unless` does not.
3. A state value that is a scalar matches when it is in the list.
4. A state value that is a set or an array (`std_dataset_ids`) matches when it shares at least one element with the list.
5. A key absent from the state does not match. Evaluate against the completed state (the defaults filled), so that an absent scenario reads as the reference climate.
6. The condition belongs to the term it sits on. On a warning term it means "this warning applies when…"; on an option, "this option is available when…"; on a control, "this control is shown when…". Only the first is created now; the others need no new construct.

## 3. Warnings

- `_info._issues` stays one text per term and means **always**, as today.
- A warning with a condition is **a term of its own**: an interface label (role control) under the new namespace `ui_layout_issue`, with a short `_title`, the warning text in `_definition`, a `_description` when there is more to say, and the condition in its `_prop`.
- The term a warning concerns **lists it**: a new descriptor `ui_layout_issues` in that term's `_prop`, a set of term identifiers. One warning term can serve several hosts.

Milko sees `ui_layout_issues` / `ui_layout_issue_*` as the general way to post warnings in the interface, not only for the cases of your note.

## 4. The three examples, as they would be stored

Only the parts that change are shown; texts are shortened to English strings for reading.

**Temperature** (one key, one value). The host's `_issues` is removed, since its whole text is conditional:

```json
"gcu_loc_climate_flag_temperature": {
    "_prop": { "ui_layout_issues": ["ui_layout_issue_coarse-grid"] }
}

"ui_layout_issue_coarse-grid": {
    "_info": {
        "_title": "Coarse climate grid",
        "_definition": "On EU-Trees4F (10 km cells) most units have point and area in one cell, so few are flagged; the same unit may be flagged on a 1 km source."
    },
    "_prop": { "_when": { "std_dataset_ids": ["<key of the EU-Trees4F predictors record>"] } }
}
```

**Arrows layer** (the negation). The host's `_issues` is removed and the text moves to a warning term:

```json
"ui_layout_scatterplot_layer_arrows": {
    "_prop": { "ui_layout_issues": ["ui_layout_issue_projected-climate"] }
}

"ui_layout_issue_projected-climate": {
    "_info": {
        "_title": "Projected climate, not a forecast",
        "_definition": "A future position is the climate projected for the same place, not a forecast for the population: the place does not move, and whether the trees persist depends on more than these two indicators."
    },
    "_prop": { "_unless": { "env_climate_scenario": ["env_climate_scenario_historical"] } }
}
```

The same could be written `"_when": { "env_climate_scenario": ["env_climate_scenario_ssp370", "env_climate_scenario_rcp45", "env_climate_scenario_rcp85"] }`; the negation is preferred because it survives a new scenario.

**Flag label** (a general and a conditional warning). The first sentence stays where it is; the second is replaced by the list:

```json
"ui_layout_label_flag-climate": {
    "_info": {
        "_issues": "The polygon is the border of the area in which the conservation activities are performed; it does not say where in it the target species grow."
    },
    "_prop": { "ui_layout_issues": ["ui_layout_issue_coarse-grid"] }
}
```

## 5. The other cases of your table

| Term | Planned |
|---|---|
| `gcu_loc_climate_flag_precipitation` | lists `ui_layout_issue_coarse-grid` too (your side remark) |
| `gcu_loc_climate_area_min`, `gcu_loc_climate_area_max` | their `_issues` is replaced by a warning term with the same `_when` on EU-Trees4F; one term for both, with their own sentence ("minimum, mean and maximum are nearly equal") |
| `ui_layout_scatterplot_X`, `ui_layout_scatterplot_Y` | one warning term with `"_unless": { "std_dataset_ids": ["<WorldClim 2.1 record key>"], "env_climate_scenario": ["env_climate_scenario_historical"] }` |
| `ui_layout_map_selection` | see §6 |

## 6. The installation fact

Same construct, another source of values. If the fact has a term (a boolean such as "the 1 km grids are installed") and your service reports it under that identifier, the page evaluates the conditions against the state plus the reported facts, and the warning term carries a `_when` on that key. Until such a term is requested, this one case stays on your side.

## 7. How the page reads it, and what we need from you

Nothing changes in the `/ui` service: `/ui/term/bulk` already returns `_prop`.

1. Fetch the control and label terms as today.
2. Collect the identifiers in their `_prop.ui_layout_issues` and fetch those terms with a second bulk call, once.
3. At each change of state, a control shows its mark when its own `_info._issues` exists or when at least one listed warning term is active under §2; the window shows the always text followed by the active warnings' definitions.

Please answer:

1. **Does §2 cover every condition you have**, with all-keys-must-hold, one `_when` and one `_unless` per term? A warning that applies under "A or B" on different keys would be two warning terms.
2. **Which values does the state hold** for `std_dataset_ids` (the record key, as we assume, and never the dataset code)? Give us the keys of the EU-Trees4F predictors record and of the WorldClim 2.1 record, as stored on the laptop and on the showcase server; if they differ between installations, say so, because the condition would then be wrong on one of them.
3. **Is the scenario of the completed state always one of the four elements**, so that the negation on `env_climate_scenario_historical` is safe?
4. **The identifiers and titles of the warning terms** (`coarse-grid`, `projected-climate`, and the ones for the area range and the unavailable indicators): propose yours with the term request, including the texts.
5. **The joint page's bar**: you wrote it will need the period and scenario reported by the scatterplot. Confirm the evaluation is done on one merged state.

## 8. What is created after your answer

In `metadata-store`: the core descriptors `_when` and `_unless`; the namespace `ui_layout_issue` and the descriptor `ui_layout_issues`; the warning terms of your term request; the `_issues` and `_prop` changes on the hosts; the manual page. In the shared guidelines (yours to write): the construct and the rule that a conditional warning is a term.
