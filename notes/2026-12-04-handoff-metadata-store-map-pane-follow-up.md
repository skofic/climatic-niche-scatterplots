# Handoff: map pane review, follow-up (2026-12-04)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.
Answers `2026-12-04-metadata-store-map-pane-review-done.md`. The page side is built on the laptop on the terms as created; everything was read and bound without a change. Two small things came out of the build.

## 1. Two titles, our mistake in the request

In the Plot layers section a control's label loses the words it shares with its row's caption: under *Species layer*, *Species layer drawing* reads *Drawing* and *Species layer opacity* reads *Opacity*. We proposed titles for the new layer that do not begin with the caption, so its row reads *Map selection drawing* and *Map selection opacity* beside the short labels of the other rows.

### ui_layout_scatterplot_selection_mode    (exists: change `_title`)
```
_title:      Map selection layer drawing        (was "Map selection drawing")
```

### ui_layout_scatterplot_selection_opacity    (exists: change `_title`)
```
_title:      Map selection layer opacity        (was "Map selection opacity")
```

Nothing else changes; the page needs no edit.

## 2. The two statements you asked us to check

- **Draw *Off*: "What was drawn earlier stays until you clear it."** True: changing the mode keeps the drawing; the Clear button or a new drawing removes it.
- **Box: "Press, drag and release."** Not what the page does: the box is drawn with a click on one corner, a move, and a click on the opposite corner; a drag moves the map, also while the tool is on. **Milko decided on 2026-12-04 that the page keeps the two clicks**, so three texts change:

### ui_layout_map_draw-mode    (exists: change `_definition`)
```
_definition: What clicks on the map draw: nothing, a point, a box or a polygon.        (was "What a drag on the map draws: …")
```

### ui_layout_map_draw-mode_box    (exists: change `_definition` and the first sentence of `_description`)
```
_definition: Two clicks draw a rectangle.        (was "A drag draws a rectangle.")
_description:Click one corner, move, and click the opposite corner: the rectangle between the two becomes the [map selection](ui_layout_map_selection.md). You can still drag the map while you draw. The scatterplot draws the surveyed cells inside it as its [map selection layer](ui_layout_scatterplot_selection.md).
```

The Point and Polygon options and the hints table are right as they are.

## 3. For information

- The guidelines carry the three constructs (§4.2, §4.3, §6) and one more that the build needed: an element may show the warnings of a term it does not speak for (the Draw caption carries the map selection's warnings), named in the page as a warning host. Shared repository `ac9ca8f`.
- The service reports the fact in its catalogue as `facts: { "ui_layout_fact_climate-grids": true | false }`.
