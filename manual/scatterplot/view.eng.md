---
title: View and suitability classes
definition: The choice between the four layers and the EU-Trees4F suitability classes, and the settings of the classes.
---

# View and suitability classes

![The European beech in the Suitability classes view, 2051–2080 under RCP 8.5: stable, decolonised and newly suitable cells, with the arrows of the climate shift.](images/view-classes.png)

[View](ui_layout_scatterplot_view.md), at the right of the Axes row, chooses between two ways of drawing the species.

- [Layers](ui_layout_scatterplot_view_layer.md), the usual view: the four layers described in [The scatterplot](#/manual/scatterplots.scatterplot).
- [Suitability classes](ui_layout_scatterplot_view_classes.md): every surveyed place coloured by what EU-Trees4F models for the species there, now and in the chosen future.

The classes view exists only when the source is EU-Trees4F and a future period is chosen, because the classes come from the EU-Trees4F maps. Elsewhere the menu is not shown.

## What the classes are

EU-Trees4F publishes, for each species, a map of where the climate suits it today and a map for each future. Compare the two at one place and there are four cases:

| Class | Today | In the chosen period | Meaning |
|---|---|---|---|
| [Stable](ui_layout_scatterplot_view_classes_legend_1.md) | suitable | suitable | Ground the species is expected to keep. |
| [Decolonised](ui_layout_scatterplot_view_classes_legend_2.md) | suitable | not suitable | Ground it is expected to lose. |
| [Newly suitable](ui_layout_scatterplot_view_classes_legend_3.md) | not suitable | suitable | Ground that opens to it. |
| [Unsuitable](ui_layout_scatterplot_view_classes_legend_0.md) | not suitable | not suitable | Not drawn in colour. |

These are the same maps as the [EU-Trees4F layers of the map](#/manual/scatterplots.map.layers?at=eu-trees4f). The map shows where the ground is kept, lost or gained; this view shows in which **climates**. It follows a figure of the EU-Trees4F paper. Look at where each colour gathers: on which side of the niche the ground is lost, and on which side it opens.

The units are drawn over the classes as in the Layers view, so you can read which class of climate each unit sits in.

## The settings of the view

When the classes view is on, a group of settings takes the place of the species layer's.

- [Suitability variant](ui_layout_scatterplot_view_classes_variant.md): [Potential (climate only)](ui_layout_scatterplot_view_classes_variant_potential.md) counts every place whose future climate would suit the species; [With natural dispersal (MigClim)](ui_layout_scatterplot_view_classes_variant_dispersal.md) counts only those the species can reach by its own seed in the time available. With natural dispersal there is less newly suitable ground. The same choice governs the map's future layer.
- [Cells at](ui_layout_scatterplot_view_classes_position.md): [Present climate](ui_layout_scatterplot_view_classes_position_present.md) draws each cell where it is today, coloured by its future, which is the choice of the paper; [Selected period](ui_layout_scatterplot_view_classes_position_future.md) draws the same cells where they will be.
- **The arrows.** With shift arrows on, the plot is divided into bins of climate and each bin gets a thin arrow: the mean shift, from present to future, of the cells of today's suitable ground in that bin. A thick arrow gives the mean shift of them all. [Arrow bins](ui_layout_scatterplot_view_classes_bin.md) sets the size of the bins (finer bins, more arrows), and [Cells per arrow](ui_layout_scatterplot_view_classes_bin_min.md) the least number of cells a bin needs to get an arrow, which keeps out arrows that would rest on a handful of cells.

## The base layer in this view

In the classes view the grey base layer shows every surveyed place **twice**, at its present and at its future climate. The grey cloud is therefore larger than in the Layers view: it is the climate of Europe's forests today and in the chosen period together, the ground on which the classes are read.
