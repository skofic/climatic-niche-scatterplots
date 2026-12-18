---
title: Climate
definition: The source of the climate values, the scenario and the period the scatterplot is drawn in.
---

# Climate

![The same plot twice: at the reference period, and in 2051–2080 under RCP 8.5 with the shift arrows of the units.](images/climate-reference-and-future.png)

The [Climate](ui_layout_scatterplot_label_climate.md) row decides which climate the plot is drawn in. Its three menus follow one another: the source offers its scenarios, and the scenario its periods.

## Source

The [source](ui_layout_label_source.md) is the dataset both axes are read from. There are three.

| Source | Resolution | Reference period | Futures |
|---|---|---|---|
| [EU-Trees4F climate predictors](dataset:EU-TREES4F_PREDICTORS_2022) | about 10 km | 1961–1990 | 1991–2020, 2021–2050, 2051–2080, each under RCP 4.5 and RCP 8.5 |
| [WorldClim 2.1](dataset:WORLDCLIM_V2.1) | about 1 km | 1970–2000 | 2021–2040, 2041–2060, 2061–2080, 2081–2100 under SSP3-7.0 |
| [CHELSA 2.1](dataset:CHELSA_V2.1) | about 1 km | 1981–2010 | 2011–2040, 2041–2070, 2071–2100 under SSP3-7.0 |

**EU-Trees4F** is the source the plot opens with. It is the climate the EU-Trees4F suitability maps were modelled with, so plot and map tell one story, and its futures average eleven regional climate projections. Its cells are large: a mountain and the valley beside it may share one value.

**WorldClim 2.1** and **CHELSA 2.1** are a hundred times finer. They tell a unit on a slope from one in the valley, they let you read any place of the map and not only surveyed ones, and they hold indicators that EU-Trees4F lacks. Their futures here come from one climate model (MPI-ESM1-2-HR), so they show one possible future, not a range.

**The sources are different estimates of the same climate, and they do not agree.** CHELSA, for example, gives noticeably more precipitation than WorldClim over much of Europe. Their reference periods differ as well. So read the units against the species within one source, and never compare a position in one source with a position in another: a shift between two sources is a difference of method, not a change of climate.

## Scenario

The [scenario](ui_layout_scatterplot_label_scenario.md) is either the [reference climate](env_climate_scenario_historical.md), observed, or a modelled future, named by how much greenhouse gas the world goes on to emit.

- [RCP 4.5](env_climate_scenario_rcp45.md): an intermediate pathway, in which emissions peak around the middle of the century.
- [RCP 8.5](env_climate_scenario_rcp85.md): the highest pathway, in which emissions keep rising.
- [SSP3-7.0](env_climate_scenario_ssp370.md): a high pathway of the more recent generation of scenarios.

RCP and SSP scenarios come from two generations of climate modelling and are not the same thing; that is one more reason not to compare futures across sources. With two scenarios for one source, as EU-Trees4F has, look at both: what holds under both is the firmer conclusion.

## Period

Climate is published as means over thirty years, and the [period](ui_layout_scatterplot_label_period.md) menu lists those of the chosen source and scenario. When you change the source, the scenario is kept if the new source has it and the period becomes the nearest in time; otherwise the plot returns to the new source's reference period.

## What a change of period moves

- **The units and your map selection move** to their climate in the chosen period. With [shift arrows](#/manual/scatterplots.scatterplot.layers?at=units-layer) on, each shows the way it came.
- **The species layer and its envelope do not move.** They stay at the reference period, as the picture of where the species lives today.
- **The base layer** stays too, unless you ask for it to move, in [Plot layers](#/manual/scatterplots.scatterplot.layers?at=base-layer).

[The niche stays, the climate moves](#/manual/scatterplots.concepts.niche-and-future-climate) explains why, and what may and may not be concluded.

The map's layers do not follow this row: the EU-Trees4F future layer of the map has its own scenario and period. Only the flags on reference points and the climate read for a place you draw follow the source chosen here.

## The warning marks

A ⚠ beside a menu means that the present choice has a limit worth knowing: an indicator calculated differently in the futures of a source, a period for which an indicator does not exist. Rest the pointer on it before you read the plot.

```view panes Open the beech in France in 2051–2080 under RCP 8.5
{ "species": "Fagus sylvatica", "gcu_id_country": "ISO_3166_1_FRA", "env_climate_scenario": "env_climate_scenario_rcp85", "env_climate_period": "env_climate_period_worldclim14_2051-2080", "ui_layout_map_view": { "type": "Polygon", "coordinates": [[[-5.5, 41.0], [10.0, 41.0], [10.0, 51.5], [-5.5, 51.5], [-5.5, 41.0]]] } }
```
