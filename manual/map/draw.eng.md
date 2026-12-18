---
title: Draw
definition: How to mark a place or an area on the map and read its climate in the scatterplot.
---

# Draw

![A polygon drawn over the Pyrenees: the footer describes it, and the scatterplot shows its 1,441 surveyed cells in green among the cells of the species.](images/draw.webp)

Everything else on the map shows you data that exist. [Draw](ui_layout_map_draw-mode.md) lets you ask about a place of your own: mark a point or an area, and the scatterplot shows the climate of that place among the climate of the species and of the units.

## Drawing

Choose in the Draw menu what your clicks on the map will do.

| Choice | How you draw | Use it for |
|---|---|---|
| [Off](ui_layout_map_draw-mode_none.md) | A click only reads the values at that place, in the footer. Nothing is drawn. | Moving about and looking. |
| [Point](ui_layout_map_draw-mode_point.md) | One click places a point. | One site you want to keep in view. |
| [Box](ui_layout_map_draw-mode_box.md) | Click one corner, move, click the opposite corner. | A quick area. |
| [Polygon](ui_layout_map_draw-mode_polygon.md) | Each click adds a corner; a double click closes the shape. | An area a rectangle fits badly: a valley, a mountain range, a forest. |

You can still drag and zoom the map while you draw. There is one drawing at a time: a new one replaces the last. The drawing stays when you change the menu, and it is remembered when you come back.

## What the scatterplot shows

Your [drawing](ui_layout_map_selection.md) is sent to the scatterplot at once.

- **An area** becomes the scatterplot's map selection layer: the cells inside the area, in green, each at its climate. You see at a glance whether the area lies in the middle of the species' climate, at its edge or outside it.
- **A point** becomes a single mark at the climate of that place.

In a future period the marks move to the future climate of the same places, with arrows from where they are today.

**Which cells?** The scatterplot can read your area in two ways: only the places where forest was surveyed, or every cell of the climate grid inside the area. The answers differ, and the choice is yours to make in the scatterplot's layer settings. [Surveyed cells and grid data](#/manual/scatterplots.concepts.surveyed-cells-and-grid-data) explains the difference; read it before you draw conclusions from an area.

## What it is good for

- **A candidate area for a new conservation unit.** Draw it and see whether its climate is one that the existing units of the species already cover, or one that none of them has.
- **The surroundings of a unit.** Draw the valley or the massif around it and compare the unit's position with the climate available nearby, today and in a future period.
- **A site**, such as a place seed could be moved to or collected from: place a point and read it against the species' envelope.
- **A region you are responsible for**: draw it and read where its forests sit in the climate of each species you choose.

## Clearing and limits

[Clear](ui_layout_map_label_clear.md), beside the menu, removes the drawing from the map and the map selection from the scatterplot. Clearing it in the scatterplot does the same.

Two limits apply to areas. An area that holds more cells of the climate grid than the installation reads at once is not read at all: the request is refused before anything is read, and a note under the scatterplot gives the number of cells and the limit. Then draw a smaller area, or read it by surveyed cells. And an area outside the [project region](ui_layout_map_layer_region.md), or over the sea, holds no cells at all.
