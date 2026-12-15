# Texts to change: the project region is back in Outlines and units (2026-12-15)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko. Amends §2 of `2026-12-14-handoff-metadata-store-map-layer-order.md` and of your reply.

Milko changed his mind on 2026-12-15: the project region does not have a row of its own. Map layers has three rows again, Atlas, EU-Trees4F, Outlines and units, and the last holds three layers, Project region, Chorology and Units, each moved left and right inside the row by its name. Built on the laptop.

## 1. Nothing changes in the order term

`ui_layout_map_layer_order` and its default (rpp, mhs, t4-current, t4-future, region, chorology, units) stay as they are: the region is the first of its row, so it is still drawn under the chorology and the units by default. Only the rule the page applies changes: the layers that must stay together are now Presence and Suitability; Current and Future; Project region, Chorology and Units. Please correct the term's note where it lists the rows ("the Project region alone").

## 2. Texts to bring back

- `ui_layout_map_label_overlays` (Outlines and units): the definition and description name the project region again, as one of the three layers of the row; its note says third row, not fourth. The sentence "By default both are drawn over the Atlas and EU-Trees4F layers and the project region" becomes a sentence about the three.
- `ui_layout_map_layer_region`: its note no longer says the check box is in a row of its own.
- `ui_layout_map_label_region`: its note no longer says it is a row's caption; it is the legend's entry only, as before.
- `ui_layout_map_layer` (Map layers): three rows; the project region is no longer "its own item between EU-Trees4F and the outlines and units".
- `ui_layout_map_layer_order`: the description needs no change if it only says that a layer stays in its row.

## 3. Manual

No page changes.
