---
title: The legends
definition: The entries of the map's legend row, which explain the layers and switch them on and off.
---

# The legends

<!-- picture: the map's legend row with presence and units on, suitability off (dimmed), EU-Trees4F greyed for a species that lacks it -->

After the round marks, the legend row names what the map can draw, each entry with the colour or the symbol the layer uses.

## A legend is a switch

Click an entry and its layer is drawn; click again and it is hidden. An entry whose layer is off is dimmed. You seldom need to open the layer settings just to show or hide a layer.

Two things can make an entry different:

- **Greyed entries.** Not every species has every layer. The Atlas mapped some species and EU-Trees4F modelled 67; a layer that does not exist for the chosen species is greyed and cannot be switched on. The information mark lists the [layers available](ui_layout_map_label_available-layers.md) for the species.
- **Entries that only explain.** *Flagged reference point* is not a layer: it tells you what the dashed dark red symbol means. Clicking it does nothing; the flags are governed by the [thresholds](#/manual/scatterplots.common.flag-reference-point) in the common pane.

Rest the pointer on an entry to read about its layer.

## What each layer means

### Presence

[Atlas presence](ui_layout_map_layer_rpp.md) is the *relative probability of presence* published by the European Atlas of Forest Tree Species: for each square kilometre, how likely the species is to be found there, estimated from the forest inventory plots around it. It says where the species **is**. Use it as the picture of today's distribution, and to see whether a unit lies in the core of the species' range or where the species is rare.

### Suitability

[Atlas suitability](ui_layout_map_layer_mhs.md) is the *maximum habitat suitability*, also from the Atlas: how well the environment of each square kilometre suits the species, whether or not the species grows there. It says where the species **could** be. Compared with presence it shows the places that suit the species but where it is absent or scarce.

Both Atlas layers are modelled surfaces at 1 km, not observations joined by hand.

### EU-Trees4F current and future

[EU-Trees4F current](ui_layout_map_layer_t4-current.md) shows where an ensemble of models places the species today, as suitable or not suitable for cells of about 10 km, within its native range. [EU-Trees4F future](ui_layout_map_layer_t4-future.md) shows where the same models find a suitable climate in a future period, under a scenario you choose in [Map layers](#/manual/scatterplots.map.layers?at=eu-trees4f). Draw the two together to see where the species keeps its ground, where it loses it and where new ground opens.

### Chorology

[Chorology](ui_layout_map_layer_chorology.md) is the outline of the species' native range, as botanists have drawn it from the literature and from herbaria. It is independent of the models, so it is a useful check on them: a unit well outside the outline conserves the species outside its natural range.

### Units

[Units](ui_layout_map_layer_units.md) are the conservation units that the common pane shows: all the units of your search, or your selection. Each is an orange mark at the unit's place. When you choose a unit, the map moves to it and draws the outline of its area, where the area may be shown. A flagged unit is dark red and dashed; your selected units carry a black ring and the chosen unit a coloured one. Units with restricted coordinates are not drawn on the map unless you are authorised to see them.

### Project region

[Project region](ui_layout_map_layer_region.md) is the dashed grey line around the area for which the application has climate data. A point placed outside it reads nothing.

```view panes Open the beech in France with presence and chorology
{ "species": "Fagus sylvatica", "gcu_id_country": "ISO_3166_1_FRA", "ui_layout_map_layer_rpp": true, "ui_layout_map_layer_chorology": true }
```
