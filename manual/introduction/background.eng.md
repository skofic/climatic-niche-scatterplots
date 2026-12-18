---
title: Where the idea comes from
definition: The published studies the application rests on: EU-Forest, the European Atlas of Forest Tree Species, EU-Trees4F and the FORGENIUS work on conservation units.
---

# Where the idea comes from

The application is part of [EUFGIS](http://www.eufgis.org), the European information system on forest genetic resources, and was built within the [FORGENIUS](https://www.forgenius.eu) project. It does not propose a new method. It makes four pieces of published work usable together, by one person, for one conservation unit at a time.

## Where the trees are: EU-Forest

The starting point is a simple question that was long hard to answer for Europe as a whole: *where has each tree species actually been found?* **EU-Forest** (Mauri, Strona and San-Miguel-Ayanz, 2017) answered it by bringing together the national forest inventories of twenty-one countries and two European forest monitoring programmes into one dataset: about a quarter of a million inventory plots, and nearly 600,000 records of 242 species.

To make the national designs comparable, and to respect the privacy rules of the inventories, every plot is reported by the square kilometre it lies in. This gives the two sets of places on which the application's scatterplot is built: **every square kilometre where forest was surveyed**, and, for each species, **those where it was found**.

> Mauri, A., Strona, G. and San-Miguel-Ayanz, J. (2017). EU-Forest, a high-resolution tree occurrence dataset for Europe. *Scientific Data* 4, 160123. [doi:10.1038/sdata.2016.123](https://doi.org/10.1038/sdata.2016.123)

## Where each species lives, and in what climate: the Atlas

From the same inventory data the Joint Research Centre of the European Commission produced the **[European Atlas of Forest Tree Species](https://forest.jrc.ec.europa.eu/en/european-atlas/)** (San-Miguel-Ayanz and others, 2016). For each species the Atlas gives three things that the application uses.

- A map of the **relative probability of presence**: how likely the species is to be found in each square kilometre.
- A map of the **maximum habitat suitability**: how well each square kilometre suits the species, whether or not it grows there.
- The species' **chorology**, the outline of its native range ([Caudullo, Welk and San-Miguel-Ayanz, 2017](https://doi.org/10.1016/j.dib.2017.05.007)).

The Atlas also contains, for each species, small diagrams that are the direct model of the application's scatterplot. In them every inventory plot is placed by two climate values, for instance mean annual temperature and annual precipitation: all plots in grey, and over them, in colour, the plots where the species occurs. The coloured cloud is the range of climates in which the species is found, read against the climates that European forests have. The Atlas calls these *autoecology diagrams*; the application calls the same picture a **climatic niche scatterplot**.

> San-Miguel-Ayanz, J., de Rigo, D., Caudullo, G., Houston Durrant, T. and Mauri, A. (editors) (2016). *European Atlas of Forest Tree Species*. Publications Office of the European Union, Luxembourg.

## Where each species may live tomorrow: EU-Trees4F

The Atlas describes the present. **EU-Trees4F** (Mauri and others, 2022), a result of FORGENIUS, looks ahead. For 67 tree species it modelled where the climate suits the species today and where it is projected to suit it around 2035, 2065 and 2095, under two scenarios of greenhouse gas emissions (RCP 4.5 and RCP 8.5).

Its method, in brief: the occurrences of EU-Forest are related to nine environmental variables, seven of climate and two of soil, by an ensemble of species distribution models; the models are then applied to the climate projected by eleven regional climate simulations. The published maps come in two variants: where the climate *would* suit the species (potential), and the part of that area the species could reach by natural dispersal. They are at a resolution of about 10 km.

The paper also shows the species' modelled future in climate space: a diagram of temperature against precipitation in which places are coloured as *stable*, *decolonised* or *newly suitable*, with arrows for the shift of climate. The application offers this diagram too, as its suitability classes view.

> Mauri, A., Girardello, M., Strona, G., Beck, P.S.A., Forzieri, G., Caudullo, G., Manca, F. and Cescatti, A. (2022). EU-Trees4F, a dataset on the future distribution of European tree species. *Scientific Data* 9, 37. [doi:10.1038/s41597-022-01128-5](https://doi.org/10.1038/s41597-022-01128-5)

## Which conservation units are at risk: FORGENIUS deliverable D4.7

The step from species to conservation units was taken inside FORGENIUS. [Deliverable D4.7](https://www.forgenius.eu/fileadmin/Websites/Forgenius/Uploads/Documents/Public_deliverables/D_4_7_PUBLIC_Attachment_0-26.pdf) (*Multidimensional index of ecological resilience and vulnerability for a subset of the selected GCUs/species*, Joint Research Centre, 2023) placed gene conservation units in the climate space of their species, using the EU-Trees4F data. It measured, for each unit, how far it lies from the edge of its species' climatic niche (its *climatic marginality*) and how the modelled suitability of its climate changes over the century.

The analysis could cover the units that conserve a single species: 1,706 units of 42 species. It found that most of them (84 %) lie today in a climate suitable for their species, and that more than half of those are projected to decline in suitability, with the Mediterranean units most exposed and those of central Europe and northern Scandinavia faring better. It concluded that the approach provides a framework for describing the climate vulnerability of conservation units, to be refined as other kinds of data become available.

> FORGENIUS (2023). *Deliverable D4.7: Multidimensional index of ecological resilience and vulnerability for a subset of the selected GCUs/species.* Joint Research Centre. [Public deliverable](https://www.forgenius.eu/fileadmin/Websites/Forgenius/Uploads/Documents/Public_deliverables/D_4_7_PUBLIC_Attachment_0-26.pdf)

## What was left to do

Taken together, these studies established the data, the maps, the diagram and the principle. Four things remained, and they are what the application sets out to provide.

1. **A unit seen among its neighbours, not as an index.** D4.7 gives each unit a number. A curator needs to see the unit in the species' climate, with the other units, and to judge for themselves.
2. **Every unit, and any place.** The published analysis covers single-species units. The application places every unit by the climate of its reference point, for each of its species, and lets you read any place of the map in the same way.
3. **More recent and finer climate data.** EU-Trees4F is built on WorldClim 1.4 at about 10 km, a dataset since superseded. The application adds WorldClim 2.1 and CHELSA 2.1, at about 1 km, each with its own future periods, beside the EU-Trees4F climate.
4. **A tool that stays open.** The climate sources, the indicators and the map layers are described as data, so that a new climate dataset or a new indicator can be added without rebuilding the application.

[What the application is for](#/manual/scatterplots.introduction.purpose) takes it from here.
