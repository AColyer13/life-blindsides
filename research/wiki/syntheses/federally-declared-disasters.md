# Federally declared disasters

The topic list includes a natural disaster. It was not one of the eight numbered brief questions. The opened count is of federal decisions, not of people harmed.

[[openfema-declaration-type-codes]]. OpenFEMA catalog record `openfema-47`, description opened 2026-11-15, and the version-2 `DisasterDeclarationsSummaries` service. The full extract returned 70,599 rows and 5,286 distinct disaster numbers (`rundate` 2026-11-15T12:41:41.319Z). The catalog description names three declaration types and assigns number blocks: 0001–1999 and 4000–4999 major disaster, 2000–2999 and 5000–5999 fire management, 3000–3999 emergency. Every distinct number in the extract fell in the block that matches its stored code: DR 2,948, EM 660, FM 1,678. No exceptions.

Distinct disaster numbers by calendar year of `declarationDate` (`rundate` 2026-11-15T12:41:55.005Z):

| Year | DR | EM | FM | Total |
| --- | ---: | ---: | ---: | ---: |
| 2022 | 47 | 10 | 33 | 90 |
| 2023 | 71 | 13 | 30 | 114 |
| 2024 | 100 | 20 | 62 | 182 |
| 2025 | 45 | 7 | 67 | 119 |

The HTML dictionary page returned 403. There is no opened sentence that says “DR means major disaster.” The labels above are the catalog’s names for those number blocks, and the codes are what the records store.

## Adversarial check

A declaration is a decision on a request. An incident with no request is missing. The catalog says fire-management records are partial and that the file can contain entry error. Several counties can share one number.

## Gate tally

KEEP: 2. The catalog’s number-block labels, confirmed by a complete extract with no code sitting in the wrong block. The distinct-disaster counts for declaration dates in 2022 through 2025.

CONTESTED: 0.

DROP: 1. Any dollar total for these declarations. The query did not request financial fields, and the catalog says the financial information in this dataset is not the official financial system.

## Next leads

A household survey that reports the share of people whose home was damaged, whether or not the event was declared.
