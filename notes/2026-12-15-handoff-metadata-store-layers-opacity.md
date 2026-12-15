# Term request: the map's layers faded together (2026-12-15)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko, together with `2026-12-15-handoff-metadata-store-region-back-in-outlines.md`.

Milko decided on 2026-12-15: with many layers the map is in effect two things, the base map and what covers it, and the reader needs to let the base map show through gradually. One slider, beside the base map's selector in the map's first row, fades every layer above the base map by the same factor. Built on the laptop on the proposed identifier, tried and accepted by Milko.

## 1. New term

### `ui_layout_map_layers-opacity` (new)

- **Title:** Layers opacity
- **Definition:** Fades all the layers above the base map together, to let the base map show through.
- **Description:** The slider acts on every layer drawn over the base map at once: the Atlas and EU-Trees4F layers, the chorology, the project region and the units, with the outline of the chosen unit. Each layer keeps its own opacity setting and all are faded by the same factor, so the proportions among them hold; with the slider back at full the map is exactly as you set it. Your own drawing is not faded. The entries of the legend dim with the layers. To see the base map alone in one click, use [Hide layers](ui_layout_map_layers-hidden.md). The slider is not remembered: the map reopens with its layers at full.
- **Data:** an integer from 0 to 100, a percentage, as the layers' own opacities are declared.
- **Default**, as a constant of `ui_layout_state`: 100.
- **Role:** Control; a field of `ui_layout_state` (a view of the manual may set it), modelled on `ui_layout_map_layers-hidden`.

## 2. Texts to bring into line

- `ui_layout_map_layers-hidden` (Hide layers): one sentence pointing to the gradual way, with a link to the new term.
- `ui_layout_map_layer_base` (Base map): one sentence that the slider beside the selector lets the base map show through the layers.
- `ui_layout_label_reset-all`, the list *What is not remembered*: the layers' common opacity joins Hide layers.
- The map's hints table (`ui_layout_map_label_hints`): one line, "Move the Layers opacity slider | Fade all the layers together to see the base map."
- The opacity sliders of the single layers: nothing to change, they stay true.

## 3. Manual

No page changes; the map's controls are described with my delivery of the manual.
