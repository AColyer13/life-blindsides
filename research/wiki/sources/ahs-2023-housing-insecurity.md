# AHS 2023 housing insecurity, eviction and foreclosure

Status: KEEP. Census table of American Housing Survey estimates, opened. Not deposited in `raw/`.

- File: “AHS 2023 Table Specifications and PUF Estimates for User Verification,” sheet Housing Insecurity, Table S-18-AO, “Housing Insecurity—All Occupied Units”
- URL: https://www2.census.gov/programs-surveys/ahs/2023/AHS%202023%20Table%20Specifications%20and%20PUF%20Estimates%20for%20User%20Verification.xlsx
- Publisher: [[us-census-bureau]], American Housing Survey, with the questionnaire issued for the U.S. Department of Housing and Urban Development
- Header on the sheet: estimates and margins of error are in thousands of housing units. The margin of error is a 90 percent confidence interval. Weighting is consistent with Census 2020. Column E is the Table Creator estimate.

Renter-occupied units, full sample, row Total: 46,378 thousand, margin of error 613 thousand. Tenure codes 2 and 3.

The eviction block is footnoted. Footnote 1: figures do not add to the total because the total uses the full sample and the other estimates use only half the sample. The sheet does not print a percentage.

Threatened with eviction in the last 12 months, renter-occupied units:

| Response | Thousands of units | 90% margin of error |
| --- | ---: | ---: |
| Yes | 1,551 | 192 |
| No | 43,478 | 903 |
| Not reported | 1,598 | 172 |

Of those threatened, received an eviction notice: Yes 811 thousand (margin 141), No 741 thousand (margin 131).

Likelihood of leaving the home because of eviction: very likely 451 thousand (108), somewhat likely 1,524 (189), not very likely 3,488 (277), not at all likely 39,409 (895), not reported 1,755 (176).

Households with at least one mortgage, Total: 48,692 thousand, margin 970. Received a foreclosure notice in the last 12 months: Yes 166 thousand (margin 65), No 44,695 (946), not reported 3,831 (306). Home is in foreclosure now: Yes 115 thousand (margin 50), No 44,750 (949), not reported 3,827 (305).

## Adversarial check

These are not court filings and not completed move-outs. “Threatened” is the respondent’s report, at the current home, over 12 months. The notice row is nested under the threat. The foreclosure “yes” counts, 166 and 115 thousand, have 90 percent margins of 65 and 50 thousand, so the point estimates are thin. Dividing 1,551 by 46,378 would invent a rate the sheet does not print, and footnote 1 says the two columns are not the same sample. [[fhfa-nmdb-foreclosure-stock]] is a stock of loans, not this household count. See [[eviction-foreclosure-medical-debt]].
