---
title: The legends
definition: The entries of the scatterplot's legend row, which change with the view and switch the layers on and off.
---

# The legends

![The legend row at a future period: in the Layers view, where each layer states its time, and in the Suitability classes view.](images/legends-future-and-classes.png)

The legend row names what the plot draws, each entry with its colour. Unlike the map's, the scatterplot's legends are not always the same: they follow the [View](#/manual/scatterplots.scatterplot.view).

## In the Layers view

| Entry | What it marks |
|---|---|
| All EU-Forest cells | The base layer: every surveyed place, in grey. |
| Species | The species layer: the places where the species was found, in blue. |
| Map selection | What you drew on the map, in green. Dimmed until you draw something. |
| Units | The conservation units. |
| Flagged reference point | The dashed dark red ring around a unit whose reference point is flagged. |
| Mean climate of the unit | The small open circle at the end of a flagged unit's line. |

**The words in brackets tell you the time.** In a future period the legend adds, after the name of a layer, the climate at which it is drawn: *All EU-Forest cells (present)*, *Species (present)*, *Units (future)*. The species stays *(present)* because the niche does not move; the units become *(future)* and change colour, from orange to magenta. At the reference period everything is present and only the units say so. Glance at these words whenever you return to a plot: they tell you at once what is compared with what.

## In the Suitability classes view

The species entry gives way to three [classes](ui_layout_scatterplot_view_classes_legend.md), which colour the cells by what EU-Trees4F models for them:

- [Stable](ui_layout_scatterplot_view_classes_legend_1.md): suitable now and in the selected period;
- [Decolonised](ui_layout_scatterplot_view_classes_legend_2.md): suitable now, no longer in the selected period;
- [Newly suitable](ui_layout_scatterplot_view_classes_legend_3.md): not suitable now, suitable in the selected period.

A note at the end of the row recalls what the arrows of this view are.

## Legends that are switches

Click the entry of a layer and the layer is hidden; click again and it returns, drawn as before. A hidden layer's entry is dimmed. This is the quick way to take the grey base away to see the units, or the units away to see the niche.

[Mean climate of the unit](ui_layout_scatterplot_label_area-line.md) is a switch too: it hides and shows the lines of the flagged units, leaving their rings. *Flagged reference point* only explains its symbol; the flags follow the [thresholds](#/manual/scatterplots.common.flag-reference-point) of the common pane.
