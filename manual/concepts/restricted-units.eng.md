---
title: Units with restricted coordinates
definition: Why some conservation units do not disclose their location, and what the application shows of them at each level of rights.
---

# Units with restricted coordinates

Some conservation units do not make their location public. The unit may stand on private land whose owner asked for discretion, or it may hold rare and vulnerable trees that publicity would endanger. For such units the [coordinates privacy](gcu_loc_coordinates-restriction.md) is set, and the application never shows where they are to someone who is not entitled to know.

## What is and is not a location

The map shows places, so a restricted unit cannot be drawn on it. The scatterplot is different: it shows a unit by two climate values, and thousands of square kilometres across Europe share any given pair of values. A unit's position in the scatterplot does not tell where it is. The same holds for the other facts the application keeps about a unit's reference point: its distance from the unit, its elevation, the range of climates over the area.

This is why the application distinguishes three levels.

## The three levels

| [Level](gcu_loc_coordinates-restriction_level.md) | Who | Restricted units on the map | Restricted units in the scatterplot |
|---|---|---|---|
| [Public](gcu_loc_coordinates-restriction_public.md) | Anyone. | Not shown. | Not shown. |
| [Values](gcu_loc_coordinates-restriction_value.md) | Registered users. | Not shown. | Shown, with their climate values. |
| [Management](gcu_loc_coordinates-restriction_manage.md) | An authenticated manager of the unit's country. | Shown, with their outline. | Shown. |

The level is not a setting you choose: it follows from who you are, it is decided by the server each time the page opens, and your browser never remembers it. On an installation open to everyone it is fixed at *Public* and the common pane shows it as a plain word.

## What you notice

![The common pane at the Values level: of the 530 beech units, 89 have restricted coordinates.](images/restricted-units-count.png)

- **The count.** Beside the search box, the [restricted](ui_layout_label_restricted-count.md) count tells how many of the units you are shown are restricted. At the public level it reads 0, because restricted units are not shown at all: they are absent from both panes and from the count of units, so a country may show fewer units here than in its national records.
- **A unit in the scatterplot but not on the map**, at the values level. Its hover window says that its coordinates are restricted. If you select it, the selection says how many of its units are not shown on the map.
- **Forgetting.** The application remembers your work between visits, but a restricted unit that you chose or selected is forgotten as soon as you close the browser window, so that it is not left behind on a shared computer.

A conclusion drawn at the public level is a conclusion about the public units only. Say so when you report it.

How a visitor is recognised and given a level is decided by the portal that hosts the application, and may change; this page describes what each level shows.
