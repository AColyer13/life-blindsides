# OpenFEMA disaster declaration types and counts

Status: KEEP for the description, the partition, and the year counts below. Official API records, opened. Not deposited in `raw/`.

- Publisher: [[federal-emergency-management-agency]]
- Catalog record: OpenFEMA data set `DisasterDeclarationsSummaries`, identifier `openfema-47`, version 2. Endpoint `https://www.fema.gov/api/open/v1/OpenFemaDataSets`. `lastDataSetRefresh` 2026-11-15T12:28:05.214Z. `recordCount` 70,599.
- Data service: `https://www.fema.gov/api/open/v2/DisasterDeclarationsSummaries`
- The HTML data-dictionary page linked from that record, `https://www.fema.gov/openfema-data-page/Disaster-Declarations-Summaries-v2`, returned 403. The labels below are from the catalog `description` field, not from that page.

The opened description says the file “lists all official FEMA Disaster Declarations, beginning with the first disaster declaration in 1953 and features all three disaster declaration types: major disaster, emergency, and fire management assistance.” It then gives the numbering:

- 0001–1999 Major Disaster Declaration
- 2000–2999 Fire Management
- 3000–3999 Emergency Declaration (Special Emergency)
- 4000–4999 Major Disaster Declaration
- 5000–5999 Fire Management

It says fire-management records “are considered partial due to historical nature of the dataset,” and that the file is “raw, unedited data” from NEMIS “subject to a small percentage of human error.”

A full read of the version-2 service on 2026-11-15 (`rundate` 2026-11-15T12:41:41.319Z) returned 70,599 rows, the same count as `recordCount`, and 5,286 distinct `disasterNumber` values. Each number was counted once. Every number fell in one of those five blocks, and the stored `declarationType` matched the block with no exceptions:

| declarationType | Number blocks | Distinct disaster numbers |
| --- | --- | ---: |
| DR | 0001–1999 and 4000–4999 | 2,948 (1,992 and 956) |
| EM | 3000–3999 | 660 |
| FM | 2000–2999 and 5000–5999 | 1,678 (998 and 680) |

The catalog text does not contain the sentence “DR means major disaster.” The correspondence is the partition of this extract against the ranges printed in the description.

A second query, `declarationDate` from 2022-01-01 through 2025-12-31 (`rundate` 2026-11-15T12:41:55.005Z), returned 5,827 area rows and 505 distinct disaster numbers. The year is the calendar year of `declarationDate`.

| Year | DR | EM | FM | Distinct numbers |
| --- | ---: | ---: | ---: | ---: |
| 2022 | 47 | 10 | 33 | 90 |
| 2023 | 71 | 13 | 30 | 114 |
| 2024 | 100 | 20 | 62 | 182 |
| 2025 | 45 | 7 | 67 | 119 |

## Adversarial check

These are declaration decisions, not the chance a person is in a flood, fire, or storm. Counting area rows instead of disaster numbers would count counties. The description itself says fire-management records are partial and that manual entry can be wrong. See [[federally-declared-disasters]].
