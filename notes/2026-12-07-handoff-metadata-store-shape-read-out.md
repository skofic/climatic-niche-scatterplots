# Handoff: the read-out of a drawn shape; the nearest-cell distance as an installation fact (2026-12-07)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.
Written under the shared guidelines. Every text and identifier is a proposal Milko may change. Built on the laptop on the proposed identifiers; the pages show placeholders until the terms exist.

## 1. Why

Milko, closing the map pane review on 2026-12-07: when you draw a point, the map's footer shows its coordinates and elevation; when you draw a box or a polygon it showed nothing. Decided with him: the footer shows what the shape is and how many corners it has, its extent, its area, and the elevation over it (mean, minimum, maximum); the full list of corners is in the information window ("i"). The elevation is read from the 1 km elevation layer, one cell at a time, so it is held to the existing grid cells limit (`ui_layout_fact_grid-cells-limit`) and is absent where the grids are not installed. Second decision: values that belong to a server are settings of the service reported as installation facts; the 5 km within which a point takes the nearest surveyed cell becomes one.

## 2. Elevation over a shape    (two new data terms)

`geo_shape_elevation` (mean) and `geo_shape_elevation_sd` exist; minimum and maximum exist only for units (`gcu_loc_elevation-min` / `-max`).

```
geo_shape_elevation_min    (new)
_title:      Geometry minimum elevation
_definition: Lowest height above sea level within the shape or geometry.
_data:       _scalar._number, unit as geo_shape_elevation (metres)

geo_shape_elevation_max    (new)
_title:      Geometry maximum elevation
_definition: Highest height above sea level within the shape or geometry.
_data:       as above
```
If you prefer the hyphen form of the unit terms (`geo_shape_elevation-min`), tell us; the service answers under these names.

## 3. Labels of the read-out    (map pane footer and the Map selection row of the information window)

```
ui_layout_map_label_corners    (new)
Kind:        label; written after a number: "Polygon, 7 corners".
_title:      corners
_definition: The points you clicked to draw the shape. The information window lists them as latitude, longitude.

ui_layout_map_label_area    (new)
Kind:        label; "Area: 1,797 km²". The page computes the area of the drawn shape on the sphere.
_title:      Area
_definition: The surface of the drawn box or polygon, in square kilometres.

ui_layout_map_label_elevation    (new)
Kind:        label; "Elevation: 521 m (142–1,374)".
_title:      Elevation
_definition: Mean elevation of the place, with the lowest and highest in brackets for a shape, from the elevation layer of the 1 km climate grid.
_description:For a point it is the elevation of the 1 km cell that contains it. For a box or a polygon it is read over every 1 km cell whose centre lies inside, up to the [number of cells](ui_layout_fact_grid-cells-limit.md) the installation allows. It is not shown where the 1 km grids are not installed.

ui_layout_map_label_elevation-too-large    (new)
Kind:        label; the page adds the two numbers: the cells in the shape and the limit.
_title:      Shape too large for its elevation
_definition: The shape holds more 1 km cells than this installation reads at once, so its elevation is not computed. Its extent and area are still shown.
```
Until they exist the page writes the titles of `geo_shape_area` and `geo_shape_elevation` ("Geometry area", "Geometry average elevation"), which are right but long for a footer; with the two labels it will use them for the point's elevation and the unit hover as well, if you see no objection.

## 4. The nearest-cell distance as an installation fact

```
ui_layout_fact_nearest-cell-distance    (new; the third installation fact)
Kind:        fact reported by the service in its catalogue (`facts`); Control role; not a field of the state's form.
_title:      Nearest surveyed cell distance
_definition: How far, in kilometres, a point may lie from the surveyed cell that answers for it on this installation.
_description:When a map selection reads the surveyed cells, a point takes the values of the nearest surveyed cell within this distance; farther than that it has no values. 5 km by default, which suits the 10 km cells of the EU-Trees4F climate layers.
_data:       _scalar._number, minimum exclusive 0, kilometres
_notes:      Service configuration `nearestCellKm`.
```

Texts that say "within 5 km" and should now point to the fact (as the Grid cells description points to the limit): `ui_layout_scatterplot_selection_surveyed` (definition), `ui_layout_issue_nearest-cell` (definition and description), `ui_layout_issue_no-grids` (description), `ui_layout_map_selection` (`_methods`), and the manual paragraph *What a map selection reads*. Proposed wording: "the nearest surveyed cell within the [distance](ui_layout_fact_nearest-cell-distance.md) the installation allows (5 km by default)".

## 5. Texts to complete

- `ui_layout_map_label_click` (the footer) or the manual: one sentence that a drawn box or polygon reports its corners, extent, area and elevation there.
- `ui_layout_map_selection` description: the information window lists the corners of a shape.

## 6. Guidelines

We add to §4.3 that an installation fact is the place for any value a server sets (limits, distances), and to §6 the read-out of a drawn shape (figures in the footer, the list in the information window).
