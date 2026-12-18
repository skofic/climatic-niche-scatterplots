---
title: The scatterplot
definition: How to read the climatic niche scatterplot, what its layers are and how its controls are arranged.
---

# The scatterplot

![The scatterplot pane with the European beech in France at the reference period: all surveyed cells in grey, the cells of the species in blue with their envelope, the units in orange.](images/scatterplot.png)

The map shows places by where they are. The scatterplot shows the same places by their **climate**. It is the half of the application that answers: *is this unit in the climate its species lives in, and will it still be?*

## How to read it

The plot has two axes, each a climate indicator: for instance the mean annual temperature across, the annual precipitation vertically. Every place has a value for each, so every place is one mark on the plot, where its two values meet. Places with the same climate fall on the same spot, however far apart they are on the map; the Alps and the Carpathians may overlap, while two sides of one mountain may lie far apart.

A cloud of marks is therefore a **climate**: the range of conditions that a set of places has. The plot draws four such sets, one over the other, and each answers a question.

| Layer | The places | The question it answers |
|---|---|---|
| Base layer, grey | Every place of Europe where forest was surveyed. | What climates do Europe's forests have? |
| Species layer, blue | The surveyed places where the species was found. A line, the envelope, surrounds most of them. | In which of those climates does the species live today? This is its *climatic niche*. |
| Map selection layer, green | The point or the area you drew on the map. | Where is my place in that picture? |
| Units layer, orange | The conservation units of the species. | Are the units in the species' climate: in its middle, at its edge, outside? |

Choose a future period and the last two move: each unit and each place you drew goes to the climate it is projected to have, while the species' niche stays where it is. A unit that leaves the envelope is heading for a climate in which the species does not live today. [The niche stays, the climate moves](#/manual/scatterplots.concepts.niche-and-future-climate) explains this reading and its limits; it is the central idea of the application.

## How the pane is arranged

1. **The legend row**: four [round marks](#/manual/scatterplots.scatterplot.marks), then the [legends](#/manual/scatterplots.scatterplot.legends), which also switch the layers.
2. **[Climate](#/manual/scatterplots.scatterplot.climate)**: the source of the climate values, the scenario and the period.
3. **[Axes](#/manual/scatterplots.scatterplot.axes)**: the two indicators, and the cursor. At the right, **[View](#/manual/scatterplots.scatterplot.view)**: the four layers, or the suitability classes of EU-Trees4F.
4. **[Plot layers](#/manual/scatterplots.scatterplot.layers)**, closed until you open it: how each layer is drawn, and in what order.
5. **The plot**, with the [Download](#/manual/scatterplots.scatterplot.download) mark at its top right corner. Under it, a note appears when something about your map selection needs saying.

## Looking closer

Rest the pointer on a unit and a window lists what is known about it: its number and species, its climate on the two axes, and the facts about its reference point. Click a unit to choose it on both panes; option-click it (Alt on Windows) to add it to your [selected units](#/manual/scatterplots.common.selected-units).

```view panes Open the beech in France
{ "species": "Fagus sylvatica", "gcu_id_country": "ISO_3166_1_FRA", "ui_layout_map_view": { "type": "Polygon", "coordinates": [[[-5.5, 41.0], [10.0, 41.0], [10.0, 51.5], [-5.5, 51.5], [-5.5, 41.0]]] } }
```
