---
title: The interface at a glance
definition: The three parts of the page, what each is for, and a numbered picture of each that leads to the page explaining it.
---

# The interface at a glance

![The three parts of the page, with the European beech in France: the common pane above, the map at the left, the scatterplot at the right.](images/interface-parts.webp)

The page has three parts. Above, a band of controls that act on everything: **the common pane**. Below it, side by side or one above the other, **the map** and **the scatterplot**. The map shows places by where they are; the scatterplot shows the same places by their climate.

## One question, two views

The application is built to answer questions of this kind: *is this conservation unit, or this place, in the climate its species lives in, and will it still be?* Answering takes both views.

- **On the map** you find the units, see the species' distribution around them, and mark the places you care about.
- **In the scatterplot** you see whether those units and places fall inside the climate of the species, and where a future period carries them.

The two are one instrument. What you choose in the common pane (a species, a country, a unit) sets both. A unit you click in one is marked in the other. An area you draw on the map appears in the scatterplot as a cloud of its own. Units you select in the scatterplot, because they sit at the dry edge of the niche, show on the map where they are.

## What belongs where

| You want to | Where |
|---|---|
| Choose the species, the country, a unit | Common pane, [Species, country and unit](#/manual/scatterplots.common.search) |
| Keep a set of units in view | Common pane, [Selected units](#/manual/scatterplots.common.selected-units) |
| Be warned of doubtful reference points | Common pane, [Flag reference point](#/manual/scatterplots.common.flag-reference-point) |
| Arrange the panes, or start again | Common pane, [Page](#/manual/scatterplots.common.page) |
| See where the species is, could be, or is expected to be | Map, [The legends](#/manual/scatterplots.map.legends) and [Map layers](#/manual/scatterplots.map.layers) |
| Read the climate of a place you choose | Map, [Draw](#/manual/scatterplots.map.draw) |
| Choose a climate source and a future | Scatterplot, [Climate](#/manual/scatterplots.scatterplot.climate) |
| Look at another side of the niche | Scatterplot, [Axes](#/manual/scatterplots.scatterplot.axes) |
| See the modelled gains and losses of the species | Scatterplot, [View and suitability classes](#/manual/scatterplots.scatterplot.view) |
| Follow the units into the future | Scatterplot, [Plot layers](#/manual/scatterplots.scatterplot.layers?at=units-layer) |
| Make a picture | The mark at the top right of each pane: [map](#/manual/scatterplots.map.download), [scatterplot](#/manual/scatterplots.scatterplot.download) |

## Habits that pay

- **Rest the pointer** on any word of the interface: a window says what it means. A ⚠ marks a limit you should read once.
- **Read the legends**: they say what is drawn and, in a future period, at which time.
- **Use the i mark** of a pane when the picture surprises you: it states in words what the pane holds.
- **Reset all**, in the common pane, when you no longer know why the panes show what they show.

Every word of the interface is a term of the dictionary. How the application is built from terms is told, for those who maintain it or build on it, in [An application built from terms](#/manual/using.application-terms).

## The common pane

![The common pane: its four groups and the marks of the dark mode and of the manual.](images/interface-common.png)

1. [Species, country and unit](#/manual/scatterplots.common.search): the search box, the badges of what you chose, the counts.
2. [Selected units](#/manual/scatterplots.common.selected-units): the count, the menu, Clear.
3. [Flag reference point](#/manual/scatterplots.common.flag-reference-point): distance, temperature, precipitation.
4. [Page](#/manual/scatterplots.common.page): coordinates privacy, Panes, Windows, Reset all.
5. [Dark mode](ui_layout_label_dark-mode.md): the mark that turns the application dark and light again, described in [The common pane](#/manual/scatterplots.common).
6. [Manual](ui_layout_label_manual.md): the mark that opens this manual, described in the same page.

## The map

![The map pane and its seven groups, with Map layers open.](images/interface-map.webp)

1. [The round marks](#/manual/scatterplots.map.marks): information, hints, reset view, map layers, hide layers.
2. [The legends](#/manual/scatterplots.map.legends): the layers and their switches.
3. [Base map](#/manual/scatterplots.map.base-map): the background and the Layers opacity slider.
4. [Draw](#/manual/scatterplots.map.draw): point, box, polygon, Clear.
5. [Map layers](#/manual/scatterplots.map.layers): Atlas, EU-Trees4F, Outlines and units.
6. [Download](#/manual/scatterplots.map.download): the mark at the top right.
7. [The footer](#/manual/scatterplots.map.footer): what you last clicked or drew.

## The scatterplot

![The scatterplot pane and its seven groups, with Plot layers open.](images/interface-scatterplot.png)

1. [The round marks](#/manual/scatterplots.scatterplot.marks): information, hints, reset view, plot layers.
2. [The legends](#/manual/scatterplots.scatterplot.legends): the layers, their switches, and the time each is drawn at.
3. [Climate](#/manual/scatterplots.scatterplot.climate): source, scenario, period.
4. [Axes](#/manual/scatterplots.scatterplot.axes): the two indicators and the cursor.
5. [View](#/manual/scatterplots.scatterplot.view): layers or suitability classes.
6. [Plot layers](#/manual/scatterplots.scatterplot.layers): base, species, map selection, units, shared settings.
7. [Download](#/manual/scatterplots.scatterplot.download): the mark at the top right.
