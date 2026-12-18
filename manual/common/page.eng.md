---
title: Page
definition: The settings of the whole page: coordinates privacy, how the two panes are arranged, and the general reset.
---

# Page

![The two arrangements of the page: the panes side by side, and stacked.](images/page-side-and-stacked.webp)

The third row of the common pane, [Page](ui_layout_label_page.md), holds what concerns the page as a whole and neither pane in particular.

## Coordinates privacy

Some conservation units do not disclose where they are: the unit may lie on private land, or host rare and delicate trees. [Coordinates privacy](ui_layout_label_coordinates-privacy.md) shows the [level](gcu_loc_coordinates-restriction_level.md) at which you see such units. The level is not a preference: it follows from who you are, and on a public installation it is shown as a fixed value, *Public*, at which restricted units appear in neither pane. [Units with restricted coordinates](#/manual/scatterplots.concepts.restricted-units) explains the levels and what each lets you see.

## Panes

[Panes](ui_layout_mode.md) arranges the map and the scatterplot inside the page.

| Choice | Arrangement | When to use it |
|---|---|---|
| [Adaptive](ui_layout_mode_auto.md) | The page decides from the size and shape of the window. | The usual choice. |
| [Side by side](ui_layout_mode_side.md) | The map at the left, the scatterplot at the right. | A wide screen, when you compare the two constantly. |
| [Stacked](ui_layout_mode_stack.md) | One above the other, each as wide as the window. | A narrow or tall window, or when you want a wide map. |

Drag the divider between the panes to give one more room than the other.

## Windows

Both panes are rich enough to deserve a screen of their own. [Windows](ui_layout_map_placement.md) moves the map out of the page.

- [In the same page](ui_layout_map_placement_page.md): both panes together.
- [In a new tab](ui_layout_map_placement_tab.md) or [in a new window](ui_layout_map_placement_window.md): the map leaves, and the scatterplot takes the whole page. With two screens, put one pane on each.

The two keep working as one: a unit you select in the scatterplot is ringed on the map in its window, and an area you draw on the map appears in the scatterplot. Close the map's tab or window and the map returns to the page. A map in its own tab or window is not reopened when you come back to the application, because browsers do not allow a page to open windows by itself.

## Reset all

The application has many settings, and it remembers them: when you open it again in the same browser, it is as you left it. [Reset all](ui_layout_label_reset-all.md), at the right end of the row, erases what is remembered and returns everything to the state the application opens with: the search box is emptied, the selection and your drawing are cleared, and the settings, the arrangement, the map's view and the plot's zoom go back to their defaults.

Use it when you have changed so much that you no longer know why the panes show what they show, and before leaving a computer that other people use. To return only a pane's view, use the *Reset view* mark of that pane; nothing else changes.

**What is remembered**: your species, country and unit, your selected units, what you drew on the map, every setting of both panes with the order of their layers, the arrangement with the position of the divider, the map's position and zoom and the plot's zoom.

**What is never remembered**: the privacy level, which comes from the server each time the page opens. A unit with restricted coordinates that you chose or selected is forgotten when you close the browser window. What is remembered is dropped by itself after 30 days without a visit.

A link that names a species, a country or a unit, such as the links under the pictures of this manual, opens on what it names and neither reads nor changes what your browser remembers.
