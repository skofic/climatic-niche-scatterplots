---
title: What the application is for
definition: What the application adds to the published studies, the questions it helps to answer, and what it does not claim.
---

# What the application is for

![The European beech in France in 2051–2080 under RCP 8.5: on the map the conservation units over the species' presence, in the scatterplot the same units carried by their arrows across the climate in which the species lives today.](images/purpose.webp)

The application is a frame in which datasets about European trees are seen together, in two views of the same places.

- The [map](ui_layout_map.md) shows **where**: the conservation units, the species' presence and suitability from the Atlas, the present and future suitability modelled by EU-Trees4F, the species' native range.
- The [scatterplot](ui_layout_scatterplot.md) shows **in what climate**: the climates of Europe's surveyed forests, the climates in which the species is found, and the conservation units among them, today and in a future period.

What you choose or mark in one view appears in the other. That link is the point of the application: a unit is a place *and* a climate, and a decision about it needs both.

## What it adds

- **The conservation units as a layer of their own**, on the map and in the climate space, for every species they conserve.
- **The future of each unit.** Choose a scenario and a period, and each unit moves to the climate projected for its place, while the species' present climate stays as the reference. See [The niche stays, the climate moves](#/manual/scatterplots.concepts.niche-and-future-climate).
- **Three climate sources**: the climate EU-Trees4F was modelled with, and two current datasets at 1 km, WorldClim 2.1 and CHELSA 2.1. See [Climate](#/manual/scatterplots.scatterplot.climate).
- **Any place of the map** read in the climate space: a point, or an area that you draw. See [Draw](#/manual/scatterplots.map.draw).
- **A check on the data itself**: the units whose reference point may not describe them are flagged. See [Flag reference point](#/manual/scatterplots.common.flag-reference-point).

## Questions it helps to answer

**Is this unit in the climate of its species, and will it be?** Find the unit, see where it sits in the species' envelope, choose a future period and follow its arrow. A unit that ends outside the envelope is heading for a climate in which the species is not found today.

**Which units of my country are most exposed?** Choose the species and the country and look at the plot as a whole: the units at the warm and dry edge today, and those carried outside the envelope by the period you choose. Select them, and the map shows where they are.

**Do the units cover the climates of the species?** Compare the cloud of units with the species' envelope. A part of the niche with no unit in it is a climate, and probably an adaptation to it, that the network does not conserve.

**Is this place a good candidate?** For a new unit, or for moving seed: draw the place on the map and read its climate against the species' niche and against the existing units, today and later. A place that *enters* the envelope in the future is where the species' present climate is going.

**Can I trust what I see for this unit?** Check its reference point: how far it is from the unit, and whether its climate is one the unit has.

**How do I show this to others?** Each pane can be saved as a figure, with its legend and a caption that says what it shows.

## What it does not do

- **It runs no model.** The maps are the published maps of the Atlas and of EU-Trees4F, shown as they are. The scatterplot compares observed and projected climate values; it predicts nothing by itself.
- **It does not forecast where a species will grow.** A unit outside its species' present niche is a warning, not a sentence: trees may tolerate more than the climates in which the species is found today, and the plot cannot know.
- **It shows two dimensions of climate at a time**, and climate only: not soil, not competition, not management, not the genetic make-up of a population.
- **It depends on the reference point** of each unit, which a curator chose and may revise.

Use it to find the units and the places that deserve a closer look, and to show why. The closer look remains the work of the people who know the forests.
