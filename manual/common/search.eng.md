---
title: Species, country and unit
definition: The search box that decides which species and which conservation units both panes show.
---

# Species, country and unit

![The list that opens while you type: "fag" finds the European beech and its 28 units in France.](images/search-list.png)

![The European beech in France: the two badges beside the search box, and the counts of units, restricted units and flagged units.](images/search-france.webp)

![The counts at the Values level, for the European beech in all countries: 530 units, 89 of them with restricted coordinates, 16 flagged.](images/search-restricted-count.png)

The search box at the left of the [Units](ui_layout_units.md) row is where every session starts. It frames what you look at in three ways: by species, by country and by a single conservation unit. One box takes all three.

## Finding what you want

Type the first letters of a scientific name, of a country's name or code, or of a unit number. From the second character a [list](ui_layout_input_search.md) opens with up to three parts.

- **Species**: the scientific names that contain what you typed, the species conserved in most units first, each with its number of units. A ● after the name says that the species has a presence map; a ▦ says that it has surveyed cells, so the scatterplot can draw the climate it lives in. A species with neither mark still shows its units.
- **Country**: the countries that match, each with its code and its number of units.
- **Unit**: the unit numbers that begin with what you typed, among the units of the species and the country already chosen. A unit with restricted coordinates says so, and a ⚠ marks a unit whose [reference point is flagged](#/manual/scatterplots.common.flag-reference-point).

Click an entry, or move with the arrow keys and press Return. Escape closes the list.

If you do not know what to type, press the ▾ button at the end of the box: it opens the [list of every species](ui_layout_input_search_browse.md), grouped by genus. A [switch](ui_layout_input_search_presence-only.md) in that list keeps only the species that have a presence map.

## What you chose

Each choice appears beside the box as a small badge: the species, the country, the unit. Rest the pointer on a badge to read about it; press its × to remove that choice. Choosing a species clears the country and the unit, and choosing a country clears the unit, because they would no longer agree.

## What each choice does

| You choose | On the map | In the scatterplot |
|---|---|---|
| A [species](species.md) | The units that conserve it are drawn, and the layers that exist for it become available: presence, suitability, the range outline. | The species layer shows the climate of the places where it was observed, with its envelope; the units that conserve it are drawn in that climate. |
| A [country](gcu_id_country.md) | Only that country's units are drawn. | Only that country's units are drawn. The species layer does not change: the climate a species lives in is not a matter of borders. |
| A [unit](gcu_id_number.md) | The unit is marked with a coloured ring, and its outline is drawn where it may be shown. | The unit is marked with the same ring. |

A chosen unit is a highlight and never a filter: the other units stay, so that you read the unit among its neighbours. With no species chosen the map shows all units and the scatterplot shows the climate of all surveyed places, with no species layer.

## The counts

After the badges the row tells you what your choices hold, for example *441 units · 0 restricted · ⚠ 12*.

- [units](ui_layout_label_units-count.md): how many conservation units match the species and the country.
- [restricted](ui_layout_label_restricted-count.md): how many of them have coordinates that may not be published. What you see of those depends on your rights; see [Units with restricted coordinates](#/manual/scatterplots.concepts.restricted-units).
- ⚠ [flagged](ui_layout_label_flagged-count.md): how many have a reference point that the current thresholds mark as doubtful. The number changes when you change the thresholds.

The counts are the quickest check that the panes show what you think: a country with twelve units of a species should show twelve.

```view panes Open the application on the European beech in France
{ "species": "Fagus sylvatica", "gcu_id_country": "ISO_3166_1_FRA", "ui_layout_map_view": { "type": "Polygon", "coordinates": [[[-5.5, 41.0], [10.0, 41.0], [10.0, 51.5], [-5.5, 51.5], [-5.5, 41.0]]] } }
```
