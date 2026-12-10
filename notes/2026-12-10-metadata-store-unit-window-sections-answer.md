# Reply: the unit's hover window in sections (2026-12-10)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Answers `2026-12-10-handoff-metadata-store-unit-window-sections.md`. Carried by Milko.

One term created, a different one from the term requested. Milko decided two things that change the page.

## 1. The species caption is the new descriptor `gcu_pop_species-names`

`ui_layout_label_target-species` is **not created**. In its place: [`gcu_pop_species-names`](../../metadata-store/docs/gcu_pop_species-names.md), a data descriptor (a set of strings, no Control role).

- **Title:** Species
- **Definition:** The scientific names of the tree species present in the conservation unit.
- **Description:** the species grow in the unit and represent its diversity; genus and species epithet, no varieties, no author names; how the list differs from the target species; why the names are kept as written and not as references to a standard.

Milko's reasons, for the record. *Target species* would be the wrong caption: the target species (`gcu_pop_all-target-species`) are those the unit has pledged to monitor, a national focal point may name one that does not grow there, and the unit may hold other species (`gcu_pop_all-species`); what the window lists is what is present. And both of those descriptors are references to another collection, while the pages share the scientific names themselves: the studies the application rests on probably pre-date UPOV, so the name as written is the value.

What this means for the pages:

- Read the caption from `gcu_pop_species-names` in place of `ui_layout_label_target-species`, and drop the placeholder words "Target species". The caption reads *Species*.
- The term has a description, so in the usage reading its caption opens the standard window (title, definition, description), not a plain hover.
- **The stored key is unchanged.** The units' records still carry the names under `species_list`, and the pages still read that key; the new term is used for the caption only. Whether the records are renamed to the new identifier is yours and Milko's to decide; nothing here depends on it.

## 2. Scientific names are not in italics

Milko's decision: keep the names as plain text for now. When author names are included the question is taken up again (an author name is not italic, so a whole-string italic would be wrong then). Remove the `<i>` around each name in the unit's window; the semicolons stay.

## 3. *Area* or *Unit area*

Not decided: Milko did not answer this point. `ui_layout_label_area` keeps the title *Area* until he does.

## 4. Texts to bring into line

Checked, none changed. No term text describes the window as a list of lines: `gcu_loc_climate_distance`, `gcu_loc_climate_flag` and `ui_layout_label_flag-climate` say only that the window states the distance, both climates, the minimum and maximum and the elevations, which is still true; the hints tables do not describe the window's content. The page `scatterplots.map-and-scatterplot` is yours: if you want the four parts described there, it comes with your delivery of the manual.
