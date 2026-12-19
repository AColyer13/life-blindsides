# VSRR quarterly provisional mortality, unintentional injury by sex

Status: KEEP for the national rates below. Tier-1 NCHS table, queried from the open file. Not deposited in `raw/`. No race column.

- Publisher: [[national-center-for-health-statistics]], Vital Statistics Rapid Release
- Dataset: “NCHS - VSRR Quarterly provisional estimates for selected indicators of mortality,” Socrata id `489q-934x`
- Page: https://data.cdc.gov/National-Center-for-Health-Statistics/NCHS-VSRR-Quarterly-provisional-estimates-for-select/489q-934x
- API: `https://data.cdc.gov/resource/489q-934x.json`
- Query: `cause_of_death='Unintentional injuries' AND time_period='12 months ending with quarter' AND year_and_quarter in ('2023 Q4','2024 Q4','2025 Q2','2025 Q3')`
- Citation printed in the file metadata: Ahmad FB, Cisewski JA. Quarterly provisional estimates for selected indicators of mortality. DOI https://dx.doi.org/10.15620/cdc/20250305012
- Method pages opened: https://www.cdc.gov/nchs/nvss/vsrr/mortality.htm and https://www.cdc.gov/nchs/nvss/vsrr/mortality-technical-notes.htm, both marked archived on November 18, 2026. The notes say the linked datasets will no longer be updated. The release text says the estimates use death records processed as of April 19, 2026, and that no imputation was needed.

## What the rate is

Residents of the 50 states and the District of Columbia. Deaths per 100,000. A 12-month period ending with the fourth quarter is the calendar year. The notes say a 12-month period ending with the second quarter of 2025 runs from July 1, 2024, through June 30, 2025. Age-adjusted rates use the direct method and the year-2000 standard population. The notes call an age-adjusted rate a relative index, not the risk that a person dies. Twelve-month rates use the population estimate at the midpoint of the period. Rates for 2025 use vintage 2024 population estimates. The notes say changes in rates between years partly reflect differences between vintages. They do not say how much of any change that is.

The technical notes do not print an ICD-10 range for the row labeled “Unintentional injuries.” The 2023 crude cells in this file match Table 1 of [[nvsr-leading-causes-2023]], which defines accidents (unintentional injuries) as V01–X59 and Y85–Y86. That match is the locator for the cause. It is not a code list printed on the VSRR page.

The file has sex, age, and state columns. It has no race column.

## Calendar years, age-adjusted

Twelve months ending with the fourth quarter. Age-adjusted deaths per 100,000.

| Year | Overall | Female | Male |
| --- | ---: | ---: | ---: |
| 2023 | 62.3 | 38.3 | 87.1 |
| 2024 | 53.3 | 33.6 | 73.9 |

The 62.3 matches [[nchs-data-brief-526]]. The 53.3 matches [[nchs-data-brief-548]]. Those briefs do not print the sex cells.

## Calendar years, crude

Same rows, rate type Crude. Deaths per 100,000 in the group. Not age-adjusted.

| Year | Overall | Female | Male |
| --- | ---: | ---: | ---: |
| 2023 | 66.5 | 43.8 | 89.7 |
| 2024 | 58.1 | 39.4 | 77.1 |

The 2023 crude sex rates match [[nvsr-leading-causes-2023]] to the printed decimal. The 2024 crude rates are not in Data Brief 548.

Crude 2024 by the file’s age bands, both sexes: 8.4 at ages 1–4, 3.7 at 5–14, 26.1 at 15–24, 49.6 at 25–34, 64 at 35–44, 61.9 at 45–54, 68.7 at 55–64, 66.3 at 65–74, 125.3 at 75–84, and 435 at 85 and older. The 2023 crude row in the same query repeats the leading-causes bands that use the same ages: 8.6 at 1–4, 66.2 at 25–34, 81.5 at 35–44, 75.5 at 45–54, 80.5 at 55–64, 68.9 at 65–74, 124.6 at 75–84, and 436.4 at 85 and older. The file’s 5–14 and 15–24 bands are wider than the leading-causes age cuts, so those two 2023 cells are not a second copy of a row already kept.

## A window that is not a calendar year

Twelve months ending 2025 Q2, age-adjusted: 50.6 overall, 32.3 female, 69.7 male. That window ends June 30, 2025. The same query returns no overall, female, or male rate for twelve months ending 2025 Q3. The release page says unintentional-injury estimates are held for a longer lag, and rates through the second quarter of 2025 are the ones presented for this cause.

The notes say 12-month estimates for unintentional injury are expected to be less than 0.5 percent below the true rate, and that these provisional estimates are rarely higher than the true rate. They say timeliness is similar by sex for all deaths and most causes. The only sex lag they quantify is for suicide, not for this row.

## Adversarial check

The new claim is the sex split on the age-adjusted row, men 73.9 and women 33.6 in 2024, and men 87.1 and women 38.3 in 2023. The check is the crude row of the same file. For 2023 that row is 89.7 and 43.8, the same two numbers as the final leading-causes table, so the sex columns are not a different cause and are not swapped. The age-adjusted female rate is 38.3 in 2023 and 33.6 in 2024. Those are not the crude female rates, 43.8 and 39.4. The file still has no race split. See [[crime-and-injury]].
