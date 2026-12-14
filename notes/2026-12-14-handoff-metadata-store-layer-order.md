# Term request: the order of the scatterplot's layers, and shorter captions (2026-12-14)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko.

Milko decided on 2026-12-14 that the reader can change the order in which the scatterplot's four layers are drawn. In Plot layers the caption of a layer's row is a handle: dragged over another row it takes that row's place; two small arrows beside the caption do the same one place at a time, for touch screens and the keyboard. The rows, the legend and the drawing follow one list, from back to front. Built on the laptop on a proposed identifier. The map's layers are not concerned for now.

## 1. New term

### `ui_layout_scatterplot_layer_order` (new)

- **Title:** Layer order
- **Definition:** The order in which the layers of the scatterplot are drawn, from back to front.
- **Description:** The plot draws its four layers one over the other: the first of the list is at the back, the last is on top. The rows of **Plot layers** and the entries of the legend are in the same order. To change it, drag the caption of a layer's row over another row, or use the two arrows that appear beside the caption. A layer moves with everything that belongs to it: the species with its envelope, the units with their flags and lines. The ring of the chosen unit, a point placed on the map and the cursor lines are marks and stay on top whatever the order. In the Classes view the classified cells take the place of the species layer. The order is remembered in this browser; [Reset all](ui_layout_label_reset-all.md) returns it to its default.
- **Data:** an array of exactly four elements, each one of `ui_layout_scatterplot_base`, `ui_layout_scatterplot_species`, `ui_layout_scatterplot_selection`, `ui_layout_scatterplot_units`, no repetition. If the four layers' terms cannot be the members of an enumeration as they are, tell me the identifiers to write and the pages follow.
- **Default**, as a constant of `ui_layout_state`: base, species, selection, units (the order the pages have today).
- **Role:** Control; a field of `ui_layout_state`, so that a view of the manual can set it.

The page ignores a value that is not the four layers and uses the default.

## 2. Captions without the word "layer" (Milko's proposal)

The four rows sit under *Plot layers*, so the word is repeated four times. Proposed titles:

| Term | Title now | Proposed |
|---|---|---|
| `ui_layout_scatterplot_base` | Base layer | Base |
| `ui_layout_scatterplot_species` | Species layer | Species |
| `ui_layout_scatterplot_selection` | Map selection layer | Map selection |
| `ui_layout_scatterplot_units` | Units layer | Units |

One thing to weigh before you change them, which is why this is a proposal: the title is also the head of each term's window and of its page, and the words by which other texts link the term. *Species* and *Units* alone say less there than *Species layer* and *Units layer*, and the legend's entries already carry the titles *Species* and *Units* from other terms. If you see a conflict, say so and the titles stay; the pages follow whichever title the terms carry.

## 3. Texts to bring into line

- `ui_layout_scatterplot_layer` (Plot layers): one sentence that the rows are in drawing order, back to front, and that a row is moved by its caption.
- The scatterplot's hints table (`ui_layout_scatterplot_label_hints`): one line, "Drag a layer's caption in Plot layers: change the order the layers are drawn in".
- `ui_layout_label_reset-all`: the order of the layers joins the list of what is remembered.
- Any text that states the order as fixed (the species as the fixed reference *position* is about time, not drawing order, and stays true).

## 4. Manual

No page of the application's manual is delivered yet, so none changes with this request.
