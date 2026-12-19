# Ten-year marital dissolution by women’s education, SIPP

Status: KEEP for the life-table cells and the hazard ratios printed below. Tier-1 peer-reviewed results section, opened as the publisher PDF. Not deposited in `raw/`.

- Author: Steven P. Martin
- Locator: Demographic Research, Volume 15, Article 20, pages 537–560, published 13 December 2006. Abstract, page 537. Methods, pages 541–544. Table 1, page 546. Table 3, page 549. Results text, page 550. Table 4, page 551. Figure 1, page 552.
- URL: https://www.demographic-research.org/volumes/vol15/20/15-20.pdf
- DOI: 10.4054/DemRes.2006.15.20
- Dataset: 1996 and 2001 Surveys of Income and Program Participation, Wave 2 topical modules, collected by the [[us-census-bureau]]. This life table is not a Census report.

## What the table measures

The sample is U.S.-born women with a first marriage from 1975 through 1994. The abstract and the methods both print N = 16,756: 4,255 married in 1975–79, 4,381 in 1980–84, 4,208 in 1985–89, and 3,912 in 1990–94. Those four counts are the sample sizes under Table 1. Men are excluded. The author says men in the SIPP reported fewer dissolutions than women, and he does not print that comparison. Foreign-born women are excluded. He says that exclusion raises the no-diploma rate, and he does not print the size of the rise. Second marriages are not in the table.

The outcome is a reported permanent separation within ten years of the first marriage. Separation includes divorce and is not limited to it. Women with no separation by ten years are censored at that anniversary. The author says counting only divorce did not change the main findings, and he does not print the divorce-only table.

In the descriptive rows labeled by education level, education is the level at the interview, not a time-varying measure and not the degree at the wedding. The percentile rows place each woman in the top, middle, or bottom third of her own five-year marriage cohort. The hazard models on page 549 treat education as time-varying.

## Ten years, by marriage cohort and education

Table 1, page 546. Women with a marital dissolution within ten years, as a percent of women entering a first marriage. The trend column is the 1990–94 cell minus the 1975–79 cell. Stars are the table’s t-test on that difference. `**` is p < .01 and `*` is p < .05.

| Group | 1975–79 | 1980–84 | 1985–89 | 1990–94 | Change |
| --- | --- | --- | --- | --- | --- |
| All first marriages | 34.8 | 31.9 | 30.1 | 31.2 | −3.6** |
| Lowest third | 35.6 | 34.7 | 35.2 | 39.9 | +4.3* |
| Middle third | 37.9 | 35.8 | 34.3 | 35.8 | −2.1 |
| Top third | 30.9 | 25.1 | 20.9 | 18.1 | −12.8** |
| No high school diploma | 38.3 | 42.2 | 41.5 | 46.3 | +8.0 |
| High school diploma | 34.7 | 32.1 | 33.3 | 37.9 | +3.2 |
| Some college | 38.9 | 36.8 | 34.4 | 36.0 | −2.9 |
| 4-year college degree | 29.0 | 20.1 | 18.7 | 16.5 | −12.5** |
| Master’s or professional degree | 25.1 | 20.9 | 17.6 | 14.4 | −10.7** |
| Degree before marriage | 18.9 | 15.7 | 15.5 | 14.0 | −4.9* |
| Degree within 10 years after marriage | 41.3 | 28.0 | 27.4 | 25.3 | −16.0** |
| Degree 10 or more years after marriage | 39.3 | 39.7 | 37.3 | — | — |
| No 4-year degree | 37.0 | 35.4 | 34.7 | 37.9 | +0.9 |

The +8.0 on the no-diploma row has no star. The starred rise in the bottom of the distribution is the lowest-third change, +4.3. The starred decline on the college row is −12.5, from 29.0 percent to 16.5 percent. A degree finished before the 1990–94 marriage is 14.0 percent, not 16.5. A degree finished in the ten years after that marriage is 25.3 percent.

Figure 1, page 552, extends the life table back to the 1960–64 marriage cohort and prints N = 28,067. The figure has no printed percents. No rate is read off it.

## Hazard ratios, not shares of marriages

Table 3, page 549. Cox models, same 16,756 women, education time-varying, censored at ten years. The reference is non-Hispanic white women with a four-year degree, married in 1975, age 22–24, with no premarital birth.

Model A. No high school diploma: coefficient .64, multiplier 1.90, marked p < .01. Year of marriage, 1975 scaled to 0: coefficient −.037, multiplier .964, marked p < .01. Year times no diploma: coefficient .046, multiplier 1.047, marked p < .01. Non-Hispanic Black: coefficient .19, multiplier 1.20, marked p < .05.

Page 550 says women with no diploma had a rate exp(1.67) or 1.95 times as high, that the college trend was exp(−.038) or .963 a year, and that the no-diploma interaction was exp(.048) or 1.049. Those three expressions are not the coefficients in Table 3. The table’s row is .64 and 1.90, −.037 and .964, and .046 and 1.047.

Model B adds age at marriage and a premarital birth. The no-diploma main coefficient falls to .09, multiplier 1.09, and is not marked significant. The year-by-no-diploma interaction stays .041, multiplier 1.045, marked p < .01. Non-Hispanic Black is .21, multiplier 1.23, marked p < .01. Age 18 or younger is .88, multiplier 2.42. A premarital first birth is .35, multiplier 1.41. Both are marked p < .01. These are rate ratios. They are not the percent of marriages that dissolve, and they are not split by education inside a race.

Table 4, page 551, is a relative rate from Model B, with college graduates married in 1975 set to 1.00. No diploma: 1.11 in 1975 and 1.55 in 1990. Four-year degree: 1.00 and .68. The .68 is not 68 percent of marriages. The notes say the controls are duration, race and ethnicity, age at marriage, and a premarital birth.

## What this is not

A ten-year separation risk is not a lifetime risk and not a divorce decree. The 16.5 percent is U.S.-born women whose interview education was a four-year degree, married in 1990–94, and separated within ten years. It is not [[mcerlean-2021-education-dissolution]]’s 5.9 percent. That cell is five years, women’s first marriages in 2010–2014, in the NSFG. It is not [[raley-bumpass-2003-divorce-plateau]]’s 36 percent for college graduates at 30 years. That cell is a period life table from late-1980s rates. Table 1 has no race column. The Black multiplier of 1.23 is not a cumulative share.

The appendix compares other surveys and was not used for the cells above. Rotz (2016) is not this paper.

See [[divorce]] and [[divorce-by-cohort-race-education]].
