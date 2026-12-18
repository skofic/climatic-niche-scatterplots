---
title: Surveyed cells and grid data
definition: The two ways a place on the map can be read in the scatterplot, and what each answer is worth.
---

# Surveyed cells and grid data

![The same polygon over the Pyrenees read twice on WorldClim 2.1: as 1,441 surveyed cells, which stay within the grey cloud, and as 18,683 grid cells, which reach colder and wetter climates where no forest was surveyed.](images/surveyed-cells-and-grid-data.png)

When you draw an area on the map, the scatterplot shows its climate. But *which places* inside the area does it read? There are two answers, and choosing between them is the most consequential decision you take when you join a place to its climate.

## Two kinds of place

**Surveyed cells** are the squares of one kilometre in which a national forest inventory recorded trees. They come from EU-Forest, a harmonised compilation of the forest inventories of Europe: about a quarter of a million cells, each with the list of the species found there. They are what the scatterplot's grey base layer is made of, and the cells where a given species was found make its species layer. A surveyed cell is a place where there **is forest and someone looked at it**.

**Grid cells** are the squares of a climate dataset. A climate dataset covers the land without gaps: every square kilometre has its temperature and its precipitation, whether it holds a forest, a field, a town or a glacier. A grid cell is simply **a place**.

## What each reading tells you

| | Surveyed cells | Grid cells |
|---|---|---|
| What is read | Only the inventoried forest inside your area. | Every cell of the climate grid inside your area. |
| The question it answers | What climate do the *forests* of this area have? | What climate does this *area* have? |
| Where it falls in the plot | Always inside the grey cloud: these are places of the base layer. | Anywhere: also outside the cloud, in climates no surveyed forest has. |
| Where the survey has no plots | Nothing is read; the selection is empty. | The area is read all the same. |
| Size of the area | No limit. | Limited to the number of cells the installation reads at once. |
| Climate sources | All three. | WorldClim 2.1 and CHELSA 2.1 only; the EU-Trees4F predictors, at 10 km, have no 1 km grid. |

## Choosing

Read by **surveyed cells** when your question is about forest as it stands, and when you want to compare like with like: the species layer is made of surveyed cells, so an area read the same way is compared with the species on equal terms. It is the reading to use to ask *do the forests of this region lie in the climate of this species?*

Read by **grid cells** when your question is about a place whatever grows there today: a site where a new unit could be established, land to be planted, a region the inventory covers poorly, a mountain whose upper slopes have no plots. It is the reading to use to ask *what climate would trees find here?* Remember then that the grid includes the lake, the summit and the valley floor: marks outside the grey cloud are often places where no forest grows, not a discovery.

Neither reading tells you that a species *is* in your area. Surveyed cells inside the species' cloud share its climate; whether the species grows in them is what the presence layer of the map shows.

## Where you choose

In the scatterplot's [Plot layers](#/manual/scatterplots.scatterplot.layers?at=map-selection-layer), the map selection layer has a menu, [Cells](ui_layout_scatterplot_selection_cells.md), with [Surveyed cells](ui_layout_scatterplot_selection_surveyed.md) and [Grid cells](ui_layout_scatterplot_selection_grid.md). The plot opens on grid cells where the source has them. The count beside *Map selection* always says which were read and how many: *2,073 surveyed cells*, *216 grid cells*.

## Points

A single point follows the same choice. Read by grid cells, it takes the cell that holds it. Read by surveyed cells, it takes the nearest surveyed cell within the [distance the installation allows](ui_layout_fact_nearest-cell-distance.md), 5 km unless set otherwise; farther than that from any surveyed forest, the point has no values.

## Limits to keep in mind

- An area that holds more grid cells than the [installation's limit](ui_layout_fact_grid-cells-limit.md) is not read as grid cells: draw a smaller one, or read it by surveyed cells.
- The axes of the plot are fixed by the surveyed cells and do not stretch. Grid cells whose climate falls beyond them are counted in a note under the plot and not drawn.
- An installation may not hold the [1 km grids](ui_layout_fact_climate-grids.md) at all. There every place is read by surveyed cells, and a warning mark says so.
