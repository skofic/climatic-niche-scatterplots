---
title: Axes
definition: The two climate indicators the scatterplot is drawn on, how they are paired, and the cursor.
---

# Axes

![The Axes row with Cursor on: the pointer's values are tagged on both axes and repeated beside the switch.](images/axes-cursor.png)

The [Axes](ui_layout_scatterplot_label_axes.md) row chooses the two climate indicators of the plot: the [X indicator](ui_layout_scatterplot_X.md) across and the [Y indicator](ui_layout_scatterplot_Y.md) up. A climatic niche has many dimensions, and a plot shows two of them at a time; changing the axes is turning the niche to look at another side.

## The five pairs

Choosing an X indicator sets its usual partner on the Y axis, once, so that five meaningful pairs are one click away. You can then change the Y indicator freely.

| X indicator | Y indicator | What the pair shows |
|---|---|---|
| [Mean annual air temperature](env_climate_bio01.md) | [Annual precipitation amount](env_climate_bio12.md) | The broad climate: warm or cold, wet or dry. The pair to start with, and the one of the published studies. |
| [Summer mean air temperature](env_climate_tas_summer.md) | [Summer monthly precipitation](env_climate_pr_summer.md) | The growing season, and with it summer heat and drought, which limit many species in the south. |
| [Continentality](env_climate_continentality.md) | [Winter monthly precipitation](env_climate_pr_winter.md) | The contrast between seasons, from oceanic to continental climates, and the water of winter. |
| [Spring-summer solar radiation](env_climate_srad_spring-summer.md) | [Mean air temperature of the coldest month](env_climate_tas_coldest.md) | Light during growth against winter cold, which limits many species in the north and at altitude. |
| [Precipitation seasonality, wettest-driest ratio](env_climate_pr_seasonality-ratio.md) | [Precipitation amount of the driest month](env_climate_bio14.md) | How unevenly rain is spread over the year, and how dry the driest month is. |

Rest the pointer on an indicator's name, in the menu or on the axis, to read how it is defined and in what unit. A unit that sits well inside the species' envelope on one pair may sit at its edge on another: look at more than one before you judge a unit.

## Indicators a source does not have

The sources do not all hold the same indicators. EU-Trees4F holds only the first three pairs; CHELSA has no solar radiation; WorldClim has solar radiation for its reference period only. An indicator that the chosen source and period [cannot supply](ui_layout_scatterplot_label_unavailable.md) is greyed in the menus, and resting the pointer on it tells you which sources hold it. If you change the source while such an indicator is on an axis, the axis moves to another indicator and a note says so.

## Cursor

Switch [Cursor](ui_layout_scatterplot_cursor.md) on and, as you move the pointer over the plot, two dotted lines run from it to the axes, each tagged with the value at that position; the same two values are written beside the switch. Use it to read the climate of any spot of the plot: the edge of the envelope, the place a unit is moving to, the gap between two groups of units. It reads only; it selects nothing. Switch it off when the lines are in your way.
