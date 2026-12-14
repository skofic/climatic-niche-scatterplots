# Term request: the order of the map's layers (2026-12-14)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko.

After the scatterplot's layers, Milko decided the same day that the reader can change the order of the map's layers too. The map has seven layers in four groups, so the design has two movements. In Map layers a group's row is moved up and down by its caption (or the caption's two arrows), as on the scatterplot; inside a row, a layer's block (check box, name, slider and, for the Future layer, its selectors) is moved left and right by its name. A layer stays in its group. One rule reads both: the first is at the back, so the top row is drawn under the rows below it and the leftmost block under the ones to its right. The legend follows. Built on the laptop on a proposed identifier.

## 1. New term

### `ui_layout_map_layer_order` (new)

- **Title:** Layer order
- **Definition:** The order in which the layers of the map are drawn, from back to front.
- **Description:** The map draws its layers one over the other, above the base map. In **Map layers** the first is at the back: the top row is drawn under the rows below it and, inside a row, the leftmost layer under the ones to its right; the entries of the legend are in the same order. To move a row, drag its caption up or down, or use the two arrows that appear beside the caption. To move a layer inside its row, drag its name left or right. A layer stays in its row. The base map is always at the bottom; your drawing and the mark of the chosen unit are always on top. The order is remembered in this browser; [Reset all](ui_layout_label_reset-all.md) returns it to its default.
- **Data:** an array of exactly seven elements, each one of `ui_layout_map_layer_rpp`, `ui_layout_map_layer_mhs`, `ui_layout_map_layer_t4-current`, `ui_layout_map_layer_t4-future`, `ui_layout_map_layer_region`, `ui_layout_map_layer_chorology`, `ui_layout_map_layer_units`, modelled on `ui_layout_scatterplot_layer_order`.
- **Default**, as a constant of `ui_layout_state`: rpp, mhs, t4-current, t4-future, region, chorology, units. This is the order the map draws today.
- **Role:** Control; a field of `ui_layout_state`, so that a view of the manual can set it.

Two things the type cannot check and the page does: a layer written twice, and the layers of a group not being together (Presence and Suitability; Current and Future; Chorology and Units; the Project region alone). The page ignores such a list and uses the default; please say so in the term's note, as for the scatterplot's order.

## 2. The project region has a row of its own

Milko: the project region stands by itself; Chorology and Units form one group. In Map layers there are now four rows: Atlas, EU-Trees4F, Project region, Outlines and units. The new row's caption reads `ui_layout_map_label_region` (*Project region*), the term the legend already uses, and its check box keeps `ui_layout_map_layer_region`. No new term is needed. If `ui_layout_map_label_overlays` or `ui_layout_map_layer_region` say that the region sits with the outlines and units, that sentence should go.

## 3. Texts to bring into line

- `ui_layout_map_layer` (Map layers): the rows are in drawing order, the first at the back; a row is moved by its caption or its arrows, a layer inside its row by its name; link to the order.
- The map's hints table (`ui_layout_map_label_hints`): two lines, "Drag a row's caption in Map layers | Change the order the groups of layers are drawn in." and "Drag a layer's name in Map layers | Change its order inside its row."
- `ui_layout_label_reset-all`: the list of what is remembered already says "layers and the order they are drawn in" for the scatterplot; it now holds for the map as well.
- Any layer term that states its place as fixed ("above", "under", "the top layer"): "by default", as you did for the scatterplot's four.

## 4. Manual

`scatterplots.map-and-scatterplot` is the only page; a sentence on the order comes with my delivery of the manual.
