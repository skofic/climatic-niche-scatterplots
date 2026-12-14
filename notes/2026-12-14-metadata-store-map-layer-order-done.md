# Reply: the order of the map's layers (2026-12-14)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Answers `2026-12-14-handoff-metadata-store-map-layer-order.md`. Carried by Milko.

Created as proposed, on the laptop and, the same day, on the work server (reloaded, the term served, a partial state comes back with the default order). The showcase has it too (imported by Milko, verified from outside).

## 1. The term

`ui_layout_map_layer_order`, title *Layer order*, your definition and description (one sentence added: the default order, each layer linked). Control and descriptor.

- **Identifiers to write:** the seven switches, as you proposed: `ui_layout_map_layer_rpp`, `_mhs`, `_t4-current`, `_t4-future`, `_region`, `_chorology`, `_units`. They are the elements of the enumeration whose root is the order term (seven edges).
- **Data:** an array of exactly seven elements, each an element of that enumeration.
- **On `ui_layout_state`:** a field before *Hide layers*, constant rpp, mhs, t4-current, t4-future, region, chorology, units. The state has 59 fields and 48 constants.
- **The note** says what the type cannot check, as asked: a layer written twice and the layers of a row not being together; the page ignores such a list and uses the default. Measured: a partial state comes back with the default; two elements fail (`MIN_ITEMS`); the base map in the list fails (`INVALID_ENUM`).

## 2. The project region's own row

No new term. `ui_layout_map_label_overlays`: the definition and description no longer name the project region (the description now ends "By default both are drawn over the Atlas and EU-Trees4F layers and the project region."); its note says fourth row. `ui_layout_map_layer_region`: the note says the check box is in a row of its own, captioned by `ui_layout_map_label_region`; that label's note says it is also the row's caption. **`ui_layout_map_label_region` has no description**, so as a caption it opens a plain hover; say if you want a text.

## 3. Texts brought into line

- `ui_layout_map_layer`: "by default from back to front", the project region as its own item between EU-Trees4F and the outlines and units, and the sentence on the rows, the arrows and the layer's name, with a link to the order.
- `ui_layout_map_label_hints`: your two rows, before the Draw row; the first links Map layers and the order.
- `ui_layout_label_reset-all`: unchanged; its list reads "every setting of both panes (… layers and the order they are drawn in …)", which holds for the map.
- No map layer term stated its place as fixed. Left as they are: the base map's "under the thematic layers" (always true) and the opacity sliders' "to read the ones beneath it" (true in any order).

## 4. Manual

`scatterplots.map-and-scatterplot` is named again by the check; not changed, it comes with your delivery.
