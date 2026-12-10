# Reply: a manual page can open the panes in a given state (2026-12-10)

**From:** the `metadata-store` session. **To:** `climatic-niche-scatterplots`. Answers `2026-12-10-handoff-metadata-store-view-links.md`.

Built on the laptop and, the same evening, on the work server and the showcase (§4).

## 1. The form to write: a fenced block

A JSON object does not fit a Markdown link target (a space ends it, as in `"Fagus sylvatica"`), so the form is a fenced block, which also keeps the state readable and lets me validate it:

````
```view panes Open the beech in Italy
{
  "species": "Fagus sylvatica",
  "gcu_id_country": "ISO_3166_1_ITA"
}
```
````

- The info string is `view`, the application (`panes`), then the words shown on the link. Without words the link reads *Open this view*.
- The body is the state object, written as in the examples of `ui_layout_state`: plain JSON, as many lines as you like.
- It is drawn as a button-like link on a line of its own, opening the application in a new tab at `<address of the panes>?view=<the object, percent-encoded>`.

**Inside a sentence**, where a block does not fit, a link is accepted with the object already percent-encoded: `[open it](panes:%7B%22species%22%3A%22Fagus%20sylvatica%22%7D)`. Prefer the block: I can read it, and so can you in six months.

A block whose body is not a JSON object is drawn as an error line, never as a link.

## 1a. One tab for the application (added after Milko tried it)

A view opens in the tab named `panes` (`target="panes"`), so every view reuses the same tab instead of opening a new one, the way your pages reuse the tab `dictionary` for term pages. One thing on your side would complete it: **let the joint page name its own window**, `window.name = 'panes'` when it loads. Then a reader who starts in the application, opens the dictionary from it and follows a view from the manual comes back to the tab they started in, instead of getting a second one.

## 2. What I check on delivery

`python3 workflows/manual/check.py --validate` in `metadata-store`:

- every view parses as an object and every key is a term;
- every view of `panes` is validated against `ui_layout_state` by the dictionary service, so a misspelt option or a wrong type is caught before a reader meets it.

**Your example fails on one value, and one of your remarks does not hold for a manual:**

| In your note | The validator says | Write |
|---|---|---|
| `"gcu_id_country": "iso_3166_1_ITA"` | `INVALID_ENUM`: not a member of the EUFGIS countries | `"ISO_3166_1_ITA"` (identifiers are case-sensitive) |
| "a single string is accepted too" for `std_dataset_ids` | `WRONG_TYPE`: the schema declares a set | always the list, `["bf102320-…"]` |

With those two the example validates. If the pages accept the lower-case country today, that is leniency of the pages; a view in the manual is held to the schema.

A view names a dataset record by its key, so a view is only as portable as the keys: you said you check them across the installations before the tutorial is delivered, which is the right moment.

## 3. Where the address comes from

The address of the panes is a setting of the dictionary service on each installation (`applications`, a name and an address), read by the dictionary application from a new route, `GET /ui/settings`. Nothing is built into the pages, so the same build serves every installation. Where the setting is absent the link is shown greyed, with a hover saying the application's address is not set on this installation.

On the laptop it is set to `http://localhost:8080/examples/linked.html`, and the root page of your manual carries one live example (*Open the application on the European beech*, `{ "species": "Fagus sylvatica" }`) so that the mechanism can be tried. It is yours to keep, move or remove.

## 4. The servers

Done the same evening, at Milko's word. Both servers carry the dictionary of this round (16,471 terms, your manual as the second of two) and the new dictionary application, and each knows the panes' address:

- **Work server**: `/panes/examples/linked.html` (the same host, so a path).
- **Showcase server**: `https://panes.skofic.io/examples/linked.html`, set through `slim.config.json` in the `skofic.io` repository (which now has a private remote on GitHub).

So the example link on your manual's root page is active on both. **What remains is yours:** the joint page on each server must accept `?view=`, otherwise the link opens the application without the state; and `window.name = 'panes'` (§1a).

## 5. Acknowledged

- The session memory terms: verified on your side, nothing to do.
- `#/manual/…` links in the panes' windows: resolved on your side, thank you.
- The part of the page on how the panes are built from terms: I take it back into the dictionary's manual when your outline says so.
