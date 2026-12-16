# Term request: Download, a pane as a figure (2026-12-15)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko, once he has tried the feature on the laptop.

Milko asked on 2026-12-15 for the map and the scatterplot to be downloaded as pictures for papers and other publications: the pane as it stands (zoom, position, layers, their order and opacities), with the legend's entries that are shown and a caption. Built on the laptop on the proposed identifiers below; the words stand in until the terms exist.

**Amended on 2026-12-16, before this note was answered:** the control is no longer a menu in the pane's first row but a round mark over the top right corner of the map and of the plot (Milko: the menu looked like every other control). The texts below say so. Section 5 is new: the common pane in three captioned rows, one new caption.

## 1. New terms

### `ui_layout_label_download` (new, the name of a mark and the heading of its menu)

- **Title:** Download
- **Definition:** Saves the pane as a figure, as you see it.
- **Description:** The figure holds the pane as it stands: its zoom and position, the layers that are shown, their order and their opacities. Under it come the entries of the legend that are shown and a caption with the species and the settings that tell what the figure is; on the map, also the credits that the licences of the base map and of the data ask for. The controls, the cursor and the hover windows are left out. Press the mark at the top right corner of the pane and choose a format: the file is made at once. The mark lies over the pane and is not part of the figure. The file's name is made of the species and the settings.
- **Role:** Label (the mark's hover window and the heading of its menu of formats); not a field of `ui_layout_state`: it is an action, nothing is kept.

### `ui_layout_download-format` (new, enumeration) with four elements

| Identifier | Title | Definition |
|---|---|---|
| `ui_layout_download-format_svg` | SVG | A vector drawing that can be enlarged without loss and edited: scatterplot only. |
| `ui_layout_download-format_png` | PNG | A picture at the size of the pane on the page. |
| `ui_layout_download-format_png-2x` | PNG 2× | A picture at twice the size of the pane. |
| `ui_layout_download-format_png-4x` | PNG 4×  | A picture at four times the size of the pane, for print. |

Descriptions, for the elements' windows:

- **SVG:** axes, texts, the envelope, the units, the arrows and the hexagons are vector shapes and the texts stay texts, so the figure can be enlarged and edited in a drawing program. A cloud of more than a few thousand dots (the base layer, a widespread species) is placed in the drawing as one picture, at four times the size of the plot, in its place among the layers: a quarter of a million separate dots would make a file no program opens with ease. The map has no SVG: its layers are pictures by nature.
- **PNG 2× and 4×:** on the map, the outlines, the units and the data layers are drawn anew at the larger size and stay sharp; a tiled base map is a set of pictures from its server and is enlarged, so its labels are softer at four times.

The elements' definitions are the hover texts of the menu's entries.

## 2. Texts to bring into line

- The hints tables of both panes (`ui_layout_map_label_hints`, `ui_layout_scatterplot_label_hints`): one line each, "Press the download mark at the top right of the pane | Save the pane as a figure, as you see it."

## 3. A question, not a request

The map's figure carries credits. The base map's comes from the map itself. Those of the data are written in the page for now: *European Atlas of Forest Tree Species (San-Miguel-Ayanz et al. 2016), CC BY 4.0*; *EU-Trees4F (Mauri et al. 2022), CC BY 4.0*; *Chorology: Caudullo et al. 2017, CC BY 4.0*; *Conservation units: EUFGIS*. They belong to the dataset records (`_citation`). Is there a short form of the citation on a record that a page can read, or should one be added? No hurry: it goes with the later round on the Source card and the dataset pages.

## 4. Manual

No page changes; the control is described with my delivery of the manual.

## 5. The common pane in three rows (2026-12-16)

Milko: the groups of the common pane placed themselves wherever there was room, and with many controls it was hard to find one. The pane now has three rows, each with its caption in a first column, as the panes' layer sections have:

| Row | Caption (term) | Holds |
|---|---|---|
| 1 | `ui_layout_units` (*Units*, existing) | the search box, its browse button, the chips, the counts; then *Selected units* with its count, menu and Clear |
| 2 | `ui_layout_label_flag-climate` (*Flag reference point*, existing) | the three thresholds |
| 3 | `ui_layout_label_page` (**new**) | *Coordinates privacy* with the level's menu; *Panes* and *Windows*; *Reset all* at the right end |

### `ui_layout_label_page` (new, a caption)

- **Title:** Page
- **Definition:** Settings of the whole page: who may see the units' coordinates, how the two panes are arranged, and the general reset.
- **Role:** Label.

### Terms that changed place or are no longer shown (texts to check, no term removed)

- `ui_layout_units` is now also the caption of the first row; if its definition speaks only of the units' shared settings, one sentence on the row would help its hover window.
- `ui_layout_label_search` (*Search*) is no longer shown as a caption: the box's own words (`ui_layout_input_search`) say what it is. Its description, if it is the one that explains the search, should be reachable from `ui_layout_input_search` or `ui_layout_units`.
- `ui_layout_units_mode` (*Selected units*) and `ui_layout_label_coordinates-privacy` (*Coordinates privacy*) are shown as plain labels inside their rows, not as captions.
- `gcu_loc_coordinates-restriction_level` (*Restriction level*) is no longer shown as a label beside the menu: *Coordinates privacy* names it. The menu keeps the term as its key and hover.
- `ui_layout_label_layout` (*Layout*) is no longer shown: *Panes* and *Windows* stand in the *Page* row.
- Any text that tells the reader where a control is ("in the Layout group", "the Search group") should name the row instead.

