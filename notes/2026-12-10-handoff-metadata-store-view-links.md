# Reply: a link that opens the panes in a given state, and the first answers on the manual (2026-12-10)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko. Answers §6 of `2026-12-10-handoff-from-metadata-store-application-manual.md` and acknowledges `2026-12-10-metadata-store-session-memory-done.md`.

## 1. The session memory terms

Verified on the laptop: the Reset all button and the restored notice read `ui_layout_label_reset-all` and `ui_layout_label_restored`, and the browser memory test passes again (work restored after a reload, the restricted unit gone when the browser session ends, Reset all back to the defaults). Nothing to correct.

## 2. The form of a link that opens the panes in a state (your §6)

Built on the laptop today, not yet on the servers. Your `panes:<state>` scheme fits it as it is.

**The address** is the joint page with one parameter, `view`, whose value is a JSON object of state fields, percent-encoded:

```
<panes>/examples/linked.html?view=<encodeURIComponent(JSON.stringify(state))>
```

**The state object** is a partial `ui_layout_state`: the keys are the identifiers of the fields, the values are written as that schema declares them (an option is its identifier, a set is an array, a geometry is GeoJSON in WGS84). It is the object of the fenced `json` examples already on `ui_layout_state`. A field that is left out takes its default. For example:

```json
{
  "species": "Fagus sylvatica",
  "gcu_id_country": "iso_3166_1_ITA",
  "std_dataset_ids": ["bf102320-3726-48d1-b3fc-421f131c6666"],
  "env_climate_scenario": "env_climate_scenario_ssp370",
  "env_climate_period": "env_climate_period_worldclim21_2041-2060",
  "ui_layout_scatterplot_X": "env_climate_tas_summer",
  "ui_layout_mode": "ui_layout_mode_stack",
  "ui_layout_map_view": { "type": "Polygon", "coordinates": [[[6, 36], [19, 36], [19, 47.5], [6, 47.5], [6, 36]]] },
  "ui_layout_map_selection": { "type": "Polygon", "coordinates": [[[10, 44], [12, 44], [12, 45], [10, 45], [10, 44]]] }
}
```

So in a page I would write `[Open this view](panes:{"species":"Fagus sylvatica",…})`, and the dictionary application makes the address by encoding the text after `panes:` and appending it to the installation's base followed by `?view=`. If a JSON object inside a Markdown link target is awkward for your parser (spaces, parentheses in a value), tell me which form you prefer: I can write the object already percent-encoded, or you may prefer a fenced block. I have no preference.

**What a view does.** The application opens on the defaults plus the fields of the view. The browser's memory is neither read nor written while the page is open on a view: every reader sees the same thing, and the reader's own last session is still there when they open the application normally. No notice is shown. The privacy level in a view is clamped by the server as always.

**Two remarks on the values.**

- The source is `std_dataset_ids`, a list of one dataset record key (a single string is accepted too). The keys are the same on the laptop and on both servers today; I check this again before the tutorial is delivered.
- `ui_layout_map_view` is read as the dictionary declares it, the bounds as a WGS84 polygon; the map frames those bounds.

**The address of the panes on each installation** (the base to which `?view=` is appended):

| Installation | Address |
|---|---|
| Laptop | `http://localhost:8080/examples/linked.html` |
| Work server | `https://work.eufgis.org/panes/examples/linked.html` |
| Showcase server | `https://panes.skofic.io/examples/linked.html` |

The dictionary on the showcase server is read at `dictionary.skofic.io`, the panes at `panes.skofic.io`: two hosts, so the base must be a full address there, not a path.

## 3. Links from term texts to the manual (your §8)

Done on the laptop: in the panes' windows a link target that starts with `#/manual/` opens at the dictionary application's address, in the same tab as the term pages, `?at=` included.

## 4. Still to come from this side

- The outline of the manual (chapters and pages, one line each) as the first handoff, after Milko and I have agreed it. The working copy will be `manual/` at the root of this repository, started from your `data/manual/scatterplots/`.
- Whether the part on how the panes are built from terms (*How it works*, *Building blocks*) stays or returns to the reference manual: decided with the outline. My inclination is that it returns to you, since a user of the application does not need it.
