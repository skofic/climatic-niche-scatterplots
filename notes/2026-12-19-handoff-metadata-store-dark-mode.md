# A mark that switches the dark mode (climatic-niche-scatterplots, 2026-12-19)

One request, asked by Milko today.

## 1. A new term: the dark mode's mark

The common pane now carries a second round mark at its top right corner, a crescent moon, to the left of the manual's mark and in the same look. A press shows the application in dark colours, a second press brings the light ones back; the mark is filled while the dark mode is on. Milko's purpose: a setting that eases the application on the eyes. The page is built on the proposed identifier and shows the words "Dark mode" until the term exists.

| Proposed identifier | Title | Definition |
|---|---|---|
| `ui_layout_label_dark-mode` | Dark mode | Shows the application in dark colours, easier on the eyes; press again for the light ones. |

- Role: a control, as `ui_layout_label_manual`; no data, no state key (it is not part of `ui_layout_state`: the choice is kept by the browser beside the state, and a view of the manual neither carries nor changes it).
- Description, at your judgement; suggested: "The mark at the top right of the common pane, beside the manual's. The bars, the texts and the controls turn dark, and both panes follow, also a pane opened in a tab or window of its own. What is drawn keeps its colours: the map with its layers, the conservation units and their flags, the suitability classes; on the scatterplot the species layer and the lines are lightened so that they stay readable. The figures of Download are always light. Your browser remembers the choice; *Reset all* does not change it."
- The page shows the term's window on hover (`data-info`), as for the manual's mark.
- The manual: I will add the mark to *The common pane* (`scatterplots.common`) and to *The interface at a glance* once Milko has decided on the pictures (the whole-page pictures show the corner without the new mark), and send the files.

## 2. A remark for your own interface, no request

Milko means to look at a dark mode for the dictionary's interface later. The method used here is in `examples/panes.js` (`Theme`): the page reads its own stylesheets and writes one stylesheet of recoloured rules (lightness inverted, hue kept: white becomes `#1f1f1f`), with `color-scheme: dark` for the native controls. Nothing to do now.

## 3. What I ask back

The identifier as created (or changed), so that I read the page on it.
