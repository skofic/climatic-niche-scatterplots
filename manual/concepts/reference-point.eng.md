---
title: The reference point of a unit
definition: The one place at which a conservation unit's climate is read, why a point is used, and what the application knows beside it.
---

# The reference point of a unit

![A flagged unit. The unit is the small dashed outline at the bottom; its reference point lies 9.7 km to the north, in the valley at 431 m, while the unit stands between 809 and 922 m. The hover window reports the distance and a difference of 1.3 °C.](images/reference-point.webp)

A conservation unit is a piece of forest: an area, sometimes a few hectares on flat ground, sometimes a whole mountain side. A scatterplot needs one mark per unit. The mark is placed at the climate of one place, the unit's [climate reference point](gcu_loc_climate.md).

## Who chooses it, and why a point

The reference point is chosen by the national curator of the unit, as the place that best stands for the unit's climate. A point has a practical virtue: the climate datasets are grids, and a grid answers at once for any point. A curator can therefore move the point and see the new values immediately. The climate of a whole area, by contrast, has to be computed from every cell the area touches, which is done beforehand for every unit and every climate.

So the point is where the unit is **drawn**, and where its climate is **read**, in the scatterplot and in every figure you make from it.

## What can go wrong

Everything you conclude about a unit (that it sits at the edge of its species' climate, that a future period carries it outside) rests on the point describing the unit. It may not be representative, for two reasons.

- **The point is far from the unit.** A slip in the coordinates, or a point placed on a nearby town because the unit's location is not to be disclosed.
- **The point is close to the unit but in another climate.** Climate changes fast with elevation: about half a degree for every hundred metres. A point at the road in the valley, a few hundred metres from a forest on the slope above, can be warmer than every part of that forest.

A point that lies inside the unit's area is always one of the unit's own climates. But in a unit that climbs a thousand metres, one point cannot tell the whole story either: it is one climate out of many.

## What the application holds for each unit

Beside the climate at the point, every unit carries what is needed to judge the point.

| Fact | What it is |
|---|---|
| [Reference point distance](gcu_loc_climate_distance.md) | How far the point lies from the unit's area; zero when it is inside. |
| [Mean climate of the area](gcu_loc_climate_area.md) | The mean of each indicator over all the cells the area touches. |
| [Minimum](gcu_loc_climate_area_min.md) and [maximum](gcu_loc_climate_area_max.md) | The lowest and the highest value of each indicator over the area: the range of climates the unit spans. |
| [Reference point elevation](gcu_loc_climate_elevation.md) | The elevation at which the climate is read, to compare with the elevation of the area. |

You read them in the unit's hover window, on either pane, if the unit does not have restricted coordinates, or if you are authorised to manage the unit.

## How the application uses them

The unit always stays at its reference point: the curator's choice is respected. The other facts serve as a warning. [Flag reference point](#/manual/scatterplots.common.flag-reference-point), in the common pane, marks the units whose point lies too far from their area, or whose climate lies outside the range of their area, by margins that you set; in the scatterplot a thin line then joins the unit to the mean climate of its area, so that you see where it would sit if it were read whole.

## For a curator

The tool lets you look at your own choice. Find your unit, read its hover window, and ask: is the point's climate inside the range of the area, and near its middle or at one end? Is the point at the elevation of the forest? If the unit is flagged, the line in the scatterplot shows how much its position would change. A point is not wrong because it differs from the mean; it is doubtful when it describes a climate the unit does not have.
