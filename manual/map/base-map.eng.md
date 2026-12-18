---
title: Base map
definition: The background of the map: the choices, when to use each, and the slider that lets it show through the layers.
---

# Base map

<!-- picture: the same view of the French Alps on four base maps (boundaries, hillshade, OpenStreetMap grey, OpenTopoMap), units on -->

The [base map](ui_layout_map_layer_base.md) is the background under all the layers. It tells you where you are; the layers tell you about the species. The best background is the one that helps the question you are asking without competing with the layers, so the choice changes as you work.

## The choices

| Base map | What it shows | When to use it |
|---|---|---|
| [None](ui_layout_map_layer_base_none.md) | Nothing. | To read the colours of the layers with nothing behind them, or for a clean figure. |
| [Country boundaries](ui_layout_map_layer_base_boundary.md) | The outlines of the countries only. | When several layers are on and would cover a detailed map anyway: the countries stay recognisable and the layers keep their colours. |
| [Hillshade](ui_layout_map_layer_base_hillshade.md) | The relief alone, as light and shade: no names, no roads, no coast line. | When mountains and valleys are what matters. Climate changes fastest where the relief is strongest, and this is where reference points go wrong. |
| [OpenStreetMap, grey](ui_layout_map_layer_base_gray.md) | Places, roads, borders and a hint of the land, without colour. | The usual choice, and the one the map opens with: enough to find your way, and nothing that could be mistaken for a layer. |
| [OpenStreetMap, colour](ui_layout_map_layer_base_osm.md) | The same map in colour: towns, woods, water. | To find a place. Its greens and blues can be confused with those of the layers, so go back to grey to read them. |
| [OpenTopoMap](ui_layout_map_layer_base_topo.md) | A topographic map with contour lines and shaded relief. | For the most detail: to read the elevation of a unit, of its reference point and of the land around them. |

The country boundaries are drawn by the application from public Natural Earth data. The other base maps are fetched from public map services as you move, so they need a connection and may take a moment to appear; their authors are credited at the bottom right of the map.

## Layers opacity

Beside the menu, the [Layers opacity](ui_layout_map_layers-opacity.md) slider fades every layer above the base map at once: the Atlas and EU-Trees4F layers, the chorology, the project region and the units. Each layer keeps the opacity you gave it, and all are faded by the same share, so their balance holds. Move the slider back to full and the map is exactly as you set it.

It does gradually what [Hide layers](#/manual/scatterplots.map.marks?at=hide-layers) does in one click: use the mark to glance at the base map, and the slider to read the base map and the layers together, for instance a presence layer over the relief. Your own drawing is not faded. The slider is not remembered: the map reopens with its layers at full.
