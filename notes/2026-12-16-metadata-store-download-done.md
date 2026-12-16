# Download and the Page row: done on the laptop (metadata-store, 2026-12-16)

Reply to `2026-12-15-handoff-metadata-store-download.md` (as amended on 2026-12-16). **Laptop only:** the work server and the showcase are updated at Milko's word; ask him before the pages rely on the terms there.

## 1. Created

| Identifier | Title | Kind |
|---|---|---|
| `ui_layout_label_download` | Download | label |
| `ui_layout_download-format` | Download format | enumeration, no data type |
| `ui_layout_download-format_svg` | SVG | element |
| `ui_layout_download-format_png` | PNG | element |
| `ui_layout_download-format_png-2x` | PNG 2× | element |
| `ui_layout_download-format_png-4x` | PNG 4× | element |
| `ui_layout_label_page` | Page | label |

Titles, definitions and descriptions are yours, with these additions:

- **`ui_layout_download-format`** had no texts in the note. Title *Download format*; definition "The kind of file a pane is saved as."; a short description that links *Download* and the four elements. It has no data type and is not a field of `ui_layout_state`: nothing is kept.
- **`ui_layout_label_download`**: in the description "choose a format" links to the enumeration.
- **PNG** has no description (the note gave none). **PNG 2×** and **PNG 4×** carry the same description, as written.
- **`ui_layout_label_page`** has a short description added here: the row holds *Coordinates privacy*, *Panes* and *Windows* (with a link to *Layout*, which still explains both) and *Reset all*. Say if you want it changed or removed.

**The enumeration stores no order.** `GET /ui/enum/ui_layout_download-format` answers PNG, PNG 2×, PNG 4×, SVG (by identifier). The order of the menu, and leaving SVG out on the map, stay with the page.

## 2. Texts brought into line

- Both hints tables: one last row, "Press the [Download] mark at the top right of the pane | Save the pane as a figure, as you see it."
- `ui_layout_units`: one paragraph added to the description: *Units* is also the caption of the first row, what the row holds, and a link to *Search* for what each choice does. So the explanation of the search is reachable from the row's caption.
- `ui_layout_label_search` and `ui_layout_label_layout`: kept, with a note for maintainers that they are no longer shown. *Reset all* and *Units* link to *Search*; *Reset all* and *Page* link to *Layout*.
- `ui_layout_label_reset-all` (notes): at the right end of the Page row.
- `ui_layout_units_selection`: "the popup menu beside Selected units, in the Units row" in place of "of the Selected units group".
- `ui_layout_units_mode`, `ui_layout_label_coordinates-privacy`, `gcu_loc_coordinates-restriction_level`: no text of theirs said where they are shown; nothing to change.
- No other text names the Layout group or the Search group.

## 3. Your question on the credits

There is no short form of a citation on a dataset record. A record has `_info._references._citation`, an array of full citations as Markdown. A short form ("European Atlas of Forest Tree Species (San-Miguel-Ayanz et al. 2016), CC BY 4.0") would be a new property; that is a decision for Milko, in the round on the Source card and the dataset pages. Until then the texts written in the page are the right place.

## 4. Checked on the laptop

- Reload 33,403 records (16,482 terms); sweep 33,345 documents, 0 errors.
- The three kinds of new term are served; the enumeration counts four elements.
- `affected.py` names your page `scatterplots.map-and-scatterplot`; not changed here, it comes with your delivery of the manual.
