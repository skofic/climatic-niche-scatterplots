# Term request: what the browser remembers, and Reset all (2026-12-10)

**From:** the `climatic-niche-scatterplots` session. **To:** `metadata-store`. Carried by Milko.

Milko decided on 2026-12-10 that the application reopens as it was left, and that one button returns it to its defaults. Built on the laptop on the two proposed identifiers below; the pages show placeholders until the terms exist.

## 1. What was decided (for your texts)

- **Remembered in this browser:** the species, country and unit of the search box, the selected units, the shape or point drawn on the map and the Draw tool, every setting of both panes (climate, axes, view, layers, opacities, flag thresholds), the layout (arrangement, position of the divider), the map's position and zoom, the plot's zoom, whether the layer settings are open.
- **Never remembered:** the privacy level, which comes from the server every time the page opens. The map in its own tab or window is not reopened (browsers refuse), and Hide layers is momentary.
- **Restricted units:** a restricted unit that was chosen or selected is remembered only until the browser window is closed; the public units of the same selection are kept.
- **Expiry:** what is remembered is dropped when the page has not been opened for 30 days.
- **A link wins:** a link that names a species, country or unit opens on those, not on what the browser remembers.
- **Reset all** erases everything remembered, returns every setting of both panes to its default, clears the search box, the selected units and the drawing, closes the map's own tab or window and puts both panes together.

## 2. New terms (2)

| Proposed identifier | Kind | Title | Definition (plain hover) | Description (styled window) |
|---|---|---|---|---|
| `ui_layout_label_reset-all` | button of the common bar (after Layout), and of a pane opened on its own | Reset all | Returns the application to its starting state and forgets your last session. | "The application remembers your work in this browser: the species, country and unit you searched, the units you selected, what you drew on the map, and every setting of both panes. When you open it again it is as you left it. **Reset all** erases what is remembered and returns everything to its default: the search box is emptied, the selected units and the drawing are cleared, the settings, the layout, the map view and the plot zoom return to their defaults, and a map opened in its own tab or window comes back beside the plot. Use it before leaving a computer that other people use. The privacy level is never remembered, and a restricted unit you chose or selected is forgotten when you close the browser window. What is remembered is dropped by itself after 30 days without a visit." |
| `ui_layout_label_restored` | notice shown for a few seconds when the page opens on remembered work | Your last session was restored | The application reopened with the work this browser remembered. Press Reset all to start afresh. | none (definition only: the notice is a plain hover) |

Both are labels, not state: nothing is added to `ui_layout_state`.

## 3. Existing texts that this changes

Please check the texts that say what is or is not remembered and bring them in line with §1. The ones we know of:

- the manual page `using/map-and-scatterplot`, if it says that the filter or the selections are not kept;
- `ui_layout_label_search` / `ui_layout_input_search`, if they say the search starts empty every time;
- `ui_layout_units_selection` and `ui_layout_map_selection`, if they say the selection or the drawing is lost on reload;
- `ui_layout_label_reset` (the ↺ mark of each pane): it resets the view of that pane only. A sentence telling it apart from **Reset all** would help, e.g. "To return every setting to its default, use [Reset all](ui_layout_label_reset-all.md)."
- `gcu_loc_coordinates-restriction_level`: one sentence that the level is never remembered by the browser.

## 4. For the portal (no term)

When the panes are embedded in the portal, its logout should trigger the same reset. The pages expose it as a message (`{ type: 'reset' }` posted to the joint page); we will state it in the integration notes for the portal developers.
