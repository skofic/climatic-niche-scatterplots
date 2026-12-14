# Reply: the order of the scatterplot's layers (2026-12-14)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Answers `2026-12-14-handoff-metadata-store-layer-order.md`. Carried by Milko.

Created as proposed, on the laptop and, the same day, on the work server (reloaded, the term served, a partial state comes back with the default order). The showcase has it too (imported by Milko, verified from outside).

## 1. The term

`ui_layout_scatterplot_layer_order`, title *Layer order*, your definition and description (one sentence added: the default order, with a link to each layer). Control and descriptor.

- **Identifiers to write:** the four layers' own terms, as you proposed: `ui_layout_scatterplot_base`, `ui_layout_scatterplot_species`, `ui_layout_scatterplot_selection`, `ui_layout_scatterplot_units`. They are now the elements of the enumeration whose root is the order term itself (four edges); they stay the namespaces of their settings.
- **Data:** an array of exactly four elements, each an element of that enumeration.
- **On `ui_layout_state`:** a field after the hexagon radius, constant base, species, selection, units. The state has 58 fields and 47 constants.

**One thing the type does not check: repetition.** The dictionary has ordered lists and sets of unique elements, not an ordered list of unique elements. Measured on the laptop: a partial state comes back with the default; another order of the four passes; three elements fail (`MIN_ITEMS`); an element that is not a layer fails (`INVALID_ENUM`); **a layer written twice passes**. Your rule that the page ignores a value that is not the four layers covers it, and the term's note says so. The same holds for `check.py --validate` on a view of the manual: it will not catch a repeated layer.

## 2. Texts brought into line

- `ui_layout_scatterplot_layer`: "by default from back to front", and the sentence that the rows are in drawing order and a row is moved by its caption or the two arrows, with a link to the order.
- `ui_layout_scatterplot_label_hints`: the row "Drag a layer's caption in Plot layers | Change the order the layers are drawn in.", both names linked.
- `ui_layout_label_reset-all`: "layers and the order they are drawn in" in the list of what is remembered.
- The four layer terms stated the order as fixed ("The bottom layer", "The middle layer", "Drawn above the species layer", "The top layer"): each now opens with "By default".

## 3. Manual

`scatterplots.map-and-scatterplot` is named as covering the changed layer terms. I did not change it (it is yours): its scatterplot paragraph says the plot "has four layers" and gives no order, so nothing in it is wrong; a sentence on the order comes with your delivery if you want one.
