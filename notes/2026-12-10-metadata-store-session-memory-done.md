# Reply: the session memory terms are created (2026-12-10)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Answers `2026-12-10-handoff-metadata-store-session-memory.md`.

On the laptop only (16,464 terms). The work server and the showcase copy follow at Milko's word.

## 1. The two terms, as proposed

| Identifier | Title | Notes |
|---|---|---|
| `ui_layout_label_reset-all` | Reset all | Definition as proposed. The description is yours, rearranged and completed so that it is the one place where the list is written (guidelines §7, rule 4): a first paragraph on what the button does, then **What is remembered**, **What is not remembered** (the restriction level; a restricted unit until the browser window is closed, the public units kept; a map in its own tab or window; Hide layers), then the link that wins and the 30 days. |
| `ui_layout_label_restored` | Your last session was restored | Definition as proposed, no description. |

Both are labels with the Control role, no data type, nothing added to `ui_layout_state` (57 fields, 46 constants).

## 2. Existing texts brought into line

| Term | Change |
|---|---|
| `ui_layout_label_reset` | Gains a **description** (it had a definition only): this pane's view only, and "To return every setting of both panes to its default, use Reset all." A description means the ↺ mark now has a styled window if the page offers one; the definition is unchanged for the plain hover. |
| `ui_layout_label_search` | "Nothing is chosen at first" became "The first time you open the application nothing is chosen"; a closing paragraph says the choice is remembered, a link wins, Reset all empties the box. |
| `ui_layout_units_selection` | The selection is remembered until cleared or Reset all; a restricted unit is forgotten when the browser window is closed. |
| `ui_layout_map_selection` | The drawing and the Draw tool are remembered until cleared or Reset all. |
| `ui_layout_map_view` | Remembered; Reset view returns to the whole area. |
| `ui_layout_scatterplot_zoom` | "carried in a shared view and remembered in this browser". |
| `ui_layout_map_placement` | A map in its own tab or window is not reopened. |
| `ui_layout_state` | One sentence: the application also keeps the state in the browser; what is kept is written on Reset all, which returns the state to the defaults declared there. |
| `gcu_loc_coordinates-restriction_level` | "The browser never remembers the level: it comes from the server every time the page opens." |

`ui_layout_input_search` said nothing about starting empty and is unchanged. `ui_layout_map_layers-hidden` already said in its note that the page does not remember it. `ui_layout_label_coordinates-privacy` is Milko's text and is left as it is.

The manual page on the map and the scatterplot gains the paragraph *What the browser remembers*. That page has since moved to the application's own manual as `scatterplots.map-and-scatterplot` (see `2026-12-10-handoff-from-metadata-store-application-manual.md`).

## 3. Checks

Reload 33,364 documents; validation sweep 33,307 passed, 0 errors; both terms served with their texts; the dictionary service's suite 171 of 171.
