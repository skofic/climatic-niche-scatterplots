---
title: Plot layers
definition: The settings of the scatterplot's layers: how each is drawn, how opaque it is, in what order, and what moves with the climate.
---

# Plot layers

![Plot layers: Base layer, Species layer, Map selection layer, Units layer and Shared settings.](images/layers-panel.png)

The ⚙ mark of the legend row opens [Plot layers](ui_layout_scatterplot_layer.md): one row of settings for each of the four layers, and a last row for what they share.

## The order of the layers

The rows are in the order the layers are drawn, **the first at the back**. To change [the order](ui_layout_scatterplot_layer_order.md), drag a row by its caption over another row, or use the two small arrows beside the caption. A layer moves with all that belongs to it: the species with its envelope, the units with their rings and lines. The settings inside a row cannot be reordered. The legends follow the same order, and the ring of the chosen unit and the cursor's lines stay on top whatever you do.

Bring the units under the species to see the niche whole; bring your map selection over the units to see your area first.

## Drawing and opacity

Three layers hold thousands of places, and each has a *Drawing* menu with the same three choices.

| Choice | What is drawn | When to use it |
|---|---|---|
| Points | One small mark for each place. | The usual choice: you see every place. |
| Hexagon density | The plot is tiled with hexagons, each shaded by the number of places that fall in it. | When points pile up. Marks on the same spot hide one another, and a climate value is often shared by many places, above all with the 10 km source or with values given to a few decimals. Hexagons show where the crowd is thick and where it is thin. |
| Hidden | Nothing. | To take the layer away; the legend does the same. |

Beside each menu, an *Opacity* slider makes the layer more or less transparent, so that the layers beneath show through.

![The species layer as points, and as hexagons shaded by the number of cells.](images/layers-points-and-hexagons.png)

## Base layer

The [base layer](ui_layout_scatterplot_base.md) is every place of Europe where forest was surveyed (the cells of EU-Forest, a quarter of a million of them), in grey. It is the background against which everything else is read: the climates that European forests have. A species occupies a part of it; what lies outside it is climate that no surveyed forest has.

In a future period, in the Layers view, a second menu appears: [Base layer at](ui_layout_scatterplot_base_position.md).

- [Present climate](ui_layout_scatterplot_base_position_present.md), the choice it opens with: the base stays at today's climate, as the fixed ground. The units and your map selection move across it, and you see which of them leave the climates that forests, and the species, have today.
- [Selected period climate](ui_layout_scatterplot_base_position_future.md): the base moves to the chosen period and shows the climates Europe's forests are projected to have. The species layer has not moved, so you now see the niche against the future: where the two overlap, the species' climate will still exist somewhere in Europe; a part of the niche left outside the future base is a climate that disappears.

The two choices answer two questions: *where are my units going?* and *will the climate of this species still exist, and where?* Neither says what the species will do: the niche is the climate it lives in today, and the plot cannot tell whether it could adapt to another.

In the [Suitability classes](#/manual/scatterplots.scatterplot.view?at=the-base-layer-in-this-view) view the base layer shows both climates together and this menu is not shown.

## Species layer

The [species layer](ui_layout_scatterplot_species.md) is the surveyed places where the chosen species was found, in blue. It is the species' climatic niche as observed, and it never moves with the period.

[Species envelope](ui_layout_scatterplot_species_envelope.md) draws a smooth line around the densest part of the cloud, the part that holds 95 % of the places. The scattered marks outside it are the species' rarest climates. The envelope is the line against which units are read: inside, at the edge, outside. It is always the envelope of the reference period, also when you look at a future. It stays visible when the cells themselves are hidden, which gives a clear plot: the line, and the units.

## Map selection layer

The [map selection layer](ui_layout_scatterplot_selection.md) is the place or the area you [drew on the map](#/manual/scatterplots.map.draw), in green. It has one setting more than the others: [Cells](ui_layout_scatterplot_selection_cells.md), which decides which places inside your area are read.

- [Surveyed cells](ui_layout_scatterplot_selection_surveyed.md): only the places where forest was surveyed. They are places of the base layer, so the selection always falls inside the grey cloud.
- [Grid cells](ui_layout_scatterplot_selection_grid.md): every cell of the climate grid inside the area, forest or not. Available with the two 1 km sources.

[Surveyed cells and grid data](#/manual/scatterplots.concepts.surveyed-cells-and-grid-data) explains what each answer is worth. A note under the plot tells you when grid cells fall outside the plot's limits, which are fixed by the surveyed cells, or when the area holds more grid cells than can be read at once.

Like the units, this layer moves with the climate: in a future period the cells are drawn at their future climate. A single point is one mark and cannot be drawn as hexagons. The layer stays while you change species, so one area can be read against several species in turn.

## Units layer

The [units layer](ui_layout_scatterplot_units.md) is the conservation units of your search or of your selection, each at the climate of its reference point. It has an opacity and two switches.

**[Shift arrows](ui_layout_scatterplot_layer_arrows.md)** act in a future period, on the units and on the map selection.

- Each unit gets an arrow from its present climate to its climate in the chosen period. The unit is drawn at the head of the arrow, in a second colour that marks it as *future*. When many units are shown the arrows are drawn fainter, so that they do not bury the plot; the arrows of your selected units and of the chosen unit are always plain. To follow a few units, select them and show *Only selected*.
- For the map selection, up to 40 cells get an arrow each. Beyond that the cells are gathered by where they start on the plot and each group gets one arrow, its mean shift; zoom in and the groups separate. A thick arrow gives the mean shift of the whole area.

The arrows are the heart of the future reading: their direction says how the climate changes (to the right, warmer; downwards, drier, on the first pair of axes), their length how much, and their heads where each unit ends up relative to the envelope.

**[Lines](ui_layout_scatterplot_units_lines.md)** concern the flagged units: a thin line from the unit to the mean climate of its area. [Flag reference point](#/manual/scatterplots.common.flag-reference-point) explains them.

## Shared settings

[Hexagon radius](ui_layout_scatterplot_layer_radius.md) sets the size of the hexagons for every layer drawn as hexagon density, from 2 to 10 pixels. Small hexagons keep detail; large ones give a calmer picture and suit a small plot or a figure for print.

All settings of this section, and the order, are remembered in your browser; [Reset all](#/manual/scatterplots.common.page?at=reset-all) returns them to their defaults.
