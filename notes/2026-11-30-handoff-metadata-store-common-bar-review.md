# Handoff: review of the section common to both panes (2026-11-30)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.
Written under the shared guidelines; §6 lists the amendments this round makes to them.
**Status: draft for Milko's reading; every text is a proposal he may reword.**

## 1. Why

Milko reviewed the section of the joint page that is common to the map and the scatterplot (the groups Search, Coordinates privacy, Flag reference point, Selected units, Layout) and edited several terms himself (`metadata-store` `965155a`). This note asks for what he left to this session: one label rewritten, five new terms, one term retired, and a few corrections to texts that describe the panes.

Decisions of the review that shape the texts:

- **The standard styled window** of a label, an input or a control shows `_title` (a link to the term page), `_definition` (italic) and `_description`, nothing else. `_uses`, `_methods`, `_issues` stay on the term page and behind the warning marks. The elements that belong to the map and the scatterplot themselves (legends, unit windows) are not concerned.
- **A popup menu shows its current option's term**: styled when the option has a description, dark (definition only) when it has none, nothing when the options are plain values (the thresholds).
- **A label and its input are two terms**, each with its own text: the label says why, the input how.
- The descriptions no longer close with "A form field, set with …" (Milko removed the sentence in his own edits). Please do not add it to the texts below.

## 2. Search group

### ui_layout_label_search    (exists: change `_definition`, add `_description`)
```
Kind:        label; the title of the Search group.
Where:       common section › Search › group title; styled window.
_title:      Search                                             (unchanged)
_definition: The species, the country and the conservation unit chosen here apply to the map and to the scatterplot together.
_description:Nothing is chosen at first: both panes show every conservation unit the [restriction level](gcu_loc_coordinates-restriction_level.md) allows, and no species.

             Choosing a [species](species.md) brings its data to both panes. The map offers its layers (presence, suitability, range) and shows the units that conserve it; the scatterplot colours the surveyed cells where the species was observed over the grey cells of all surveys, draws the species envelope and places its units in that climate.

             Choosing a [country](gcu_id_country.md) keeps, on both panes, only the units of that country, and the species suggested in the search box are counted within it.

             Choosing a [unit](gcu_id_number.md) does not hide the others: the unit is marked with a cyan ring on both panes and the map moves to it, so that it can be read against the rest. Its country is set with it, and its species when the species chosen so far is not conserved there.

             Each choice appears as a badge beside the search box and is removed with its × mark.
```

### ui_layout_input_search    (new)
```
Kind:        label of an input (no `_data`: the box stores nothing itself, it sets `species`, `gcu_id_country` and `gcu_id_number`).
Where:       common section › Search › the text box; `_title` is the placeholder; styled window, shown while the box is empty.
_title:      Species, country or unit number
_definition: Type the first letters of a scientific name, a country name or code, or a conservation unit number: the matching entries will appear as you type, ready to be selected. (Milko's current text of ui_layout_label_search, moved here.)
_description:The list opens at the second character and has up to three parts.

             **Species**: the scientific names that contain what was typed, the species conserved in most units first, each with its number of units. Two marks may follow the name: ● the species has a presence map (European Atlas of Forest Tree Species); ▦ the species has surveyed cells, so the scatterplot can draw its climate. A species with neither mark still shows its units.

             **Country**: the countries whose name contains, or whose three-letter code begins with, what was typed, each with its code and number of units.

             **Unit**: the [unit numbers](gcu_id_number.md) that begin with what was typed, among the units of the country and species already chosen, each with its first species. A unit whose coordinates are restricted says so, and a ⚠ marks a unit whose [reference point is flagged](gcu_loc_climate_flag.md).

             Click an entry, or move with the arrow keys and press Return; Escape closes the list. Choosing a species clears the country and the unit; choosing a country clears the unit.
_notes:      The `_input` sub-namespace is new (labels of inputs, beside `_label`); added to the guidelines §5 in this round.
Binds:       the placeholder and the hover of the search box; the prompt drawn in the empty scatterplot uses the `_definition`.
```

### ui_layout_label_units-count    (new)
```
Kind:        label; a count. Shown as "<n> units"; dark window.
_title:      units
_definition: Number of conservation units matching the search, at the current restriction level.
```

### ui_layout_label_restricted-count    (new)
```
Kind:        label; a count. Shown as "<n> restricted"; dark window.
_title:      restricted
_definition: Number of those units whose coordinates are restricted.
```

