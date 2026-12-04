# Handoff: review of the map pane (2026-12-04)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.
Written under the shared guidelines. §9 lists what this round would add to them.
**Status: draft for Milko's reading; every text and every identifier is a proposal he may change.**

## 1. Why

Milko reviewed the map pane (the legend row, the Map layers section, Base map and Draw) and added three remarks on the common section. His review is `scrapbook/2026-11-24 Application review-map-pane.md` in this repository; he edited several descriptions himself, so read the live terms before changing any text below. The decisions that shape this request, all agreed on 2026-12-04:

- **The standard styled window** (title as link, definition in italics, description) now applies to every label, popup, check box and slider of the map pane. A term the pane shows therefore needs a `_description` to open the styled window, and its description must stand on its own: no pointer to another control ("Its opacity is …") is needed, since each control has its own window.
- **The info window ("i") and the hints window ("?") become tables**: a label on the left, the value on the right. Each row label is a term.
- **Two popups of the Future layer get controlled vocabularies of their own** (§4).
- **A box or polygon drawn on the map becomes a layer of the scatterplot**, with the same drawing choices as the species layer (§6).
- **A switch hides every layer above the base map** (§5). Dragging the rows to reorder the layers and layer groups wait until the scatterplot pane is reviewed.
- **The installation fact gets a term**: whether the 1 km climate grids are installed (§7), so that the Draw warning can be conditional.
- **A selected unit is always shown on both panes**, whatever the species or the country (§8, for the manual).

## 2. Common section and legend row

### ui_layout_input_search    (exists: change `_description`)
```
Change:      in the Species paragraph, the two marks on their own lines, as a list:

             **Species**: the scientific names that contain what was typed, the species conserved in most units first, each with its number of units. Two marks may follow the name:

             - ● the species has a presence map (European Atlas of Forest Tree Species);
             - ▦ the species has surveyed cells, so the scatterplot can draw its climate.

             A species with neither mark still shows its units.

Add, as the last paragraph:
             The ▾ button at the end of the box, or the down arrow key in the empty box, opens the list of every species, grouped by genus; a switch keeps only the species with a presence map.
```

### ui_layout_input_search_browse    (new)
```
Kind:        label; a button. Dark window (definition only).
Where:       common section › Search › the ▾ button at the right end of the search box.
_title:      All species
_definition: Open the list of every species, grouped by genus.
```

### ui_layout_input_search_presence-only    (new)
```
Kind:        label; a switch inside the species list. Not stored in the state. Dark window.
_title:      With a presence map only
_definition: Keep only the species that have a presence map (●).
```

### ui_layout_map_label_hints    (exists: restructure)
```
Kind:        label; the title and the content of the "?" window of the map pane.
Now:         `_title` holds the whole line of hints, `_definition` holds "The pane's interaction hints."; the window shows the definition as its heading and the title as its body.
_title:      Interaction hints
_definition: What the mouse and the keyboard do on the map.
_description:| Action | What it does |
             |---|---|
             | Drag | Move the map. |
             | Wheel | Zoom in and out. |
             | Click | Read the climate at that place. |
             | Click a unit | Choose it on both panes. |
             | Option-click a unit | Add it to, or remove it from, the selected units. |
             | Escape | Release the chosen unit. |
             | [Draw](ui_layout_map_draw-mode.md) | Draw a point, a box or a polygon, sent to the scatterplot. |
_notes:      The page draws the table of the description in the window; the first column is the action, in the style of a label.
```
Please restructure `ui_layout_scatterplot_label_hints` the same way (title "Interaction hints", a definition, its hints as the same two-column table), so that both panes read alike; its content is reviewed with the scatterplot pane.

### ui_layout_label_reset    (exists: change `_title`)
```
_title:      Reset view        (was "reset view"; capitals are set by styles, never by the text)
```
If other label titles of the panes start with a lower-case letter only because of how they were first shown, tell us which; we will list the ones to change with the scatterplot round.

### Row labels of the info window    (new, five labels)
```
Kind:        labels; the left column of the "i" window of the map pane. Dark window each.
Existing terms serve three rows: `ui_layout_label_country` (Country), `ui_layout_label_unit` (Unit), `ui_layout_map_selection` (Map selection).

ui_layout_map_label_available-layers
_title:      Available layers
_definition: The map layers that exist for the chosen species.

ui_layout_map_label_future-settings
_title:      EU-Trees4F future
_definition: The scenario, the period and the variant of the EU-Trees4F future layer.

ui_layout_label_units-summary
_title:      Units
_definition: The conservation units matching the search: how many are shown, restricted, flagged and selected.

ui_layout_label_selected-count
_title:      selected
_definition: Number of units in your selection; they are shown on both panes whatever the species and the country.

ui_layout_label_selected-hidden
_title:      not shown on the map
_definition: Selected units whose coordinates are restricted: they appear in the scatterplot only.
```

