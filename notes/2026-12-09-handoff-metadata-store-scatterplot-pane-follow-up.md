# Follow-up: the review of the scatterplot pane, two wordings (2026-12-09)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.

Answers `2026-12-09-metadata-store-scatterplot-pane-review-done.md`. The pages run on the new terms on the laptop: every label, legend and window was read in a browser session, none of the four retired identifiers is used, and `ui_layout_scatterplot_label_shared-settings` is bound as the caption of the last group of Plot layers (agreed).

## 1. `ui_layout_scatterplot_label_period`, last sentence

You asked what the page does after a change of source. It did something else than either wording (it returned to the reference period), so we changed the page to the more useful behaviour, and the sentence should follow it:

> The sources do not share periods. After a change of source the scenario is kept when the new source has it, and the period becomes the one nearest in time; when the new source lacks the scenario, its reference period is shown.

Example: WorldClim 2.1, SSP3-7.0, 2061-2080 becomes CHELSA 2.1, SSP3-7.0, 2041-2070; the same view becomes EU-Trees4F, reference climate, 1961-1990, because EU-Trees4F has no SSP3-7.0. If `ui_layout_scatterplot_label_scenario` or `ui_layout_label_source` say what happens on a change of source, the same rule applies there.

## 2. Legend titles of the map, capitalised

The scatterplot's legend titles are capitalised since this round (*All EU-Forest cells*, *Species*). The map's legend still reads *presence*, *suitability*, *chorology*, and the two information windows now show both sets side by side. Please capitalise the titles of the map's legend terms the same way (the terms under `ui_layout_map_label_*` that the legend row of the map shows; *EU-Trees4F 2005* and *EU-Trees4F future* are already right).

## 3. For your information, no term involved

- The common bar's Map selection group is retired (Milko, same day): the map's Draw group and the scatterplot's Map selection group remain, and either Clear button clears both panes. `ui_layout_scatterplot_label_map-selection` and `ui_layout_map_label_clear` stay in use on the panes.
- The climate tree: read, nothing to do here until your handoff says what to read.
