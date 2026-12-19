# ACS 2025 sex by age by disability status, table B18101

Status: KEEP for the counts and margins printed below. Official Census detailed table, opened. Not deposited in `raw/`. An empty `raw/` does not block the KEEP. These are counts of people who report a difficulty. The file prints no percent. It is not the Social Security probability of disability before normal retirement age in [[ssa-actuarial-note-2026-6]]. The same survey’s percent table, which does not cross sex with age, is [[acs-s1810-disability-2025]].

- Publisher: [[us-census-bureau]]
- Vintage: ACS 1-Year Estimates Detailed Tables, 2025. Geography: United States. The data file’s name cell is United States, and its geography id is `0100000US`.
- Table: B18101, Sex by Age by Disability Status. Object id `ACSDT1Y2025.B18101`.
- Data file: https://data.census.gov/api/access/data/table?g=010XX00US&id=ACSDT1Y2025.B18101
- Variable labels: https://api.census.gov/data/2025/acs/acs1/groups/B18101.json — variable `B18101_004E` is labeled “Estimate!!Total:!!Male:!!Under 5 years:!!With a disability,” concept “Sex by Age by Disability Status,” universe “Civilian noninstitutionalized population.” The other rows use the same concept and universe.
- Table page: https://data.census.gov/table/ACSDT1Y2025.B18101?g=010XX00US
- Definitions of the six difficulties: [[acs-s1810-disability-2025]], from the 2025 ACS Subject Definitions, pages 70–73.

The column the file labels “Margin of Error” is printed beside each estimate. This page does not rename that column as a 90 percent margin. The note file for this table was not opened. No annotation flag was set on any estimate or margin in the opened file.

## Counts

Each age row’s “with a disability” count and “no disability” count add to that row’s population. The six male age populations add to the male total. The six female age populations add to the female total. Those two totals add to the United States total. The twelve “with a disability” counts add to 22,413,893 men, 23,857,562 women, and 46,271,455 people. Those three sums are the counts [[acs-s1810-disability-2025]] prints. The age-band sums, men plus women, are the age counts that table prints: 128,652 under 5, 3,685,461 at 5 to 17, 6,552,331 at 18 to 34, 15,538,349 at 35 to 64, 8,488,369 at 65 to 74, and 11,878,293 at 75 and over. This file does not print those both-sex rows. It also does not print an 18-to-64 row.

| Row | Population | Margin | With a disability | Margin | No disability | Margin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Total | 336,838,154 | 21,198 | — | — | — | — |
| Male | 164,205,369 | 44,952 | — | — | — | — |
| Male, under 5 years | 9,316,206 | 27,027 | 66,607 | 6,521 | 9,249,599 | 26,827 |
| Male, 5 to 17 years | 27,326,898 | 34,375 | 2,278,944 | 38,215 | 25,047,954 | 50,849 |
| Male, 18 to 34 years | 38,220,782 | 36,912 | 3,389,891 | 37,019 | 34,830,891 | 50,395 |
| Male, 35 to 64 years | 60,849,499 | 49,825 | 7,534,481 | 57,897 | 53,315,018 | 75,333 |
| Male, 65 to 74 years | 16,951,081 | 19,080 | 4,073,528 | 32,387 | 12,877,553 | 39,685 |
| Male, 75 years and over | 11,540,903 | 16,374 | 5,070,442 | 29,737 | 6,470,461 | 30,466 |
| Female | 172,632,785 | 42,056 | — | — | — | — |
| Female, under 5 years | 8,886,188 | 24,309 | 62,045 | 6,196 | 8,824,143 | 25,164 |
| Female, 5 to 17 years | 26,073,866 | 32,402 | 1,406,517 | 28,272 | 24,667,349 | 43,378 |
| Female, 18 to 34 years | 38,226,159 | 34,205 | 3,162,440 | 39,253 | 35,063,719 | 49,888 |
| Female, 35 to 64 years | 64,599,240 | 36,509 | 8,003,868 | 52,758 | 56,595,372 | 68,265 |
| Female, 65 to 74 years | 19,495,392 | 20,408 | 4,414,841 | 34,702 | 15,080,551 | 41,254 |
| Female, 75 years and over | 15,351,940 | 19,364 | 6,807,851 | 36,673 | 8,544,089 | 38,212 |

The male and female total rows have no “with a disability” cell of their own. The sums above are this page’s addition of the age cells, and they match the sex counts in S1810. There is no race row. The race-by-age counts, which drop sex and use coarser ages, are [[acs-b18101-race-age-disability-2025]].

## Adversarial check

The count a reader will set against the all-ages sex percents is the 18-to-34 pair. Men in that band with a disability number 3,389,891 (margin 37,019), on a population of 38,220,782 (margin 36,912). Women number 3,162,440 (margin 39,253), on a population of 38,226,159 (margin 34,205). The two bases are the same size in the millions. The male with-disability count is the larger of the two counts. The file does not print a percent for either cell, and it does not print a test of the gap. [[acs-s1810-disability-2025]] prints 13.6 percent for men and 13.8 percent for women at all ages. Those percents are not these rows.

At 75 and over the count order runs the other way: 6,807,851 women (margin 36,673) and 5,070,442 men (margin 29,737). The female population in that band is 15,351,940 and the male population is 11,540,903, so the larger female count sits on a larger base. The file does not say which share is larger. Neither cell is [[ssa-actuarial-note-2026-6]]’s 0.232 for men or 0.239 for women. Those are a projection, under the Social Security standard, for an insured worker who turns 20 in 2026.

## Drops

- A percent divided from any count in this file. The table does not print one.
- Reading 3,389,891 or 3,162,440 as 13.6 percent or 13.8 percent. Those percents are the all-ages cells in S1810.
- A both-sex age row, or an ages-18-to-64 row. This file does not print them. Adding 18 to 34 to 35 to 64 would make a row the table does not contain.
- A test that the 18-to-34 gap, or any other sex gap, is significant. No test is printed.
- A race-by-age count from this file. It has no race row. SUPERSEDED 2026-12-16 for the coarser race-by-age counts in [[acs-b18101-race-age-disability-2025]]. Those tables are not a sex split of this file.
- Reading any of these counts as the SSA probability before age 67, as an incidence, or as a lifetime risk.
- Any rate from SSA Actuarial Study 130. That PDF was not opened in this cycle.