## 3. Map layers section

### ui_layout_map_label_overlays    (new)
```
Kind:        label; the title of the third group of the Map layers section. Replaces the namespace `ui_layout_map_layer` as that group's title.
Where:       map pane › Map layers › third group, holding Chorology and Units.
_title:      Outlines and units
_definition: The layers drawn as lines and points over the rasters: the species' native range and the conservation units.
_description:[Chorology](ui_layout_map_layer_chorology.md) is the outline of the species' native range; [Units](ui_layout_map_layer_units.md) are the conservation units, as reference points or polygons. Both stay readable over the Atlas and EU-Trees4F layers.
```
`ui_layout_map_layer` stays the namespace and the title of the section the gear mark opens ("Map layers").

### ui_layout_map_layer_t4-current    (exists: change `_description`, add `_notes`)
```
_description:Where the ensemble of models places the species today, as suitable or not suitable for each 10 km cell, limited to its native range.

             Default *off*.
_notes:      Draws the EU-Trees4F file `<species>_ens-sdms_cur2005_bin_nat.tif`. `cur2005`: the current period, named by its middle year (1991–2020). `bin`: binary, a threshold applied to the models' probability (the dataset also publishes the probability, `prob`, not used here). `nat`: cut to the native range, the chorology outline; the alternative `pot` is the potential distribution, every climatically suitable cell.
```

### ui_layout_map_layer_t4-future    (exists: change `_description`, add `_notes`)
```
_description:Where the ensemble of models finds a suitable climate for the species in a future period, as suitable or not suitable for each 10 km cell. The [scenario](ui_layout_map_layer_t4-future_scenario.md), the [period](ui_layout_map_layer_t4-future_period.md) and the [variant](ui_layout_scatterplot_view_classes_variant.md) beside the check box choose which future is drawn; they are available while the layer is switched on.

             Default *off*.
_notes:      Draws `<species>_ens-sdms_<rcp45|rcp85>_fut<2035|2065|2095>_bin_<pot|disp>.tif`: scenario, the map's middle year, binary, and the variant (`pot` potential, `disp` with natural dispersal).
```
The colours ("yellow", "magenta") can leave both descriptions: the legend shows them.

### The opacity sliders    (exist: six terms, check only)
`ui_layout_map_layer_<layer>_opacity` already carry title, definition and description, so they open the styled window as they are. Milko removed the references to them from the layer descriptions; nothing else is asked.

## 4. The two popups of the Future layer

Today the two popups write the map's own `env_climate_scenario` and `env_climate_period` and take their options from the service's catalogue; they have no term of their own, so they have no window. Milko asked for two enumeration descriptors, so that a new scenario or period is added by adding an element. Agreed with him: they are controls of the layer, named under it, each an enumeration over existing elements.

### ui_layout_map_layer_t4-future_scenario    (new)
```
Kind:        control with options; an enumeration whose elements are the existing `env_climate_scenario_rcp45` and `env_climate_scenario_rcp85`.
Where:       map pane › Map layers › EU-Trees4F › Future › first popup. The popup shows its current option's window.
_title:      Future scenario
_definition: The emission scenario of the EU-Trees4F future layer.
_description:EU-Trees4F modelled its futures under two pathways of the IPCC Fifth Assessment Report: [RCP 4.5](env_climate_scenario_rcp45.md), the intermediate one, and [RCP 8.5](env_climate_scenario_rcp85.md), the highest. Default RCP 4.5.
_data:       _scalar._enum over itself; default env_climate_scenario_rcp45
Binds:       the popup `#t4scenario`; replaces the map's use of `env_climate_scenario`.
```

### ui_layout_map_layer_t4-future_period    (new)
```
Kind:        control with options; an enumeration whose elements are the existing `env_climate_period_worldclim14_1991-2020`, `_2021-2050` and `_2051-2080`.
Where:       map pane › Map layers › EU-Trees4F › Future › second popup.
_title:      Future period
_definition: The climate period that drives the EU-Trees4F future layer.
_description:Each future map is driven by the climate of the thirty years before its middle year: the climate of 1991–2020 gives the map centred on 2035, 2021–2050 the map centred on 2065, and 2051–2080 the map centred on 2095. Default 1991–2020.
_data:       _scalar._enum over itself; default env_climate_period_worldclim14_1991-2020
Binds:       the popup `#t4period`; replaces the map's use of `env_climate_period`.
```
Two questions for you. (a) Is an enumeration over elements that already belong to another enumeration the right construct here, or do you prefer the two controls typed as `_enum` over `env_climate_scenario` / `env_climate_period` with the page offering what the service's catalogue lists? Milko's aim is that adding an element updates the popup. (b) The current defaults of the map for these two values: please keep whatever `ui_layout_state` holds today and tell us.

### The three period elements    (exist: change texts)
```
env_climate_period_worldclim14_1991-2020
_definition: The climate of 1991 to 2020, the first EU-Trees4F future period.
_description:The mean of eleven EURO-CORDEX regional projections. It is not the present: it drives the EU-Trees4F distribution map centred on 2035.
_notes:      File code of the map it drives: `fut2035`.

