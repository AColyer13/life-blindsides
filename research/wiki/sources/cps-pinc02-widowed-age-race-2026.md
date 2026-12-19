# CPS 2026 personal-income table, widowed counts by age and race

Status: KEEP for the widowed counts below. Tier-1 Census table, opened as the workbooks. Not deposited in `raw/`. The sheets print counts. They do not print a percent. No percent is computed here.

- Publisher: [[us-census-bureau]]
- File: PINC-02. Marital Status — People 18 Years Old and Over by Total Money Income in 2025, Work Experience in 2025, Age, Race, Hispanic Origin, and Sex. Both sexes, total work experience. Six workbooks: 18 and over, 18 to 64, 18 to 24, 25 to 44, 45 to 64, and 65 and over.
- URLs: `https://www2.census.gov/programs-surveys/cps/tables/pinc-02/2026/pinc02_1_1_1.xlsx`, `pinc02_1_1_2.xlsx`, `pinc02_1_1_3.xlsx`, `pinc02_1_1_4.xlsx`, `pinc02_1_1_5.xlsx`, and `pinc02_1_1_6.xlsx`, in that age order, under the same directory.
- Listing page: https://www.census.gov/data/tables/time-series/demo/income-poverty/cps-pinc/pinc-02.html (page last revised August 5, 2026). The opened links sit on that page. Disclosure on the listing: DMS number P-7534374, DRB approval number CBDRB-FY26-0279. The listing says estimates have undergone additional rounding and details may not sum to totals.
- Sheet source line: U.S. Census Bureau, Current Population Survey, 2026 Annual Social and Economic Supplement. Technical documentation named on the sheet: cpsmar26.pdf.
- Unit, as row 5 states it: numbers in thousands. People 18 years old and over as of March of the year after the income year, so March 2026. A.O.I.C. means alone or in combination.

Each race block is a stacked section. The characteristic columns are total, single (never married), married (total, spouse present, spouse absent), widowed, and divorced. There is no separated column and no percent column. The income bins describe money income inside a marital status. They are not the share of a group that is widowed. On the total row, column 7 is Widowed. Many widowed cells inside an income bin are printed `(B)`. The listing defines `(B)` as a base less than 75,000. Those bin cells are not kept. The total row is the kept cell.

The cells below are widowed count of the row total. Both are in thousands.

| Group | 18 and over | 18 to 64 | 18 to 24 | 25 to 44 | 45 to 64 | 65 and over |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| All races | 15,590 of 266,500 | 2,789 of 201,300 | 31 of 30,620 | 381 of 90,920 | 2,377 of 79,720 | 12,800 of 65,210 |
| White alone or in combination | 12,550 of 205,800 | 2,127 of 152,000 | 24 of 22,920 | 283 of 67,640 | 1,819 of 61,430 | 10,430 of 53,840 |
| White alone | 12,260 of 197,900 | 2,063 of 145,000 | 24 of 21,090 | 275 of 64,280 | 1,764 of 59,620 | 10,200 of 52,880 |
| White alone, not Hispanic | 10,850 of 156,400 | 1,681 of 109,000 | 4 of 14,160 | 211 of 47,310 | 1,466 of 47,510 | 9,172 of 47,400 |
| Black alone or in combination | 2,024 of 38,140 | 479 of 31,110 | 6 of 5,490 | 77 of 14,460 | 397 of 11,160 | 1,545 of 7,039 |
| Black alone | 1,899 of 34,170 | 457 of 27,470 | 6 of 4,474 | 71 of 12,680 | 380 of 10,320 | 1,442 of 6,697 |
| Asian alone or in combination | 836 of 22,730 | 129 of 18,970 | 1 of 3,005 | 11 of 9,326 | 117 of 6,644 | 707 of 3,752 |
| Asian alone | 798 of 20,350 | 118 of 16,800 | 0 of 2,416 | 11 of 8,247 | 106 of 6,137 | 681 of 3,555 |
| Hispanic, any race | 1,781 of 50,360 | 504 of 43,740 | 20 of 8,301 | 94 of 20,900 | 390 of 14,540 | 1,277 of 6,624 |

Alone-or-in-combination overlaps alone. Hispanic overlaps the race rows. White alone includes Hispanic people who are White alone. The not-Hispanic row is the separate line. Asian alone and Asian alone or in combination both print 11 thousand widowed at ages 25 to 44. Black alone and Black alone or in combination both print 6 thousand at ages 18 to 24. The bases differ. The matching counts are not one population.

The Asian alone total at ages 18 to 24 prints 0 in the widowed column. The sheet’s unit is thousands. That cell is not the symbol `(Z)`. The income bins under it are `(B)`.

The male filenames `pinc02_2_1_1.xlsx` and `pinc02_2_1_6.xlsx`, and the female filenames `pinc02_3_1_1.xlsx`, `pinc02_3_1_4.xlsx`, and `pinc02_3_1_6.xlsx`, returned 404. These six sheets are both sexes only.

## Not the 2025 income table

[[cps-pinc02-widowed-counts-2025]] is the 2025 ASEC, income year 2024. Its ages-65-and-over all-races cell is 12,060 thousand widowed out of 61,490 thousand. This file’s cell is 12,800 thousand out of 65,210 thousand. Black alone at the same ages was 1,401 thousand out of 6,290 thousand in that earlier file, and it is 1,442 thousand out of 6,697 thousand here. Asian alone was 634 out of 3,310, and it is 681 out of 3,555. Those are two survey years. They are not one contested cell. The 2025 file had no 18-to-24, 25-to-44, 45-to-64, or 18-to-64 race block opened.

## Drops

- A percent formed by dividing a widowed count by the total on the same row. The sheet does not print that percent.
- A sex-specific count. The male and female workbooks returned 404.
- Reading 1,442 thousand, or 681 thousand, as the 2025 ASEC cells, or as [[acs-b12002-race-sex-marital-status-2025]]’s count of Black alone women or Asian alone women. The year, the survey, and the sex split differ.
- Reading the printed 0 for Asian alone at ages 18 to 24 as zero people. The unit is thousands. Reading a `(B)` income-bin cell as a widowed count.
- Adding the race rows into one national total. The groups overlap.

See [[widowhood-by-age-and-sex]].