### ui_layout_label_flagged-count    (new)
```
Kind:        label; a count. Shown as "⚠ <n>", only when not zero; dark window made of the definition followed by the thresholds in use, which the page composes.
_title:      flagged
_definition: Number of those units whose reference point is flagged.
```

`ui_layout_label_restricted` and `ui_layout_label_flagged` stay: the suggestion list and the map's status line use them. `ui_layout_label_country` and `ui_layout_label_unit` stay as the headings of the suggestion list.

### ui_layout_label_species    (retire)

Replaced everywhere by `species` (same title): the badge, the heading of the suggestion list, and the species selector of a pane opened alone. No text and no edge of the dictionary refers to it (searched in `data/`). The pages stop reading it before the term is removed.

### The badges

No request: the three badges open the styled window of `species`, `gcu_id_country` and `gcu_id_number` as they are. Their texts describe the data, not the filter; the why is in the Search label. Milko may want a description on `gcu_id_country` (it has none).

## 3. The two Clear buttons

`ui_layout_label_clear` labels two different buttons. Milko's new definition ("Reset the conservation units selection, no units will be selected.") fits the one of the Selected units group. The other removes what was drawn on the map; it sits beside the Draw control of the map and, in the joint page and the scatterplot, in the "map selection" group.

### ui_layout_map_label_clear    (new)
```
Kind:        label of a button.
Where:       map › Draw › button; joint page and scatterplot › map selection › button; dark window.
_title:      Clear
_definition: Remove the point or shape drawn on the map; the scatterplot stops marking it.
```

`ui_layout_label_clear` keeps Milko's text and stays on the Selected units button. The × of a badge shows its title only.

## 4. Selected units

Decided with Milko: **`ui_layout_units_selection` is kept as it is**, as the property of the state that holds the selected unit numbers; it is no longer shown in the interface. The group title is now `ui_layout_units_mode` ("Selected units").

One correction follows from Milko's renaming: the description of `ui_layout_units_selection` links to the mode as "[Units shown](ui_layout_units_mode.md)"; the title is now "Selected units", the same as its own. Proposed: "…how the selection is drawn is set by the [popup menu of the Selected units group](ui_layout_units_mode.md)." The `ui_layout` namespace description and the manual page `using/map-and-scatterplot` name the same two terms and are worth re-reading for the same reason.

## 5. Milko's texts read against the panes' behaviour

For Milko to accept or reword; none is applied by this session.

| Term | Text | Remark |
|---|---|---|
| `ui_layout_label_coordinates-privacy` `_description` | "only those belonging to the country of the user, determined through authentication at the beginning of the session" | The panes do not authenticate. At the management level they show the restricted units of the **country chosen in the search box**; who may ask for which country is the portal's part, not built yet. Proposed: "…but only those of the country chosen in the search; the portal grants this level to the managers of that country." |
| `ui_layout_map_placement` `_description` | "If you close either tab or window will bring tha map to its original page alongside the scatterplot." | Typo and missing subject; only closing the **map's** tab or window brings it back. Proposed: "Closing the map's tab or window brings the map back to its page, alongside the scatterplot." |
| `ui_layout_mode` `_description` | "arrange both paned" | "panes". |
| `ui_layout_label_layout` `_description` | "By default the map is on the left of the scatterplot." | True in a wide window; in a tall one the adaptive mode puts the map above. Proposed: "By default the map is on the left of the scatterplot, or above it in a tall window." |
| `ui_layout_units_hide` `_definition` | "Every unit, except the selected ones, are drawn" | "is drawn". |

Also: the working copy of `metadata-store` holds an uncommitted change in `data/EUFGIS/gcu/terms.properties.json` (the enumeration-root roles moved from `gcu_loc_coordinates-restriction` to `gcu_loc_coordinates-restriction_level`). It matches the commit's edges; it is only not committed.

## 6. Guidelines amended in this round (by this session, after the reply)

- §4.1: the closing sentence "A form field, set with …" is dropped from descriptions.
- §5: the `_input` sub-namespace for the label of an input.
- §6: the standard styled window (title as link, definition in italics, description) for labels, inputs and controls; the popup rule of §1; the richer card stays behind the warning marks.

## 7. What this repository does after the reply

Binds the search label and input to their two terms, removes the ● ▦ legend, splits the counts into three elements, opens the badge windows, makes Flag reference point its own group, labels Selected units with `ui_layout_units_mode`, gives the popups their option's window, switches the map-drawing clear buttons to `ui_layout_map_label_clear`, and replaces `ui_layout_label_species` by `species`. Then it tells `metadata-store` that `ui_layout_label_species` can be removed.
