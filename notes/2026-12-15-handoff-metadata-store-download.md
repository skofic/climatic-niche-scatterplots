# Term request: Download, a pane as a figure (2026-12-15)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko, once he has tried the feature on the laptop.

Milko asked on 2026-12-15 for the map and the scatterplot to be downloaded as pictures for papers and other publications: the pane as it stands (zoom, position, layers, their order and opacities), with the legend's entries that are shown and a caption. Built on the laptop on the proposed identifiers below; the words stand in until the terms exist.

## 1. New terms

### `ui_layout_label_download` (new, a caption with a menu)

- **Title:** Download
- **Definition:** Saves the pane as a figure, as you see it.
- **Description:** The figure holds the pane as it stands: its zoom and position, the layers that are shown, their order and their opacities. Under it come the entries of the legend that are shown and a caption with the species and the settings that tell what the figure is; on the map, also the credits that the licences of the base map and of the data ask for. The controls, the cursor and the hover windows are left out. Choose a format in the menu: the file is made at once and the menu returns to its rest. The file's name is made of the species and the settings.
- **Role:** Label (the caption of the control); not a field of `ui_layout_state`: it is an action, nothing is kept.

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

The menu's rest entry is the dash the other menus use; no term.

## 2. Texts to bring into line

- The hints tables of both panes (`ui_layout_map_label_hints`, `ui_layout_scatterplot_label_hints`): one line each, "Choose a format in Download | Save the pane as a figure, as you see it."

## 3. A question, not a request

The map's figure carries credits. The base map's comes from the map itself. Those of the data are written in the page for now: *European Atlas of Forest Tree Species (San-Miguel-Ayanz et al. 2016), CC BY 4.0*; *EU-Trees4F (Mauri et al. 2022), CC BY 4.0*; *Chorology: Caudullo et al. 2017, CC BY 4.0*; *Conservation units: EUFGIS*. They belong to the dataset records (`_citation`). Is there a short form of the citation on a record that a page can read, or should one be added? No hurry: it goes with the later round on the Source card and the dataset pages.

## 4. Manual

No page changes; the control is described with my delivery of the manual.
