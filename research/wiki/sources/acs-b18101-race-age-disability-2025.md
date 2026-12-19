# ACS 2025 age by disability status by race, tables B18101A–I

Status: KEEP for the counts and margins printed below. Official Census detailed tables, opened. Not deposited in `raw/`. An empty `raw/` does not block the KEEP. These are counts of people who report a difficulty. The files print no percent. They are not the Social Security probability of disability before normal retirement age in [[ssa-actuarial-note-2026-6]]. The all-ages percents for the same race rows are [[acs-s1810-disability-2025]]. The sex-by-age counts, which have no race row, are [[acs-b18101-sex-age-disability-2025]].

- Publisher: [[us-census-bureau]]
- Vintage: ACS 1-Year Estimates Detailed Tables, 2025. Geography: United States. Each data file’s name cell is United States, and its geography id is `0100000US`.
- Tables: B18101A through B18101I. Object ids `ACSDT1Y2025.B18101A` through `ACSDT1Y2025.B18101I`.
- Data files: `https://data.census.gov/api/access/data/table?g=010XX00US&id=ACSDT1Y2025.` plus the table id. Each file prints a `dataAPIURI` of the form `https://api.census.gov/data/2025/acs/acs1?get=group(B18101B)&ucgid=0100000US`. A direct request to that API without a key returned an HTML page titled Missing Key. The counts below are the data.census.gov files.
- Variable labels: `https://api.census.gov/data/2025/acs/acs1/groups/` plus the table id, then `.json`. For B18101B, variable `B18101B_006E` is labeled “Estimate!!Total:!!18 to 64 years:!!With a disability,” concept “Age by Disability Status (Black or African American Alone),” universe “Black or African American alone civilian noninstitutionalized population.” The other tables use the same age shell and name the race or Hispanic-origin universe in the concept line.
- Notes opened for B18101B: https://data.census.gov/api/search/metadata/table?g=010XX00US&id=ACSDT1Y2025.B18101B. The metadata names the companion column Margin of Error and gives each estimate an annotation column. It does not state a confidence level. Every annotation cell in the nine opened data files was null.
- Table pages: `https://data.census.gov/table/ACSDT1Y2025.` plus the table id, with `?g=010XX00US`.
- Definitions of the six difficulties: [[acs-s1810-disability-2025]], from the 2025 ACS Subject Definitions, pages 70–73.

The shell is not the shell of B18101. These iterations drop sex. The age bands are under 18, 18 to 64, and 65 and over. B18101’s 18 to 34 and 35 to 64 are one band here. Its 65 to 74 and 75 and over are one band here.

In each age band, the with-a-disability count and the no-disability count add to that band’s population. The three age populations add to the table total. The files do not print a with-a-disability total. Adding the three with-a-disability cells reproduces the all-ages with-a-disability count in S1810 for that row. Adding the seven race-alone populations, tables A through G, reproduces B18101’s United States total of 336,838,154. Hispanic origin overlaps race. White alone, not Hispanic or Latino, sits inside White alone. Neither of those two tables is in the A-through-G sum.

## Counts

| Table | Group | Total population | Margin |
| --- | --- | ---: | ---: |
| B18101A | White alone | 198,519,344 | 166,653 |
| B18101B | Black or African American alone | 40,055,512 | 109,241 |
| B18101C | American Indian and Alaska Native alone | 3,778,466 | 57,926 |
| B18101D | Asian alone | 22,305,589 | 57,155 |
| B18101E | Native Hawaiian and Other Pacific Islander alone | 716,310 | 24,223 |
| B18101F | Some other race alone | 25,335,538 | 183,071 |
| B18101G | Two or more races | 46,127,395 | 210,734 |
| B18101H | White alone, not Hispanic or Latino | 185,386,185 | 66,348 |
| B18101I | Hispanic or Latino | 69,149,601 | 16,413 |

Ages 18 to 64. This is the band S1810 does not print for any disability.

| Group | Population | Margin | With a disability | Margin | No disability | Margin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| White alone | 115,841,541 | 106,564 | 12,877,576 | 73,900 | 102,963,965 | 127,952 |
| Black or African American alone | 24,587,338 | 62,762 | 3,417,725 | 48,309 | 21,169,613 | 74,395 |
| American Indian and Alaska Native alone | 2,415,492 | 39,094 | 364,899 | 13,432 | 2,050,593 | 39,664 |
| Asian alone | 14,985,662 | 39,847 | 801,611 | 18,824 | 14,184,051 | 45,620 |
| Native Hawaiian and Other Pacific Islander alone | 454,195 | 15,169 | 54,087 | 4,656 | 400,108 | 14,738 |
| Some other race alone | 16,602,789 | 117,493 | 1,570,660 | 31,378 | 15,032,129 | 117,849 |
| Two or more races | 27,008,663 | 136,919 | 3,004,122 | 42,843 | 24,004,541 | 130,027 |
| White alone, not Hispanic or Latino | 107,849,842 | 47,398 | 12,035,129 | 71,468 | 95,814,713 | 90,486 |
| Hispanic or Latino | 43,232,769 | 23,916 | 4,213,833 | 45,437 | 39,018,936 | 49,396 |

