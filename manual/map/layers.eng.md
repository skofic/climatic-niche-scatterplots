---
title: Map layers
definition: The settings of the map's layers: which are drawn, how opaque each is, in what order, and which future the EU-Trees4F layer shows.
---

# Map layers

![Map layers: the rows Atlas, EU-Trees4F, and Outlines and units.](images/layers-panel.png)

The ⚙ mark of the legend row opens [Map layers](ui_layout_map_layer.md): three rows of settings between the Base map row and the map. The legends switch layers on and off; here you decide how they are drawn.

Each row is a family of layers. Each layer in a row has a check box, which does what its legend does, and a slider for its opacity.

| Row | Layers | What they are |
|---|---|---|
| [Atlas](ui_layout_map_label_atlas.md) | Presence, Suitability | Where the species is and where it could be, at 1 km. |
| [EU-Trees4F](ui_layout_map_label_eu-trees4f.md) | Current, Future | Modelled climatic suitability today and in a future of your choice, at about 10 km. |
| [Outlines and units](ui_layout_map_label_overlays.md) | Project region, Chorology, Units | Lines and points drawn over the coloured layers. |

## The order of the layers

Layers are drawn one over the other, and what is on top hides what is beneath. [The order](ui_layout_map_layer_order.md) is yours to change:

- drag a row by its caption, up or down, or use the two small arrows beside the caption;
- drag a layer by its name, left or right, inside its row.

One rule reads both: **the first is at the back.** The top row is drawn under the rows below it, and in a row the leftmost layer is under the ones to its right. A layer stays in its row. The legends follow the same order. The base map is always at the bottom, and your drawing and the ring of the chosen unit are always on top.

## Atlas

[Presence](ui_layout_map_layer_rpp.md) and [suitability](ui_layout_map_layer_mhs.md) cover much of the same ground, so with both on, the order matters as much as the opacity.

- **Suitability over presence** (the order the map opens with): you read where the species could grow, and presence shows through mainly where suitability is weak.
- **Presence over suitability**: you read where the species is, with suitability visible around it as the ground it does not occupy.

![The same view twice: suitability drawn over presence, then presence over suitability.](images/layers-order.webp)

Lower the opacity of the layer on top to read the two together. The same reasoning holds for the two layers of the next row.

## EU-Trees4F

EU-Trees4F modelled where the climate suits each of 67 tree species, with several distribution models taken together, on cells of about 10 km. Its maps say *suitable* or *not suitable*.

- [Current](ui_layout_map_layer_t4-current.md): the present, centred on 2005, within the species' native range.
- [Future](ui_layout_map_layer_t4-future.md): a future that three menus beside it define. They are available while the layer is on.

| Menu | Choices | What it means |
|---|---|---|
| [Scenario](ui_layout_map_layer_t4-future_scenario.md) | [RCP 4.5](env_climate_scenario_rcp45.md), [RCP 8.5](env_climate_scenario_rcp85.md) | How much greenhouse gas the world emits: an intermediate pathway, or the highest. |
| [Period](ui_layout_map_layer_t4-future_period.md) | 1991–2020, 2021–2050, 2051–2080 | The thirty years of climate behind the map; the maps are centred on 2035, 2065 and 2095. |
| [Variant](ui_layout_scatterplot_view_classes_variant.md) | [Potential (climate only)](ui_layout_scatterplot_view_classes_variant_potential.md), [With natural dispersal (MigClim)](ui_layout_scatterplot_view_classes_variant_dispersal.md) | *Potential (climate only)*: everywhere the climate would suit the species, whether or not it can get there. *With natural dispersal (MigClim)*: the part of that area the species can reach by its own seed in the time available. |

Each future map is the mean of eleven regional climate projections. Read the two variants together: the potential map is where the species could live, and is the one to consult when planning seed transfer or new units; the dispersal map is where it is likely to be without help. The difference between them is the ground that only planting can fill.

With *Current* and *Future* both on, you see what the models expect to change: ground that stays suitable, ground that is lost, ground that opens. The scatterplot shows the same comparison in climate space, in its [suitability classes](#/manual/scatterplots.scatterplot.view) view.

These layers exist only for the species EU-Trees4F modelled, and they are models: a statement about climate, not a forecast of where trees will stand.

## Outlines and units

- [Project region](ui_layout_map_layer_region.md): the limit of the data. Outside this line no climate source has values, so a point placed there reads nothing. It has no opacity: a limit is drawn fully or not at all.
- [Chorology](ui_layout_map_layer_chorology.md): the outline of the species' native range.
- [Units](ui_layout_map_layer_units.md): the conservation units. The check box hides or shows whatever units the common pane is showing, that is all the units of your search or your [selection](#/manual/scatterplots.common.selected-units), according to its menu. It does not change which units those are.

All settings of this section, and the order, are remembered in your browser; [Reset all](#/manual/scatterplots.common.page?at=reset-all) returns them to their defaults.
