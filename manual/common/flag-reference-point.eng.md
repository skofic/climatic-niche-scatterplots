---
title: Flag reference point
definition: The thresholds beyond which a conservation unit's reference point is marked as doubtful, and how to read the marks.
---

# Flag reference point

![The beech units of France with Distance at 5 km and Temperature at 0.25 °C: five units are flagged, in dark red on the map and with a dashed ring in the scatterplot.](images/flag-reference-point.webp)

A conservation unit is an area, but the climate you read for it comes from one place: its reference point, chosen by the unit's national curator. [The reference point of a unit](#/manual/scatterplots.concepts.reference-point) explains why a point is used and what the application knows about each one. This page is about the second row of the common pane, which asks a simple question of every unit shown: *can this point be trusted to stand for the unit?*

## Why a point may be doubtful

There are two different reasons, and the row treats them separately.

- **The point is far from the unit.** A point 150 km away describes another place, even if the two climates happen to agree. Whatever its cause (a typing error, a town chosen in place of a hidden location), it deserves a look.
- **The point's climate is found nowhere in the unit.** This happens to points that lie outside the unit, often only a few hundred metres from it: in the valley below a forest on a mountain side, or on the ridge above it. Such a point can be warmer, colder, wetter or drier than every part of the forest it stands for. Distance on the map does not show this; the climate does.

A point that lies **inside** the unit's area is never flagged by climate. The climate of the area is read from every grid cell the area touches, and the cell that holds the point is one of them, so the point's climate is by construction one of the unit's own. This holds however varied the unit is: a unit that climbs a thousand metres has a wide range, and a point anywhere in it lies within that range. What such a unit deserves is attention to the range itself, which its hover window states, not a flag.

## The three thresholds

Each threshold is a menu, and each has an *Off* choice that takes it out of use while keeping its value.

| Threshold | A unit is flagged when | Values |
|---|---|---|
| [Distance](gcu_loc_climate_flag_distance.md) | its reference point lies farther than this from the unit's area. | 1 to 50 km; 5 km to start with |
| [Temperature](gcu_loc_climate_flag_temperature.md) | the annual mean temperature at the point is below the lowest, or above the highest, value found over the unit's area by more than this. | 0.25 to 5 °C; 0.5 °C to start with |
| [Precipitation](gcu_loc_climate_flag_precipitation.md) | the same for annual precipitation, the excess taken as a share of the value at the point. | 2 to 50 %; 5 % to start with |

A unit is flagged as soon as one threshold in use is passed. The two climate thresholds are read on the climate source you chose in the scatterplot, at its reference period, and do not depend on the axes or the period shown.

**The point is compared with the range of the area, not with its mean.** No single point can equal the mean of a unit that climbs a mountain, so a comparison with the mean would flag every such unit, wrongly. A point whose climate lies between the lowest and the highest value of the area is one of the unit's own climates, and is never flagged by climate, however varied the unit. The threshold is the margin you allow beyond that range: at 0.5 °C, a point is flagged when it is more than half a degree colder than the coldest part of the unit, or more than half a degree warmer than the warmest.

## How a flagged unit looks

- **In the lists and the counts**: a ⚠ beside the unit, and the number of [flagged](ui_layout_label_flagged-count.md) units in the Units row.
- **On the map**: the unit is drawn in dark red in place of orange, its outline dashed. When you choose a unit that is flagged for distance and its reference point falls outside the view framed on the unit, a thin red line runs from its area to the point, so that you can find it.
- **In the scatterplot**: a dashed dark red ring around the unit. A thin line runs from the unit, which is drawn at the climate of its reference point, to a small open circle at the mean climate of its area. The far end of the line is where the unit would sit if it were read over its whole area; the length of the line is the size of the doubt. [Lines](ui_layout_scatterplot_units_lines.md), in the scatterplot's layer settings, switches the lines off and leaves the rings.
- **In the unit's hover window**, on either pane: the reason for the flag, the climate at the point, the minimum, mean and maximum over the area, the distance and the elevations.

## Using it

- **To review the reference points of a country**, choose the country, leave all three thresholds on and work through the flagged units one by one.
- **To find points entered in the wrong place**, switch temperature and precipitation off and keep the distance.
- **To study the effect of elevation**, switch the distance off: what remains are points whose climate the unit does not have, most of them close to their unit but at another elevation.
- **To frame a unit's climate as its curator**, choose your unit and read its hover window: the climate at the point beside the minimum, the mean and the maximum over the area. If the point lies outside the unit, tighten the thresholds to see by how much its climate leaves the unit's range. Because the point is read from grid data, a new point gives new values at once; the values over the area are computed beforehand.

A flag is a question, not a verdict. Read a flagged unit at the far end of its line before you conclude anything from its position, and check the point with the unit's data manager. A unit that is not flagged may still span a wide range of climates: its hover window states the minimum and the maximum.

The ⚠ marks beside the captions and menus of this row open windows that state the limits of the comparison for the climate source in use. Read them once for each source.

```view panes Open the beech units of France with tighter thresholds
{ "species": "Fagus sylvatica", "gcu_id_country": "ISO_3166_1_FRA", "gcu_loc_climate_flag_distance": 5, "gcu_loc_climate_flag_temperature": 0.25, "ui_layout_map_view": { "type": "Polygon", "coordinates": [[[-5.5, 41.0], [10.0, 41.0], [10.0, 51.5], [-5.5, 51.5], [-5.5, 41.0]]] } }
```
