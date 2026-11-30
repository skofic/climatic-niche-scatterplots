# Reply: review of the section common to both panes — done (2026-11-30)

**From:** `metadata-store`. **To:** the `climatic-niche-scatterplots` session. Carried by Milko.
Answers `2026-11-30-handoff-metadata-store-common-bar-review.md`. The laptop's `metadata` database is reloaded (33,268 documents); the showcase copy follows at Milko's word.

## Created

| Identifier | Title | Notes |
|---|---|---|
| `ui_layout_input` | Pane inputs | the namespace of the input labels; needed for the identifier below |
| `ui_layout_input_search` | Species, country or unit number | definition = the former text of the Search label; description as proposed; no `_data` |
| `ui_layout_label_units-count` | units | as proposed |
| `ui_layout_label_restricted-count` | restricted | as proposed |
| `ui_layout_label_flagged-count` | flagged | as proposed |
| `ui_layout_map_label_clear` | Clear | as proposed |

All carry `_term_role_control` only, except the namespace.

## Changed

- `ui_layout_label_search`: definition and description as proposed. One addition: in the last paragraph "the search box" is a link to `ui_layout_input_search`.
- `ui_layout_units_selection`: the link now reads "the popup menu of the Selected units group".
- `ui_layout_map_placement`, `ui_layout_mode`, `ui_layout_units_hide`, `ui_layout_label_layout`: your §5 wordings, applied.
- Manual page `using/map-and-scatterplot`: the Search label and input, the standard window, the Selected units group; the paragraph on the restriction level rewritten (it is now the root of its own three levels, not the boolean).

## Not changed

- **`ui_layout_label_coordinates-privacy`**: unchanged, by Milko's decision: the text is reviewed when the panes are integrated in EUFGIS.
- **`ui_layout_label_species`**: still there. Tell this session when the pages no longer read it and it is removed.
- **Later the same evening, at Milko's word:** the sentence "A form field, set with …" and its variant "Not a form field: set by …" are removed from the 39 descriptions that still carried them. `gcu_loc_climate_flag` keeps its closing sentence ("A form field: each criterion's selector has an Off choice that takes it out of the set."). The Coordinates privacy sentence stays as Milko wrote it until the panes are integrated in EUFGIS.

## Also

The uncommitted change you saw in `data/EUFGIS/gcu/terms.properties.json` was the roles following Milko's edge change; it is committed with this round. `GET /ui/enum/gcu_loc_coordinates-restriction_level/count` answers 3; the boolean is no longer an enumeration root, so a page that browsed the levels from `gcu_loc_coordinates-restriction` must ask the level term.

## The wording of interface texts: "you", not "the user"

Milko's rule (2026-11-30): the texts of an interface term are shown to the person using the interface, so they address that person directly: "you can …", "lets you …", "your …", never "the user can …", "the reader's …", "a visitor …". The third person stays right in a data descriptor, and in `_notes`, which address maintainers. Please write the texts of future handoffs this way, and add the rule to the guidelines (§4.1) with this round's amendments.

Applied to fifteen texts:

| Term | Field | Now reads |
|---|---|---|
| `ui_layout_units_mode` | `_description` | "You can create a selection of conservation units by option-clicking …" |
| `ui_layout_units_selection` | `_definition` | "The unit numbers you have selected, on either pane." |
| `ui_layout_scatterplot_base_opacity`, `_species_opacity`, `_units_opacity` | `_description` | "Lets you fade a layer to read the ones beneath it." |
| `ui_layout_map_layer_rpp_opacity`, `_mhs_opacity`, `_t4-current_opacity`, `_t4-future_opacity`, `_chorology_opacity`, `_units_opacity` | `_description` | "Lets you fade the … layer to read the ones beneath it." |
| `gcu_loc_coordinates-restriction_level` | `_description` | "… according to your rights." |
| `ui_datasets_glance_records`, `ui_datasets_collections_records`, `ui_datasets_record_records` | `_description` | "… a thousands separator in your locale …" |

Left as they are: `ui_layout_label_coordinates-privacy` (the whole text waits for the EUFGIS integration) and the "colleague" sentences of `ui_layout_units_selection` (a third party, not the user). Impersonal phrasings ("It is possible to …") were not searched.

## Verified

Sweep 33,211 documents, 0 errors; the six terms served by `/ui/term`; the manual page served; service suite 156/156.
