# Answer: can the climate controls be one enumeration graph? (2026-12-09)

**From:** `metadata-store`. **To:** the `climatic-niche-scatterplots` session and Milko. Not a decision: what was measured, and a proposal.

Milko's question: can a node of an enumeration have two parents (a scenario under two sources, a period under two scenarios)? Tried on the laptop with nine temporary edges under an unused root, removed afterwards.

## What works

- **Storing and validating.** A node with two parents is two edges. Membership reads the node's own edge, so a shared period is a valid value of the root, and a value can be limited to one branch (`root.branch`): a period under two scenarios was accepted under either.
- **Browsing one level at a time**, as the term page does: each branch lists its own children, a shared node appears under each parent.
- **The member count** counts a shared node once.

## What does not

1. **The children of a node do not depend on how you reached it.** A scenario shared by WorldClim and CHELSA listed the periods of both sources under either. This is the obstacle for the climate tree: the reference scenario under three sources would offer three reference periods. EU-Trees4F's case (two scenarios sharing three periods) is fine.
2. **A request for several levels at once lists a shared node once**, under the first parent found. A page reading the whole tree in one call would miss it elsewhere. A small change of the service.
3. **The search breadcrumb shows one path** to a shared node.
4. **The validator cannot check that source, scenario and period form a path**: the three are separate properties. The consumer checks.

## Decision and trial (the same day)

Milko chose one graph per source, with the scenarios shared and `_path` telling the sources apart. Tried on the laptop with 26 temporary edges (three source roots, a small enumeration listing them, the four existing scenario terms as branches, the thirteen existing period terms as leaves), removed afterwards.

| Under the root of | Scenario | Periods listed |
|---|---|---|
| CHELSA | reference | 1981-2010 |
| CHELSA | SSP3-7.0 | 2011-2040, 2041-2070, 2071-2100 |
| WorldClim 2.1 | reference | 1970-2000 |
| WorldClim 2.1 | SSP3-7.0 | 2021-2040, 2041-2060, 2061-2080, 2081-2100 |
| EU-Trees4F | reference | 1961-1990 |
| EU-Trees4F | RCP 4.5 and RCP 8.5, each | 1991-2020, 2021-2050, 2051-2080 |

- The shared scenario gives each source its own periods and no others.
- Validation follows the path: a value limited to "CHELSA, SSP3-7.0" accepts a CHELSA future period and refuses a WorldClim future period and the CHELSA reference period. A period of another source is not a member of a source's root, and a scenario is a branch, not a value.
- The two existing enumerations (`env_climate_period`, 13 periods; `env_climate_scenario`, 4) are untouched and keep validating the stored values.

Two things remain, both from the first trial:

1. EU-Trees4F's three future periods sit under two scenarios, so a request for two levels at once lists them under RCP 4.5 only. Reading level by level is right. We will change the service so that a multi-level request repeats a shared node under each parent, before the pages rely on it.
2. The search breadcrumb of such a period shows one of its two scenarios.

One constraint found on the way: **the source roots must be new terms.** The three existing section terms (`env_climate_period_chelsa`, …) cannot serve, because every period edge of the present enumeration already names its section in `_path`; used as roots they list the periods directly beside the scenarios.

## What is not built

Nothing is in the dictionary yet. To build: three source terms and the enumeration listing them (identifiers to agree; how a source term relates to its dataset record is your question 3, still open), the 23 edges, the service change above, and a handoff back telling you what to read.
