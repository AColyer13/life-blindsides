# Estimating eviction prevalence across the United States

Status: KEEP for the results sentences quoted here. Peer-reviewed article, opened. Not deposited in `raw/`. The SI appendix was not opened, and no number was read off a figure.

- Authors: Ashley Gromis, Ian Fellows, James R. Hendrickson, Lavar Edmonds, Lillian Leung, Adam Porton, and Matthew Desmond
- Locator: Proc Natl Acad Sci U S A 119(21):e2116169119, accepted March 18, 2022, issue date May 24, 2022. Significance. Abstract. Materials and Methods, “Definition of Eviction,” “Collection of Eviction Records,” “Validation of Court-Issued Data,” and “Bayesian Estimation.” Results, the opening paragraph, “Longitudinal Trends,” “Spatial Concentration,” and “State-Level Landlord–Tenant Policy,” including the Maryland paragraph and the notice-requirement paragraph. Figure captions for Figs. 1 and 4, for the sample sizes only. Discussion, the first contribution sentence.
- URL: https://pmc.ncbi.nlm.nih.gov/articles/PMC9173767/
- DOI: https://doi.org/10.1073/pnas.2116169119
- Publisher: [[princeton-eviction-lab]]. The public files this paper describes are [[eviction-lab-national-2000-2018]].

The paper compiles 99.9 million court records and estimates filings for 3,143 counties in each year from 2000 to 2018, 59,717 county years. A filing is a court case, including more than one case against the same household. A household threatened is a distinct household with at least one filing that year. The denominator for both rates is renting households. Where the authors had a validated court count, they used it. Where they did not, the number is a Bayesian prediction. The renter counts are interpolated from the 2000 and 2010 censuses and a 2016 commercial file. The caption says a similar trend appeared with one-year American Community Survey tenure estimates, and that comparison is in the SI appendix, which was not opened.

Court requests produced 26.7 million records and 17.7 million cases in 19 states and eight additional counties. Aggregated court counts added 31,845 county figures, 44.9 million cases, from 2,204 counties in 46 states. Together, court-issued data covered 2,272 counties in 48 states and the District of Columbia for at least one year. Purchased LexisNexis records were 73.2 million, of which 40.7 million were residential cases filed in 2000–2018. After validation, the court-issued filings that remained were 50,738,468, an average of 2.6 million a year, covering 66.8 percent of renting households.

## National rates the spreadsheet does not print

Results. Between 2000 and 2018, 69.7 million eviction cases were filed. The average is more than 3.6 million filings a year, approximately nine filings per 100 renting households. Leaving out the counties without a direct court count, 34 percent of renting households, underestimates the annual filings by about 1 million cases.

The filing count rose 21.5 percent, from 3,009,832 in 2000 to 3,656,428 in 2018. Figure 2’s caption says renting households rose 31.5 percent over the same years, which is why the count rose and the rate did not. Those two filing integers are the model totals already kept, to the nearest case, on [[eviction-lab-national-2000-2018]]: 3,009,831.5 and 3,656,427.8. This paper does not print the 2018 filing rate as a percent. It does not print the observed-row rate of 4.61.

Households threatened averaged approximately 2.7 million a year, just fewer than 7 in 100 renting households. In 2011 the household count was 2.9 million. The authors’ 2017 rate of households threatened is 6.0 percent. The abstract’s “almost 7%” is this household figure. The results’ “approximately nine” is the filing figure. They are not the same quotient.

## One state rate, and a notice association

Maryland’s 2018 filing rate is 69.6 percent. Repeated filings against the same households were 57.4 percent of Maryland cases. The sentence that lawsuits there cost $15 to $25 cites SI Table S6, which was not opened, so the fee is not kept.

In core-based statistical areas that cross a state line, restricted to counties with validated court counts, a required notice of 1 to 3 days before a nonpayment filing was associated with a 43.6 percent lower filing rate than no notice. The controls named in that sentence are household density, the percentage renting, the share African American, median income, median rent, and the unemployment rate. The model has 3,074 county years. Adding just-cause rules, filing fees, and filing type, the same contrast is 63.1 percent, same sample size. The paper says the models do not identify a causal effect. Figure 4’s other two sample sizes are 2,329 county years on the state border and 2,551 within 25 miles. Their coefficients are in SI Table S9, which was not opened, so those two reductions are not kept.

Camden County, New Jersey, had a 2018 filing rate of 16.1 percent and requires no notice. Philadelphia County, Pennsylvania, had a rate of 7.7 percent and requires 10 days’ notice. The paper states that Philadelphia’s rate was 52.4 percent lower.

No sentence prints a filing rate by the race of the tenant. “Share of African American population” is a county covariate. The SI tables that might hold a race split were not opened. [[graetz-2023-evicted-population]] prints person-level rates by race for 2007–2016. Those rates are not in this file.

## Adversarial check

The claim a reader will take home is “just fewer than 7 in 100.” The check is the other rates in the same results section. Nine filings per 100 counts every case, including a second case against a household already counted. The household rate does not. Maryland’s 69.6 percent is one state’s 2018 filing rate, and 57.4 percent of that state’s cases were repeats, so it is not the chance a renter household is put out. The observed United States row already kept, 4.61 filings and 3.61 households threatened per 100 in the proprietary file, is the courts and the vendor where a record was in hand. It is not this model average. The 2018 model filing total of 3,656,428 is not a rate. Dividing it by the 46,902,048 renter households in the spreadsheet would be a new quotient. This paper does not print it. The 6.0 percent is the 2017 household rate, not the nineteen-year average, and not the 2023 American Housing Survey threat count.

## Drops

- The 1.8 percent of households with an eviction notice in three months, and the 7.3 percent suggested for twelve months. Both sit inside the citation to Gromis and Desmond, Cityscape 2021. That file is now [[gromis-desmond-2021-ahs-eviction]]. It still does not print 1.8 or 7.3. The drop stands.
- The comparison of 2.9 million threatened households in 2011 to foreclosure starts in 2010. That sentence cites a file that was not opened.
- The $15 to $25 Maryland filing fee. The sentence cites SI Table S6, which was not opened.
- Any percent read off Figures 1 through 4, and the border-sample reductions whose coefficients are only in SI Table S9.
- A filing rate by race, income, or sex of the tenant. Not printed in the opened text.
- A national total after 2018. The series stops at 2018.