env_climate_period_worldclim14_2021-2050
_description:The mean of eleven EURO-CORDEX regional projections. It drives the EU-Trees4F distribution map centred on 2065.
_notes:      `fut2065`.

env_climate_period_worldclim14_2051-2080
_description:The mean of eleven EURO-CORDEX regional projections. It drives the EU-Trees4F distribution map centred on 2095.
_notes:      `fut2095`.
```

### The two variant elements    (exist: fuller texts; Milko's "To do")
```
ui_layout_scatterplot_view_classes_variant_potential
_title:      Potential (climate only)                       (unchanged)
_definition: Every cell whose climate would suit the species, whether or not the species can get there.
_description:The widest answer the models give: all the area that becomes or stays climatically suitable in the chosen period. It ignores distance, so it includes places the species could occupy only if it were planted there. Read it as where the species could live; it is the variant to consult when planning seed transfer or new conservation units.
_notes:      EU-Trees4F `bin_pot` maps. The paper's Figure 1 uses this variant.

ui_layout_scatterplot_view_classes_variant_dispersal
_title:      With natural dispersal (MigClim)               (unchanged)
_definition: The suitable cells the species can reach by itself, by seed dispersal, in the time available.
_description:The potential area limited to what the species can colonise from where it grows today, simulated in thirty-year steps with the dispersal distances known for the species (the MigClim model). Read it as where the species is likely to be without human help; the difference from the potential variant is the area that only planting can fill.
_notes:      EU-Trees4F `bin_disp` maps: 30-year steps, negative-exponential kernel from species dispersal distances.
```
The other option elements of this section whose description is a code or a single technical line (the base map options, the draw modes) deserve the same treatment; we leave their wording to you and Milko, and ask only that every option the pane shows has a description, so that it opens the styled window.

## 5. Hiding the layers

### ui_layout_map_layers-hidden    (new)
```
Kind:        control; a switch. In the state, not remembered between sessions.
Where:       map pane › legend row › a mark after the gear mark.
_title:      Hide layers
_definition: Hide every layer above the base map; a second click brings them back.
_description:Shows the base map alone, so that you can see where you are, without changing which layers are switched on or how transparent they are. The legend and the Map layers section keep their settings while the layers are hidden.
_data:       _scalar._boolean; default false
Binds:       the new mark; a field of `ui_layout_state` with the constant false.
```

## 6. The map selection as a layer of the scatterplot

A point clicked or drawn on the map stays as it is today in the scatterplot. A box or a polygon becomes a layer there: the surveyed cells inside it, drawn like the species layer. The terms mirror the species layer's (`ui_layout_scatterplot_species`, `_species_mode`, `_species_opacity`).

### ui_layout_scatterplot_selection    (new)
```
Kind:        label; the name of the layer (as `ui_layout_scatterplot_species` is for the species layer).
_title:      Map selection layer
_definition: The scatterplot's map selection layer: the surveyed cells inside the box or polygon drawn on the map.
_description:Drawn above the species layer, in the colour of the [map selection](ui_layout_map_selection.md), so that you can compare the climate of a region with the climate of the species. It stays while you change the species and is removed with the Clear button of either pane.
```

### ui_layout_scatterplot_selection_mode    (new)
```
Kind:        control with options.
Where:       scatterplot pane › Plot layers › Map selection row.
_title:      Map selection drawing
_definition: How the cells of the map selection are drawn.
_description:Points draw every surveyed cell inside the shape; hexagon density bins them into hexagons shaded by count; hidden removes the layer. Default Points.
_data:       _scalar._enum over itself; options `_point`, `_hex`, `_none` with the titles Points, Hexagon density, Hidden; default `_point`.
```
If the option elements of `ui_layout_scatterplot_species_mode` can serve both controls, reuse them and tell us; otherwise three new elements.

### ui_layout_scatterplot_selection_opacity    (new)
```
_title:      Map selection opacity
_definition: Opacity of the layer, 0 (invisible) to 100 (opaque).
_description:Lets you fade the map selection layer to read the ones beneath it. Default 100.
_data:       _scalar._number_integer, 0–100, percent; default 100
```
The legend entry `ui_layout_scatterplot_label_map-selection` exists and stays; its title should start with a capital ("Map selection") if the titles are capitalised by the text.

## 7. The Draw warning and the installation fact

`ui_layout_map_selection._issues` says "On this server the values of a place come from the nearest surveyed forest cell within 5 km … Where the full 1 km climate grids are installed, WorldClim and CHELSA values come from the grid cell containing the place." It is shown on every server, and it is true only where the grids are absent (the showcase server). Two facts are mixed in it; they become two conditional warnings, and the `_issues` text is removed.

### ui_layout_fact_climate-grids    (new; the first installation fact)
```
Kind:        data term reported by the service; not a control the user sets. The page adds it to the state it evaluates conditions against (design note of 2026-11-30, §6).
_title:      1 km climate grids installed
_definition: Whether this installation holds the full WorldClim 2.1 and CHELSA 2.1 grids at 1 km.
_description:Where the grids are installed, the climate of a place clicked on the map is read from the grid cell that contains it. Where they are not, it is read from the nearest surveyed forest cell.
_data:       _scalar._boolean
_notes:      Reported by `climatic-niche-service` in its catalogue under this identifier. The laptop and the work server hold the grids; the showcase server does not.
```
The sub-namespace `ui_layout_fact` is new: facts of the installation that conditions may name. Tell us if you prefer another place or name.

### ui_layout_issue_nearest-cell    (new)
```
Kind:        warning. Host: ui_layout_map_selection (shown beside Draw).
_title:      Values from the nearest surveyed cell
_definition: EU-Trees4F values of a place come from the nearest surveyed forest cell within 5 km, not from the place itself; the read-out states the distance.
_description:A place farther than 5 km from any surveyed cell has no values. Select WorldClim 2.1 or CHELSA 2.1 to read the place's own 1 km cell, where those grids are installed.
_when:       { "std_dataset_ids": ["289546028956"] }
_notes:      `289546028956` is the key of the dataset record `EU-TREES4F_PREDICTORS_2022` (same remark as the other warnings).
```

### ui_layout_issue_no-grids    (new)
```
Kind:        warning. Host: ui_layout_map_selection.
_title:      1 km grids not installed here
_definition: This installation does not hold the 1 km climate grids: the values of a place come from the nearest surveyed forest cell within 5 km, for every climate source.
_description:A place farther than 5 km from any surveyed cell has no values. The read-out states the distance to the cell used.
_when:       { "ui_layout_fact_climate-grids": [false] }
```
Question: can a condition list hold a boolean, or must the fact be an enumeration of two elements? Choose what the validator accepts and tell us the stored form; the page compares as stored.

## 8. For the manual page `using/map-and-scatterplot`

- **Selected units** (Milko's rule): "A selected unit is always displayed in both panes, even when the selected species is not among its target species and when the unit does not belong to the selected country. Selected units serve to plan species migrations and alternative conservation units at the international level." A selected unit whose coordinates are restricted appears in the scatterplot and, on the map, only at the level that allows it.
- **Legend and Map layers**: a legend entry switches its layer and is disabled when the layer does not exist for the species; a check box of the Map layers section can be set even then, so that a configuration of layers and opacities outlasts the species.
- **The info window** is a table: available layers, the EU-Trees4F future settings, country, unit, map selection, and the units sentence.
- **Hide layers**, the species list behind the ▾ button, and the map selection layer of the scatterplot, as described above.

## 9. Guidelines

This round would add, once built: §6, an information window as a table of label terms and values; §4.3, a condition may name an installation fact reported by the service, not only a key of the state; §4.2, a control of a layer that offers a subset of an existing enumeration. We write them when your reply settles the constructs.

## 10. What this repository does after the reply

Binds the new terms, builds the page side on the laptop (info and hints tables, the species list, selected units always shown, the legend and check box rules, the Future controls, Hide layers, the map selection layer, the standard window on the whole pane), adds the fact to the service's catalogue, and Milko validates before anything is published.