Under 18.

| Group | Population | Margin | With a disability | Margin | No disability | Margin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| White alone | 36,255,268 | 68,938 | 1,810,265 | 34,858 | 34,445,003 | 72,828 |
| Black or African American alone | 9,405,711 | 59,572 | 623,016 | 24,174 | 8,782,695 | 63,691 |
| American Indian and Alaska Native alone | 895,833 | 26,107 | 60,115 | 6,360 | 835,718 | 25,579 |
| Asian alone | 4,017,933 | 29,893 | 126,770 | 7,979 | 3,891,163 | 30,028 |
| Native Hawaiian and Other Pacific Islander alone | 186,984 | 12,351 | 11,323 | 3,319 | 175,661 | 11,342 |
| Some other race alone | 6,449,285 | 78,858 | 362,289 | 14,639 | 6,086,996 | 74,629 |
| Two or more races | 14,392,144 | 96,707 | 820,335 | 25,318 | 13,571,809 | 91,545 |
| White alone, not Hispanic or Latino | 32,191,043 | 29,085 | 1,581,570 | 30,504 | 30,609,473 | 43,641 |
| Hispanic or Latino | 19,499,349 | 17,195 | 1,092,081 | 27,270 | 18,407,268 | 31,568 |

65 and over.

| Group | Population | Margin | With a disability | Margin | No disability | Margin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| White alone | 46,422,535 | 26,820 | 14,387,303 | 59,922 | 32,035,232 | 63,636 |
| Black or African American alone | 6,062,463 | 21,813 | 2,235,401 | 27,013 | 3,827,062 | 31,208 |
| American Indian and Alaska Native alone | 467,141 | 13,376 | 207,076 | 8,681 | 260,065 | 10,571 |
| Asian alone | 3,301,994 | 14,836 | 959,868 | 18,157 | 2,342,126 | 20,762 |
| Native Hawaiian and Other Pacific Islander alone | 75,131 | 3,674 | 28,005 | 2,678 | 47,126 | 3,707 |
| Some other race alone | 2,283,464 | 29,064 | 821,021 | 17,263 | 1,462,443 | 24,347 |
| Two or more races | 4,726,588 | 37,868 | 1,727,988 | 28,070 | 2,998,600 | 35,208 |
| White alone, not Hispanic or Latino | 45,345,300 | 18,820 | 13,990,490 | 57,985 | 31,354,810 | 58,669 |
| Hispanic or Latino | 6,417,483 | 18,951 | 2,330,303 | 26,725 | 4,087,180 | 29,214 |

## Adversarial check

The count a reader will set against the all-ages Black percent is the 18-to-64 cell in B18101B: 3,417,725 people (margin 48,309) on a population of 24,587,338 (margin 62,762).

That cell is not the 15.7 percent in [[acs-s1810-disability-2025]]. That percent is all ages. The three Black with-a-disability cells add to 6,276,142, which is the all-ages count beside 15.7 percent. This file does not print that sum, and it does not print 15.7. The 3,417,725 is one of the three cells.

It is not [[acs-b18101-sex-age-disability-2025]]’s 3,389,891. That count is men of every race at ages 18 to 34. The two numbers are close. They are not the same cell. Adding the seven race-alone with-a-disability counts at ages 18 to 64 gives 22,090,680. Adding B18101’s 18-to-34 and 35-to-64 with-a-disability counts for men and for women gives the same 22,090,680. The race tables collapse those two bands and both sexes. They do not print the national sum.

It is not the Asian alone cell in the same band, 801,611 (margin 18,824) on 14,985,662. It is not the 65-and-over Black cell, 2,235,401 on 6,062,463. It is not [[ssa-actuarial-note-2026-6]]’s 0.232 for men or 0.239 for women. Those cells are a projection, under the Social Security standard, for an insured worker who turns 20 in 2026. The Native Hawaiian and Other Pacific Islander cell, 54,087, has a margin of 4,656. The file still prints it. No table prints a test of any race gap.

## Drops

- A percent divided from any count in these files. The tables do not print one.
- Reading 3,417,725 as 15.7 percent, or 801,611 as 8.5 percent, or 12,035,129 as 14.9 percent, or 4,213,833 as 11.0 percent. Those percents are the all-ages cells in S1810.
- Reading 3,417,725 as 3,389,891 men at ages 18 to 34.
- A sex split. These files have no sex row.
- An ages-18-to-34 row, or an ages-35-to-64 row, inside a race. The iteration collapses them.
- A 65-to-74 row, or a 75-and-over row, inside a race. The iteration collapses them.
- Adding Hispanic or Latino to the race-alone rows, or adding White alone, not Hispanic or Latino, on top of White alone.
- A with-a-disability total. The files do not print one. The three-cell sums above are this page’s addition, and they match S1810.
- A test that any race gap is significant. No test is printed.
- Reading any of these counts as the SSA probability before age 67, as an incidence, or as a lifetime risk.
- Any rate from SSA Actuarial Study 130. That PDF was not opened in this cycle.
