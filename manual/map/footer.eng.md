---
title: The footer
definition: The line under the map that reports the place, the unit or the shape you last clicked or drew.
---

# The footer

![The footer after a click on the map: latitude, longitude, the value of the presence layer and the elevation.](images/footer.png)

Under the map runs one line of text. The principle is simple: **the footer answers your last gesture on the map.** The information mark, at the other end of the pane, tells what the map shows as a whole; the footer tells about the one thing you just pointed at. Until you do something it reads [Click the map to read the values at that location](ui_layout_map_label_click.md).

## After a click on the map

With Draw off, a click reads the place under the pointer and changes nothing:

- its latitude and longitude;
- the value of each Atlas or EU-Trees4F layer that is switched on, at that place;
- its [elevation](ui_layout_map_label_elevation.md), from the 1 km climate grid, which arrives a moment later.

This is the quickest way to put a number on a colour: click where the presence layer is dark, then where it is pale.

## After a click on a unit

The footer gives the unit's number and what is known about its reference point: whether it is flagged and why, and its distance from the unit's area. The unit becomes the chosen unit on both panes. Resting the pointer on a unit, without clicking, opens a window with the same facts and more; that window is for reading only.

## After drawing

For a point the footer gives its coordinates and elevation. For a box or a polygon it describes the shape: what it is and how many corners it has, its extent, its [area](ui_layout_map_label_area.md) in square kilometres and its elevation as a mean with the lowest and the highest in brackets. An area too large for its elevation to be computed says so and still shows its extent and area. The information mark lists the corners one by one.

## What to look for

- **No value for a layer** (a dash): the layer has no data at that place, as over the sea or outside the area the layer covers.
- **No elevation**: the place is outside the project region, or the 1 km grids are not installed where you are working.
- **A message about restricted coordinates**: the unit you chose in the search box may not be shown on the map; it is still drawn in the scatterplot if your rights allow it.
