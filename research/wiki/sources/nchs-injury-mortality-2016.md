# Injury mortality by sex and race, 2016

Status: KEEP for the 2016 cells below. NCHS open data, queried. Not deposited in `raw/`.

- Dataset: “NCHS - Injury Mortality: United States,” Socrata id `vc9m-u7tv`
- Page: https://data.cdc.gov/National-Center-for-Health-Statistics/NCHS-Injury-Mortality-United-States/vc9m-u7tv
- API: `https://data.cdc.gov/resource/vc9m-u7tv.json`
- Query: `year='2016' AND age_group_years='All Ages' AND injury_mechanism='All Mechanisms' AND injury_intent='Unintentional'`
- The file’s maximum year, from `max(year)`, is 2016. It does not contain 2023.

Age-adjusted unintentional injury death rates per 100,000, as the API returned them, with the death counts.

| Sex | Race category in the file | Deaths | Age-adjusted rate |
| --- | --- | ---: | ---: |
| Both sexes | All races | 161,374 | 47.407709 |
| Both sexes | Hispanic | 15,711 | 31.378243 |
| Both sexes | Non-Hispanic black | 18,089 | 44.187441 |
| Both sexes | Non-Hispanic white | 121,641 | 53.920654 |
| Female | All races | 57,510 | 30.773524 |
| Female | Hispanic | 4,201 | 17.253819 |
| Female | Non-Hispanic black | 5,636 | 25.753109 |
| Female | Non-Hispanic white | 45,608 | 35.951785 |
| Male | All races | 103,864 | 64.998494 |
| Male | Hispanic | 11,510 | 45.874065 |
| Male | Non-Hispanic black | 12,453 | 65.970876 |
| Male | Non-Hispanic white | 76,033 | 72.528845 |

The file’s race list for this table is only those four categories. It does not print Asian, American Indian, or Native Hawaiian rows in the values returned for this field.

## Adversarial check

This is 2016, not 2023. [[nchs-data-brief-526]] puts the 2023 age-adjusted unintentional injury death rate at 62.3. The two figures are not a printed trend, and the later brief uses single-race categories for 2021–2023. See [[crime-and-injury]].
