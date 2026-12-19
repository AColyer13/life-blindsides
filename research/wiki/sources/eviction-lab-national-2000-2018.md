# Estimating eviction prevalence across the United States, 2000–2018

Status: KEEP for the rows quoted below. Eviction Lab deposit, opened. Not deposited in `raw/`. The HTML page `https://evictionlab.org/national-estimates/` returned 403.

- Authors, as named in the file `README_estimating_eviction.txt`: Ashley Gromis, Ian Fellows, James R. Hendrickson, Lavar Edmonds, Lillian Leung, Adam Porton, and Matthew Desmond
- Publisher: [[princeton-eviction-lab]]
- Deposit: https://data-downloads.evictionlab.org/#estimating-eviction-prevalance-across-us/
- Upload date in the readme: May 13, 2022. The readme says an April 25, 2022 deposit was updated on that date for observed-data indicators in the state estimates file, and that “No changes were made to the numbers in the file.”
- Files opened: `national_eviction_estimates_2000_2018.csv` (19 year rows) and `us_proprietary_2000_2018.csv` (19 year rows), in bucket `eviction-lab-data-downloads`
- Dictionary: `DATA_DICTIONARY.txt`, last modified 2021-11-17, variable `eviction-filing-rate`: “Ratio of the number of evictions filed in an area over the number of renter-occupied homes in that area.” It “Counts all eviction cases filed in an area, including multiple cases filed against the same address in the same year.”

The readme separates two products. The national estimates are “models predicted estimates,” aggregated by year. The proprietary file is “Proprietary counts” of filings, households threatened, and judgments.

National model estimates, selected rows of `national_eviction_estimates_2000_2018.csv`. Filings and threatened households are printed with decimals. The interval is the file’s 95 percent bounds.

| Year | Renter households | Filings estimate | Filings 95% bounds | Households threatened |
| --- | ---: | ---: | --- | ---: |
| 2000 | 35,664,348 | 3,009,831.5 | 2,934,349.8 to 3,090,757 | 2,177,580.3 |
| 2011 | 41,501,696 | 3,882,112.3 | 3,826,888.3 to 3,944,286.8 | 2,891,763.5 |
| 2018 | 46,902,048 | 3,656,427.8 | 3,560,075 to 3,753,491 | 2,734,662.8 |

2011 is the largest `filings_estimate` in the 19-row file. The 2018 threatened-household bounds are 2,425,308.5 to 3,000,018.3. The file does not print a filing rate for these estimates.

Observed United States row, `us_proprietary_2000_2018.csv`, year 2018, column `type` = `observed`: filings 2,003,340, `filing_rate` 4.61, threatened 1,570,538, `threatened_rate` 3.61, judgements 779,069, `judgement_rate` 1.79. The dictionary spells the judgment variable “judgement.”

## Adversarial check

The 4.61 rate is not the model’s national filing total divided by all renter households. The observed 2018 filing count is 2,003,340. The model estimate for the same year is 3,656,427.8. The readme calls one file observed counts and the other model estimates. A 2018 rate of 4.61 per 100 renter homes describes the observed row, not the comprehensive estimate, and neither series is the 2023 American Housing Survey count of threats. [[gromis-2022-eviction-prevalence]] prints the averages this spreadsheet does not: approximately nine filings per 100, and just fewer than 7 households threatened per 100. See [[eviction-foreclosure-medical-debt]].
