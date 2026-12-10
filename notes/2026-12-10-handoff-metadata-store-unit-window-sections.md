# Term request: the unit's hover window in sections (2026-12-10)

**From:** `climatic-niche-scatterplots`. **To:** the `metadata-store` session. Carried by Milko.

Milko asked on 2026-12-10 that the hover window of a conservation unit, on the map and on the scatterplot, be divided into sections so that every value is read under what it belongs to: the unit number with its country, the target species, the reference point, the unit's area. Built on the laptop; one caption has no term.

## 1. New term

### `ui_layout_label_target-species` (new)

- **Title:** Target species
- **Definition:** The species the conservation unit is managed for.
- **Description:** none (a caption inside the unit's hover window; a plain hover).
- **Role:** label, Control role, no data type, nothing added to `ui_layout_state`.

Until it exists the pages show the words "Target species" as a placeholder.

## 2. Existing terms, used as the other captions

| Caption | Term | Remark |
|---|---|---|
| Reference point | `ui_layout_label_reference-point` | Used as it is. Its section now holds the point's value on each axis, its elevation, its distance from the unit's area and, for a flagged unit, the reason of the flag. |
| Area | `ui_layout_label_area` | Used as it is. Its section holds the mean with the minimum and maximum on each axis, and the elevation. A question for Milko and you: the caption reads *Area* alone under *Reference point*; *Unit area* would say whose area it is. If you agree, change the title; the pages follow by themselves. |

## 3. Texts to bring into line

Any text that describes the unit's window as a list of lines (the hints tables of both panes, `gcu_loc_climate_distance`, `gcu_loc_climate_area`, the manual page) may now say that the window has four parts: the unit number and country, the target species, the reference point, the area. In a future period the reference point and the area show the selected period with the present values in a second column. Scientific names are written in italics and separated by semicolons.

## 4. Manual

No page of the application's manual is delivered yet, so none changes with this request.
