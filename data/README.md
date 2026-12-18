---
layout: default
title: "2026 Synthetic Repair-Quote Benchmark Dataset (JSON and CSV)"
description: "Twenty explicitly synthetic, illustrative USD multi-operation repair quote scenarios with combined labor-hour assumptions, overlap questions, CAD limitations and CC BY 4.0 reuse."
permalink: /data/benchmarks-2026/
---

# 2026 synthetic repair-quote benchmark dataset

**Edition:** 2026-12-18 · **20 scenarios** · **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

This free educational dataset contains 20 **synthetic / illustrative reference ranges**, not observations of repair bills, market estimates, recommended charges, or claims of typical prices. It is designed for quote-comparison demos, data ingestion tests and asking informed scope questions about multi-operation repairs for conventional North American passenger vehicles and light trucks. It contains no customer records, vehicle identifiers or proprietary labor-guide data.

## Downloads

- [JSON — benchmarks-2026.json](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/benchmarks-2026.json): read the `operations` array for the 20 new scenarios; `synthetic_dataset` describes the method. The pre-existing educational labor, overlap and fee fields remain available (schema version 1.1, additive).
- [CSV — benchmarks-2026.csv](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/benchmarks-2026.csv): one header and 20 scenario records, UTF-8. Same row fields as JSON; the hours object is stored as compact JSON in a quoted cell. Booleans are lowercase `true` / `false`; dollar amounts are numeric USD without a currency symbol.

## How the synthetic ranges were constructed

1. Define the parts, quantities, access and intended operations for each hypothetical bundle, not a generic repair name.
2. Choose hypothetical low and high **combined billed-hour inputs**, allowing different vehicle layouts and repair access. Although the requested column is called `typical_labor_hours_range`, these numbers are **not verified typical times**, book or OEM times, clock time, averaged samples, or empirical percentiles.
3. Choose separate hypothetical retail parts/necessary consumable allowances for each bundle. No provider prices or proprietary labor datasets are copied or used to calibrate these values.
4. Calculate low = low hours × **USD 100/hour** + low non-labor allowance; high = high hours × **USD 180/hour** + high non-labor allowance. Round low **down** and high **up** to multiples of USD 10. The rates are assumed for this exercise, not observed U.S. labor rates.
5. For example, the synthetic front-brake bundle uses 1.2–2.5 assumed hours and USD 200–500 assumed parts: 1.2 × 100 + 200 = USD 320; 2.5 × 180 + 500 = USD 950. This is arithmetic, not a fair-price threshold.

Each row represents the whole stated scope, not the sum of independent single-operation averages. Taxes, separate shop fees, core deposits, credits/discounts, unrelated diagnosis and unexpected repairs are excluded unless the row explicitly defines the service. No probability, confidence interval, or national population is implied.

## Scenario overview

All dollar and hour intervals in this table are **synthetic illustrations**, not sampled data. A true safety flag calls for cautious review; a false flag does not imply a vehicle is safe to drive.

| Operation scope | Assumed combined hours | Illustrative USD | Safety flag |
| --- | ---: | ---: | --- |
| Front pads and two rotors, one axle | 1.2–2.5 | $320–$950 | true |
| Rear pads and two rotors, one axle, plus brake-fluid exchange | 1.8–3.8 | $410–$1,240 | true |
| Timing belt, tensioner/idlers, timing-belt-driven water pump and coolant | 3–8 | $550–$2,140 | true |
| Alternator plus serpentine belt, conventional 12-V system | 1–3 | $350–$1,340 | true |
| A/C compressor, receiver/drier (where separately replaceable), recovery and recharge, standard non-EV system | 2.5–6 | $700–$2,380 | false |
| One bolt-on wheel hub/bearing plus same-corner rotor; pads excluded | 1.5–4 | $330–$1,220 | true |
| Initial code retrieval plus a bounded targeted fault-isolation test; no replacement | 0.5–2 | $50–$400 | false |
| Engine oil and filter change plus rotation of four tires | 0.5–1 | $80–$280 | true |
| Coolant exchange/refill and cooling-system pressure test; no coolant-leak repair | 1–2.5 | $130–$570 | true |
| Automatic transmission pan removal, serviceable filter and drain/refill (not a machine flush or rebuild) | 1.5–3.5 | $230–$880 | false |
| 12-V battery replacement, charging-system check and battery registration where required; no traction battery | 0.5–1.5 | $180–$620 | false |
| Starter replacement plus bounded starting-circuit verification | 1.5–4 | $310–$1,220 | false |
| Four spark plugs and four ignition coils, accessible four-cylinder gasoline engine | 1–3 | $190–$1,140 | false |
| One valve-cover gasket and four spark plugs, accessible four-cylinder engine | 1.5–5 | $210–$1,150 | false |
| Two front complete strut assemblies plus four-wheel alignment check/adjustment | 3–6.5 | $650–$2,170 | true |
| One CV axle and accessible transmission output seal with fluid top-up | 1.5–4 | $300–$1,220 | true |
| Radiator, upper/lower hoses and coolant refill | 2–5 | $400–$1,500 | true |
| Externally accessible mechanically driven water pump, thermostat and coolant | 2–5 | $350–$1,350 | true |
| One compatible direct-fit catalytic converter and one oxygen sensor; conventional gasoline vehicle | 1.5–5 | $550–$2,700 | false |
| Two front outer tie-rod ends plus four-wheel alignment check/adjustment | 2–4 | $300–$1,070 | true |

