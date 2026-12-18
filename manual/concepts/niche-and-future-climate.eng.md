---
title: The niche stays, the climate moves
definition: How the scatterplot shows a future period: the species' climate is kept as observed today, and the units and your places move across it.
---

# The niche stays, the climate moves

![The beech units of France in 2051–2080 under RCP 8.5. The cells of the species and the envelope are those of today; each unit stands at the head of its arrow, and several have left the envelope.](images/niche-and-future-climate.png)

This is the idea the application is built on. It decides what you see when you choose a future period, and what you may conclude from it.

## The niche, as observed

The species layer of the scatterplot is made of the places where the species was found by forest inventories, each at its climate. Together they show the range of climates in which the species lives today: its *climatic niche*, as far as observation can show it. The [envelope](ui_layout_scatterplot_species_envelope.md) is the line around the densest part of that cloud, holding 95 % of the places.

This niche is drawn at the reference period of the climate source, and **it does not move** when you choose a future period. It is a description of the species, and nothing we know says how that description will change.

## What moves

The places move. A conservation unit stays where it is on the ground, but its climate changes, so its mark travels across the scatterplot: from its climate in the reference period to the climate it is projected to have in the period you choose. The [shift arrows](ui_layout_scatterplot_layer_arrows.md) draw that journey. The same happens to a point or an area you drew on the map.

So in a future period the plot compares two different times on purpose: **the species' climate today, with the units' climate tomorrow.** The legend says so in brackets, *Species (present)*, *Units (future)*.

## How to read it

- A unit that stays **inside the envelope** will have a climate in which the species lives today.
- A unit that moves **towards the edge** is going to a climate where the species is found today, but rarely.
- A unit that ends **outside the envelope** is heading for a climate in which the species is not found today. This is the signal the application attempts to give: such a unit deserves attention, whether to monitor it, to collect its seed, or to look for places whose future climate will resemble the one it has now.

Reading the other way is as useful: a place that moves **into** the envelope will acquire a climate the species lives in, which is what you look for when seeking where to move seed or establish new units.

The base layer can be asked to move as well, to show the climates Europe's forests are projected to have; see [Base layer](#/manual/scatterplots.scatterplot.layers?at=base-layer).

## What it does not say

- **It is not a forecast of where the species will be.** No model of the species is run. The plot places today's units in tomorrow's climate and compares that with today's niche.
- **It does not account for adaptation.** A species may tolerate climates in which it is not found today, because it has not reached them, because it is out-competed there, or because its populations differ. Trees outside the envelope are not condemned; they are outside what has been observed.
- **Two axes are two dimensions of climate out of many.** A unit inside the envelope on temperature and precipitation may be outside it on summer drought. Look at several [pairs of axes](#/manual/scatterplots.scatterplot.axes).
- **A future climate is a projection** under a [scenario](env_climate_scenario.md) of emissions, for a thirty-year [period](env_climate_period.md), from one model or a mean of several. Compare scenarios where the source has more than one, and treat the length of an arrow as an order of magnitude.
- **The unit is read at its reference point.** If the point does not describe the unit, neither does its arrow; see [The reference point of a unit](#/manual/scatterplots.concepts.reference-point).

For a model of where the climate will suit the species, the application shows the published EU-Trees4F maps: on the map as the [EU-Trees4F layers](#/manual/scatterplots.map.layers?at=eu-trees4f), and in the scatterplot as the [suitability classes](#/manual/scatterplots.scatterplot.view). The two approaches answer the same concern from different sides, and are best read together.
