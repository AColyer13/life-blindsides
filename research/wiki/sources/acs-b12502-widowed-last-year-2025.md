# ACS 2025 marriages ending in widowhood, table B12502

Status: KEEP for the past-12-months counts printed below. Tier-1 Census detailed table, opened as the data.census.gov data file and the table metadata. Not deposited in `raw/`. This is an incidence count. It is not the current widowed stock in [[acs-b12002-marital-status-by-age-2025]].

- Publisher: [[us-census-bureau]]
- Table: B12502, Marriages Ending in Widowhood in the Last Year by Sex by Marital Status for the Population 15 Years and Over. Table ID ACSDT1Y2025.B12502.
- URL: https://data.census.gov/table/ACSDT1Y2025.B12502?g=010XX00US
- Data file: https://data.census.gov/api/access/data/table?g=010XX00US&id=ACSDT1Y2025.B12502
- Notes: https://data.census.gov/api/search/metadata/table?g=010XX00US&id=ACSDT1Y2025.B12502
- Universe, from the notes: Population 15 years and over. Geography: United States.
- Source line: U.S. Census Bureau, 2025 American Community Survey, 1-Year Estimates. The suggested citation prints an access date of December 1, 2026. That date is not a release date.
- The notes say the margin is the 90 percent margin of error.

The data-specific note says widowhood estimates may vary from NCHS mortality data because the methods differ. NCHS uses the marital status on the death certificate. The ACS asks people whether they were widowed in the last 12 months. The note says to use caution when comparing the two. [[acs-2025-subject-definitions-marital]], page 117, says the past-12-months question is asked of people who were ever married, including people now married, widowed, separated, or divorced. Page 118 says rates from those questions are not directly comparable to NCHS vital statistics.

## The rows

The population total is 283,135,262 (margin 49,030), the same total as B12002 and S1201. Male is 137,700,492 (margin 42,505). Female is 145,434,770 (margin 35,504).

Under each sex, the shell splits Never married and Ever married, and then splits Ever married into Widowed last year and Not widowed last year. Male never married plus male ever married equals the male total: 52,123,104 and 85,577,388. Female never married plus female ever married equals the female total: 46,524,134 and 98,910,636.

Widowed last year is a child of Ever married.

| Group | Widowed last year | Margin | Ever married, the parent row |
| --- | ---: | ---: | ---: |
| Male | 512,790 | 13,010 | 85,577,388 |
| Female | 1,102,425 | 20,627 | 98,910,636 |

The variable codes are B12502_005E and B12502_010E. Male widowed last year plus male not widowed last year equals the male ever-married row: 512,790 and 85,064,598. Female: 1,102,425 and 97,808,211.

The table does not print a both-sexes widowed-last-year row. It does not print age or race. It does not print a current marital status inside the Widowed last year row. The current stock of people whose status is widowed is a different table: 3,640,769 men and 11,958,325 women in [[acs-b12002-marital-status-by-age-2025]].

[[cohen-2023-marriage-metabolism]] builds a life table from earlier ACS past-12-months rates. Its 2021 cells are 0.61 events per woman and 0.27 per man. This table is the 2025 count, not that life table, and it does not print a rate per 1,000.

## Adversarial check

The cell a reader will treat as the year’s new widows is 1,102,425. It is women 15 and over who were ever married and who reported being widowed in the last 12 months. The margin is 20,627. It is not the 11,958,325 women currently widowed. A woman who was widowed and remarried before the interview can still be in the history count, because the question is asked of people who are ever married, and this row is not restricted to the current Widowed status. It is not an NCHS count of deaths of married men. The table note says the two series differ. It is not [[cohen-2023-marriage-metabolism]]’s 0.61. Dividing 1,102,425 by the female population would be a rate this table does not print.

## Drops

- A both-sexes count of people widowed last year. The table does not print that sum.
- A rate per 1,000. The table prints counts.
- Reading 1,102,425 or 512,790 as the current widowed stock.
- An age split or a race split. This shell has neither.
- Reading the count as an NCHS death count. The note says not to treat them as the same series.

See [[widowhood-by-age-and-sex]].
