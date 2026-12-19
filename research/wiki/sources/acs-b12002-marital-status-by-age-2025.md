# ACS 2025 marital status by age, table B12002

Status: KEEP for the widowed counts printed below. Tier-1 Census detailed table, opened as the data.census.gov data file, with the table metadata. Not deposited in `raw/`. This is the count table behind the age rows of [[acs-s1201-marital-status-2025]]. S1201 prints percents. This table prints counts. The 2024 B12002 view that did not show widowed cells stays dropped on [[widowhood-by-age-and-sex]].

- Publisher: [[us-census-bureau]]
- Table: B12002, Sex by Marital Status by Age for the Population 15 Years and Over. Table ID ACSDT1Y2025.B12002. ACS 1-Year Estimates Detailed Tables, vintage 2025.
- URL: https://data.census.gov/table/ACSDT1Y2025.B12002?g=010XX00US
- Data file opened with the table: https://data.census.gov/api/access/data/table?g=010XX00US&id=ACSDT1Y2025.B12002
- Notes opened with the table: https://data.census.gov/api/search/metadata/table?g=010XX00US&id=ACSDT1Y2025.B12002
- Source line in the notes: U.S. Census Bureau, 2025 American Community Survey, 1-Year Estimates. The suggested citation names Table B12002, 2025, and prints an access date of December 1, 2026. That date is not a release date.
- Universe, from the notes: Population 15 years and over.
- Geography on the data file: United States, GEO_ID 0100000US.
- The notes say the margin of error is the 90 percent margin of error. The cells are estimates, not percents. The row label is Widowed, under Male and under Female. [[acs-2025-subject-definitions-marital]], page 116, defines that label as widows and widowers who have not remarried, at the time of interview.

The population total on this table is 283,135,262 (margin 49,030). Male is 137,700,492 (margin 42,505). Female is 145,434,770 (margin 35,504). Those three cells, and their margins, are the same cells as the S1201 population column.

## Currently widowed, by sex and age

The age cells under each sex’s Widowed row add to that sex’s Widowed total. Male ages add to 3,640,769. Female ages add to 11,958,325.

| Age | Men widowed | Men margin | Women widowed | Women margin |
| --- | ---: | ---: | ---: | ---: |
| 15 to 17 years | 1,416 | 901 | 733 | 616 |
| 18 and 19 years | 1,215 | 580 | 320 | 234 |
| 20 to 24 years | 6,801 | 2,059 | 4,890 | 1,421 |
| 25 to 29 years | 7,293 | 1,904 | 11,471 | 2,344 |
| 30 to 34 years | 14,521 | 3,035 | 30,730 | 4,006 |
| 35 to 39 years | 26,293 | 3,073 | 73,514 | 6,467 |
| 40 to 44 years | 40,476 | 5,388 | 116,380 | 7,073 |
| 45 to 49 years | 65,417 | 5,187 | 180,714 | 8,271 |
| 50 to 54 years | 103,716 | 6,810 | 282,174 | 10,842 |
| 55 to 59 years | 159,517 | 7,430 | 483,140 | 15,342 |
| 60 to 64 years | 284,704 | 10,575 | 866,282 | 19,208 |
| 65 to 74 years | 1,031,088 | 21,024 | 3,195,904 | 29,803 |
| 75 to 84 years | 1,152,202 | 19,213 | 4,011,490 | 31,922 |
| 85 years and over | 746,110 | 13,420 | 2,700,583 | 28,985 |
| All ages 15 and over | 3,640,769 | 38,689 | 11,958,325 | 57,649 |

The table does not print a both-sexes widowed row, a 65-and-over widowed row, or a percent. The 15-to-17 and 18-and-19 margins are large beside the estimates. The variable codes for the all-ages rows are B12002_065E and B12002_158E. The 85-and-over codes are B12002_079E and B12002_172E.

This table has no race rows. The race shells are [[acs-b12002-race-sex-marital-status-2025]]. People widowed in the last 12 months, including people who are no longer in the Widowed row, are [[acs-b12502-widowed-last-year-2025]].

## Adversarial check

The cell a reader will set beside S1201’s 27.8 percent is 2,700,583 women at 85 and over. It is a count of women whose marital status at the interview was widowed. The margin is 28,985. It is not a percent. S1201’s 27.8 percent is every woman 65 and over, and this table’s 65-to-74 and 75-to-84 counts are separate rows. It is not [[census-cps-asec-2023-marital-status]]’s 66.3 percent of women at 85 and over. That cell is the 2023 CPS. It is not the 1,102,425 women in [[acs-b12502-widowed-last-year-2025]]. That row is a past-12-months answer, at all ages 15 and over.

## Drops

- A percent formed by dividing any count above by an age or sex total. This table does not print that percent.
- A both-sexes widowed total, or a 65-and-over widowed total. Neither is a row.
- Reading 2,700,583 or 746,110 as the 27.8 percent, or as the CPS 66.3 percent.
- Reading 1,416 or 320 as a stable share. The margins are 901 and 234.
- A race split. This shell has none.

See [[widowhood-by-age-and-sex]].
