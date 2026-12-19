# ViSER unintentional injury rates by race

Status: KEEP for the 12-month age-adjusted rates below. NCHS open data, queried. Not deposited in `raw/`. These rates are not crude, and they are not split by sex.

- Dataset: “Vital Statistics Early Release,” Socrata id `uy5v-d493`
- Page: https://data.cdc.gov/National-Center-for-Health-Statistics/Vital-Statistics-Early-Release/uy5v-d493
- API: `https://data.cdc.gov/resource/uy5v-d493.json`
- Query: `indicator='Unintentional injuries' AND time_period='12-month period' AND year_and_month in ('202312','202412','202512')`
- Dashboard: https://www.cdc.gov/nchs/nvss/vsrr/viser.html
- Methods: https://www.cdc.gov/nchs/nvss/vsrr/viser/technical_notes.htm, last reviewed November 10, 2026. Definitions tab and Other Data Notes tab opened.
- Citation on the dashboard: National Center for Health Statistics, Vital Statistics Early Release, National Vital Statistics System, Vital Statistics Rapid Release Program, 2026. DOI https://dx.doi.org/10.15620/cdc/20250305023
- Publisher: [[national-center-for-health-statistics]]
- File date: data last updated November 18, 2026
- Codes: unintentional injury, ICD-10 V01–X59 and Y85–Y86, the same range as [[nvsr-deaths-final-data-2023]]

The notes say death rates on this dashboard are per 100,000 estimated population and were computed by the direct method, applying age-specific rates to the year-2000 U.S. standard population. They call an age-adjusted rate a relative index, not the risk that a person dies. A 12-month ending rate counts deaths in the 12 months ending in the named month. Ending in December is the calendar year. A 1-month rate is annualized, multiplied by 12, and is not the row kept here.

The notes say the dashboard mixes provisional and final data. Provisional estimates can be incomplete, especially for recent months and for external causes. The 2023 race cells in this file, other than the multiple-race row, are the same numbers as Table 10 of [[nvsr-deaths-final-data-2023]]. The 2024 all-races cell is the 53.3 in [[nchs-data-brief-548]]. Those matches are what ties the 2024 race rows to the final national rate. The notes do not say the race rows were adjusted for death-certificate misclassification. Table 10 was not.

The file has no sex column. `natality_topic` on these rows is “Overall.” It prints no death counts.

## 12 months ending December, age-adjusted, deaths per 100,000

| Group, as the file labels it | 2023 | 2024 | 2025 |
| --- | ---: | ---: | ---: |
| All races and origins | 62.3 | 53.3 | 48.8 |
| American Indian or Alaska Native, Non-Hispanic | 127.2 | 109.6 | 112.1 |
| Asian, Non-Hispanic | 19.2 | 18.1 | 17.3 |
| Black, Non-Hispanic | 80.7 | 64.8 | 59.9 |
| Hispanic | 49 | 41.7 | 38 |
| More than one race, Non-Hispanic | 38.9 | 32.9 | 19.1 |
| Native Hawaiian or Other Pacific Islander, Non-Hispanic | 54.4 | 45.6 | 46.8 |
| White, Non-Hispanic | 65 | 56.1 | 51.9 |

A query for American Indian or Alaska Native non-Hispanic people in December 2024, without the 12-month filter, also returns a 1-month row of 108.2. The notes say a one-month rate is annualized. It is not the 109.6.

The `significant` field on every one of these rows is “Significance not tested.” The 2023 cells for the six groups that Table 10 prints are that table’s cells. Hispanic is 49 here and 49.0 there. Table 10 does not print a multiple-race row. This file does: 38.9 in 2023. The 2024 and 2025 columns are the new cells. The 2025 column is a provisional window. No final 2025 unintentional-injury report was opened. The notes’ warning about incomplete external-cause counts applies to that later window in a way it does not apply to the 2024 total, which already matches the final brief.

See [[crime-and-injury]].