## Data dictionary

| Field | Meaning |
| --- | --- |
| `operation_id` | Stable, unique, lowercase scenario identifier. |
| `category`, `operation_label` | Repair system and defined combination/quantity; compare same scope only. |
| `safety_critical` | Conservative editorial screening boolean for braking, steering, wheel/handling, cooling or potential sudden propulsion-loss implications; not a diagnosis or driving recommendation. |
| `overlapping_labor_notes` | Shared-access possibilities and distinct work to ask about; no assumed duplicate billing or automatic discount. |
| `typical_labor_hours_range` | Object with numeric `min`, `max`, `unit` ("hours") and `status` ("synthetic_illustrative_not_book_time"). |
| `usd_range_min`, `usd_range_max` | Modeled whole-scope USD endpoints computed above. |
| `synthetic_non_labor_usd_min`, `synthetic_non_labor_usd_max` | Assumed parts/necessary consumables in USD used in the formula; not supplier costs, MSRP or observed retail prices. |
| `cad_reference_notes` | Canadian interpretation only; request local CAD prices and vehicle-specific hours. |
| `data_kind` | Constant "synthetic_illustrative_reference_range_not_observed", retained in each exported row to prevent misinterpretation in isolation. |
| `source_attribution` | Identifies the original hypothetical model and links a related repository scope guide for context; the guide is not evidence for the numerical endpoints. |
| `license` | CC-BY-4.0 for the original scenario and compilation. |

## Separating synthetic, published U.S., and individual Canadian provider data

- **This dataset:** entirely invented scenario inputs with reproducible arithmetic; never use the numbers as nationwide benchmarks or shop verdicts.
- **Published U.S. references:** see the separately attributed [common repair ranges](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/common-repair-ranges-usd-cad/). Those figures have their own provider scope, currency, dates and exclusions. They are not interchangeable with these bundled illustrations.
- **Individual Canadian provider examples:** the [versioned evidence-aware benchmark API](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/api/v1/repair-benchmarks-2026.json) keeps such examples and modeled labor scenarios distinct. A provider's own CAD quote or policy reflects that provider's location, date and scope, not all Canadian shops. There are **no nationwide CAD averages** or USD-to-CAD conversions in these 20 rows.

## Limitations and responsible reuse

Actual prices and labor allowances depend on exact model/year/engine/drivetrain, parts grade and quantity, local labor rate, shop type, taxes, warranty, corrosion, required diagnostics/programming/calibration and authorization. The sample intentionally omits many specialty, commercial, hybrid/EV and unusual repair scenarios. Ask for the vehicle-specific combined operation allowance, parts identification, necessary additional work, and written estimate. Shared access may already be reflected in the estimate; separate charges are not by themselves evidence of improper billing. A safety flag is not an assessment of an actual car; do not use a synthetic range to decide whether to drive, postpone a safety-related repair or override professional advice.

This is educational material from the founder-maintained QuoteShield benchmark project, not independent validation or pricing guidance. Optional tools: [QuoteShield free browser preview](https://quoteshield.seeitasone.com/try) and [QuoteShield: Auto Repair Cost for iOS](https://apps.apple.com/app/id6829528970).

## License and suggested citation

Original scenario definitions, illustrative inputs, calculated values, notes and compilation are available under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) (CC-BY-4.0). Linked third-party material, trademarks and proprietary data are excluded. Attribute the creator, link the source and license, and indicate any changes when sharing or adapting.

> QuoteShield / Auto Repair Cost Benchmarks (2026-12-18). *2026 Synthetic Repair-Quote Benchmark Dataset*, 20 illustrative scenarios, edition 2026.12.18. https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/benchmarks-2026/ — CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. [Describe changes, if any.]

For a machine-readable citation, retain `source_attribution`, `data_kind`, `license` and the edition date. Corrections welcome via repository issues; do not upload private estimates or licensed labor tables.
