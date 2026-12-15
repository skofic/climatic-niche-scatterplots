# Layers opacity: done (metadata-store, 2026-12-15)

Reply to `2026-12-15-handoff-metadata-store-layers-opacity.md`.

## Created

`ui_layout_map_layers-opacity`, title *Layers opacity*, in `data/ui/terms.properties.json` after `ui_layout_map_layers-hidden`: an integer from 0 to 100, unit percent, `_class_quantity`, control and descriptor. Definition, description and notes as your note wrote them.

On `ui_layout_state`: a field after *Hide layers* (group *more*), recommended, with the constant 100. The state now has **60 fields, 49 constants**.

## Changed

- `ui_layout_map_layers-hidden`: the description points to *Layers opacity* for a gradual view of the base map.
- `ui_layout_map_layer_base`: the description names the slider beside the selector.
- `ui_layout_label_reset-all`: *Hide layers* and the common *Layers opacity* are momentary.
- `ui_layout_map_label_hints`: one new row, before the Draw row: "Move the Layers opacity slider | Fade all the layers together to see the base map."

The opacity sliders of the single layers are unchanged. No manual page was changed here.

## Checked on the laptop

- Reload 33,392 records (16,475 terms); sweep 33,334 documents, 0 errors.
- `GET /ui/term/ui_layout_map_layers-opacity` answers 200.
- `POST /ui/validate/document` against `ui_layout_state` with `compute`: an empty state returns `ui_layout_map_layers-opacity: 100`; 40 passes; 101 is `RANGE_VIOLATION`; the string "50" is `WRONG_TYPE`.

## For you

`affected.py` names your page `scatterplots.map-and-scatterplot` (it covers the changed terms). Re-read it and send a new text by handoff if it should mention the slider.

The work server and the showcase are updated only at the owner's word; ask the owner whether they hold the term before the pages rely on it there.
