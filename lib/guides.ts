export interface GuideMeta {
  slug: string;
  /** H1 and default <title> */
  title: string;
  /** Shorter <title> when `title` + " | Capitiro" would exceed ~60 characters */
  seoTitle?: string;
  description: string;
  /** ISO dates */
  published: string;
  updated: string;
  readingMinutes: number;
  /** Calculator slug this guide links to as its main call-to-action */
  calculator: string;
}

/** Registry of long-form guides. Each guide lives at app/guides/<slug>/page.tsx. Newest first. */
export const guides: GuideMeta[] = [
  {
    slug: "should-you-refinance-car-loan",
    title: "Should You Refinance Your Car Loan?",
    description:
      "On $25,000 with 48 months left, cutting an assumed 9% APR to 6% saves $1,680 in interest. See break-even time and when a longer term costs more.",
    published: "2027-01-02",
    updated: "2027-01-02",
    readingMinutes: 6,
    calculator: "auto-loan",
  },
  {
    slug: "how-credit-card-interest-is-calculated",
    title: "How Is Credit Card Interest Calculated?",
    description:
      "At an assumed 24% APR, a $5,000 card balance costs about $100 of interest a month. See the daily rate, average daily balance and how to pay less.",
    published: "2026-12-31",
    updated: "2026-12-31",
    readingMinutes: 7,
    calculator: "credit-card-payoff",
  },
  {
    slug: "daily-vs-monthly-compounding",
    title: "Daily vs Monthly Compounding: Does It Matter?",
    description:
      "At an assumed 5%, $10,000 grows to $16,486.65 in 10 years with daily compounding and $16,470.09 monthly. See why the rate matters far more.",
    published: "2026-12-28",
    updated: "2026-12-28",
    readingMinutes: 7,
    calculator: "compound-interest",
  },
  {
    slug: "how-much-to-retire-at-55",
    title: "How Much Do I Need to Retire at 55?",
    description:
      "Taking $40,000 a year from savings at 55 needs about $1,000,000 at 4% or $1,142,857 at 3.5%. See monthly saving needed from ages 30 to 45.",
    published: "2026-12-28",
    updated: "2026-12-28",
    readingMinutes: 6,
    calculator: "retirement",
  },
  {
    slug: "interest-on-30000-car-loan",
    title: "How Much Interest on a $30,000 Car Loan?",
    description:
      "A $30,000 car loan at an assumed 7% APR over 60 months costs $5,642 in interest at $594 a month. See totals for 4% to 15% APR and 36 to 84 months.",
    published: "2026-12-26",
    updated: "2026-12-26",
    readingMinutes: 6,
    calculator: "auto-loan",
  },
  {
    slug: "home-equity-loan-vs-heloc",
    title: "Home Equity Loan vs HELOC: Which Should You Choose?",
    seoTitle: "Home Equity Loan vs HELOC: Payment Examples",
    description:
      "Borrow $50,000 at an assumed 8.5%: a 15-year home equity loan is $492 a month, a HELOC starts at $354 interest-only. See totals and rate risk.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 7,
    calculator: "loan-amortization",
  },
  {
    slug: "how-much-house-on-100k-salary",
    title: "How Much House Can I Afford on a $100k Salary?",
    description:
      "With an assumed 6.5% rate and 20% down, a $100,000 salary supports a $369,706 home; with 10% down, $316,367. See tables by debt level and rate.",
    published: "2026-12-21",
    updated: "2026-12-21",
    readingMinutes: 6,
    calculator: "home-affordability",
  },
  {
    slug: "pay-off-debt-or-invest",
    title: "Pay Off Debt or Invest? How to Decide, With Real Numbers",
    seoTitle: "Pay Off Debt or Invest? The Math, With Examples",
    description:
      "On an $8,000 card at an assumed 22% APR, adding $500 a month clears it in 13 months and saves $5,492 in interest. See when investing wins instead.",
    published: "2026-12-21",
    updated: "2026-12-21",
    readingMinutes: 7,
    calculator: "credit-card-payoff",
  },
  {
    slug: "mortgage-recast-vs-refinance",
    title: "Mortgage Recast vs Refinance: Which Saves More?",
    description:
      "A $50,000 lump sum on a $400,000 loan at 6.5% lets a recast cut your payment by $338 a month. See when refinancing wins, with break-even months.",
    published: "2026-12-19",
    updated: "2026-12-19",
    readingMinutes: 7,
    calculator: "refinance",
  },
  {
    slug: "how-much-interest-on-a-mortgage",
    title: "How Much Interest Will I Pay on a Mortgage?",
    description:
      "On a $300,000 mortgage at an assumed 6.5% over 30 years you pay $382,633 in interest, or $170,398 over 15 years. See totals by rate and how to cut it.",
    published: "2026-12-17",
    updated: "2026-12-17",
    readingMinutes: 6,
    calculator: "mortgage",
  },
  {
    slug: "how-long-to-become-a-millionaire",
    title: "How Long to Become a Millionaire? Years by Amount",
    description:
      "At an assumed 6% a year, $1,000 a month reaches $1,000,000 in 30 years and $500 a month in 40 years 1 month. See the full table by rate.",
    published: "2026-12-14",
    updated: "2026-12-14",
    readingMinutes: 7,
    calculator: "compound-interest",
  },
  {
    slug: "how-to-save-10000-in-a-year",
    title: "How to Save $10,000 in a Year: A Monthly Plan",
    description:
      "To save $10,000 in a year, set aside $833.33 a month, $192.31 a week or $27.40 a day at 0%. An assumed 4% savings rate trims it to $818.17 a month.",
    published: "2026-12-14",
    updated: "2026-12-14",
    readingMinutes: 6,
    calculator: "savings-goal",
  },
  {
    slug: "roth-vs-traditional-401k",
    title: "Roth vs Traditional 401(k): Which Saves More Tax?",
    description:
      "Same take-home pay, same 7% return: a Roth and a traditional 401(k) tie at $475,789 after tax if your rate stays at 22%. See when each one wins.",
    published: "2026-12-12",
    updated: "2026-12-12",
    readingMinutes: 7,
    calculator: "retirement",
  },
  {
    slug: "upside-down-car-loan",
    title: "Upside-Down Car Loan: Negative Equity Explained",
    description:
      "Rolling $4,000 of negative equity into a $30,000 car loan at 7% adds $79.20 a month over 60 months and $752.29 of interest. How to get out.",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 7,
    calculator: "auto-loan",
  },
  {
    slug: "car-down-payment",
    title: "How Big a Car Down Payment Should You Make?",
    description:
      "On an assumed $30,000 car at 7% over 60 months, 20% down cuts the payment by $118.81 and interest by $1,128.43 versus nothing down. How to decide.",
    published: "2026-12-07",
    updated: "2026-12-07",
    readingMinutes: 7,
    calculator: "auto-loan",
  },
  {
    slug: "true-cost-of-owning-a-home",
    title: "The True Monthly Cost of Owning a Home (Tax, Insurance, Upkeep)",
    seoTitle: "True Cost of Owning a Home: Monthly Budget",
    description:
      "On an assumed $400,000 home, a $2,023 principal and interest payment becomes $3,323 a month once tax, insurance, HOA, upkeep and utilities are added.",
    published: "2026-12-07",
    updated: "2026-12-07",
    readingMinutes: 7,
    calculator: "home-affordability",
  },
  {
    slug: "new-vs-used-car",
    title: "New vs Used Car: Total Cost Over 5 Years",
    description:
      "On assumed prices of $35,000 new and $22,000 used, the new car nets $24,567.00 over 5 years against $17,415.09 for the used one: $7,151.91 more.",
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 7,
    calculator: "auto-loan",
  },
  {
    slug: "debt-to-income-ratio",
    title: "Debt-to-Income Ratio Explained (and How Lenders Use It)",
    seoTitle: "Debt-to-Income Ratio Explained for Mortgages",
    description:
      "On an assumed $90,000 income, paying off a $400 car loan lifts the max home price by $52,260 under a 36% DTI cap. Front-end vs back-end DTI explained.",
    published: "2026-12-03",
    updated: "2026-12-03",
    readingMinutes: 7,
    calculator: "home-affordability",
  },
  {
    slug: "pay-off-car-loan-early",
    title: "Should You Pay Off Your Car Loan Early?",
    description:
      "On an assumed $30,000 car loan at 7.5% over 60 months, paying $200 extra a month clears it 17 months early and saves $1,784.27 in interest.",
    published: "2026-11-30",
    updated: "2026-11-30",
    readingMinutes: 7,
    calculator: "auto-loan",
  },
  {
    slug: "mortgage-rates-and-affordability",
    title: "How Mortgage Rates Change How Much House You Can Afford",
    seoTitle: "Mortgage Rates and How Much House You Can Afford",
    description:
      "On an assumed $100,000 income and $60,000 down, a 5% rate supports a $381,319 home but 8% only $308,338: $72,981 less at the same budget.",
    published: "2026-11-30",
    updated: "2026-11-30",
    readingMinutes: 7,
    calculator: "home-affordability",
  },
  {
    slug: "lease-vs-buy-car",
    title: "Lease vs Buy a Car: The Full Cost",
    seoTitle: "Lease vs Buy a Car: Total Cost Over 3 and 6 Years",
    description:
      "On an assumed $35,000 car, two 3-year leases cost $39,143.04 over 6 years versus $27,018.30 net to buy on a 7% loan, keep 6 years and sell.",
    published: "2026-11-28",
    updated: "2026-11-28",
    readingMinutes: 7,
    calculator: "auto-loan",
  },
  {
    slug: "how-much-down-payment-for-a-house",
    title: "How Much Down Payment for a House: 5% vs 10% vs 20%",
    seoTitle: "Down Payment for a House: 5% vs 10% vs 20%",
    description:
      "On a $400,000 home at an assumed 6.5%, 5% down costs $2,560 a month with PMI and $484,669 in interest, versus $2,023 and $408,142 at 20% down.",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 7,
    calculator: "mortgage",
  },
  {
    slug: "mortgage-payment-with-taxes-insurance-pmi",
    title: "Mortgage Payment With Taxes, Insurance and PMI (PITI) Explained",
    seoTitle: "Mortgage Payment With Taxes, Insurance & PMI (PITI)",
    description:
      "On a $350,000 home at an assumed 6.5%, 5% down makes a $2,686 monthly PITI payment including PMI, versus $2,216 with 20% down and no PMI.",
    published: "2026-11-24",
    updated: "2026-11-24",
    readingMinutes: 7,
    calculator: "mortgage",
  },
  {
    slug: "cash-out-refinance",
    title: "Cash-Out Refinance: When Does It Make Sense?",
    description:
      "A $50,000 cash-out refinance at an assumed 6.75% adds $288,984 of interest versus keeping a 3.25% loan and borrowing the cash separately at 8.5%.",
    published: "2026-11-23",
    updated: "2026-11-23",
    readingMinutes: 7,
    calculator: "refinance",
  },
  {
    slug: "fixed-vs-variable-rate-mortgage",
    title: "Fixed vs Variable Rate Mortgage: Which Is Better?",
    description:
      "On a $300,000 loan, a fixed 6.5% costs $1,896 a month and an assumed 5.5% variable $1,703, but a 2-point rise after 5 years adds $34,517 in interest.",
    published: "2026-11-23",
    updated: "2026-11-23",
    readingMinutes: 7,
    calculator: "mortgage",
  },
  {
    slug: "how-much-car-can-i-afford",
    title: "How Much Car Can I Afford? The 20/4/10 Rule",
    description:
      "Under the 20/4/10 rule, a $100,000 income and $350 a month of running costs points to a car of about $25,230, or $43,500 if only the loan payment counts.",
    published: "2026-11-21",
    updated: "2026-11-21",
    readingMinutes: 6,
    calculator: "auto-loan",
  },
  {
    slug: "personal-loan-vs-credit-card",
    title: "Personal Loan vs Credit Card: Which Costs Less?",
    description:
      "On $10,000 at assumed rates, a 36-month 12% loan with a 5% fee costs $2,586.48 versus $4,985.16 on a 24% card at the same $349.62 monthly payment.",
    published: "2026-11-19",
    updated: "2026-11-19",
    readingMinutes: 6,
    calculator: "credit-card-payoff",
  },
  {
    slug: "biweekly-mortgage-payments",
    title: "Bi-Weekly Mortgage Payments: Do They Save Money?",
    description:
      "Bi-weekly mortgage payments add one extra payment a year. On a $400,000 loan at 6.5% that saves about $116,342 in interest and 5 years 10 months.",
    published: "2026-11-16",
    updated: "2026-11-16",
    readingMinutes: 7,
    calculator: "loan-amortization",
  },
  {
    slug: "how-much-will-500-a-month-grow",
    title: "How Much Will $500 a Month Grow To? 10 to 40 Years",
    seoTitle: "How Much Will $500 a Month Grow To?",
    description:
      "At an assumed 6%, $500 a month grows to $81,940 in 10 years, $231,020 in 20 and $502,258 in 30. See 4%, 6%, 8% and 10% results for up to 40 years.",
    published: "2026-11-16",
    updated: "2026-11-16",
    readingMinutes: 7,
    calculator: "compound-interest",
  },
  {
    slug: "sinking-funds",
    title: "Sinking Funds: Save for Irregular Costs",
    description:
      "A sinking fund turns irregular bills into a monthly saving. $5,400 of yearly costs needs $450 a month, and saving for a $2,400 holiday beats a 24% card by $416.",
    published: "2026-11-14",
    updated: "2026-11-14",
    readingMinutes: 7,
    calculator: "savings-goal",
  },
  {
    slug: "mortgage-points",
    title: "Mortgage Points: Are They Worth Paying?",
    description:
      "One mortgage point costs 1% of the loan. On a $400,000 loan, a point that cuts 6.75% to 6.50% saves $66.12 a month and breaks even in about 61 months.",
    published: "2026-11-12",
    updated: "2026-11-12",
    readingMinutes: 6,
    calculator: "mortgage",
  },
  {
    slug: "fire-number",
    title: "What Is Your FIRE Number? How to Calculate It",
    description:
      "Your FIRE number is annual spending x 25 at a 4% withdrawal rate. See targets for $30k to $100k of spending, Lean to Fat FIRE and a worked timeline.",
    published: "2026-11-09",
    updated: "2026-11-09",
    readingMinutes: 6,
    calculator: "retirement",
  },
  {
    slug: "overpay-mortgage-or-invest",
    title: "Overpay Your Mortgage or Invest? The Real Math (UK and US)",
    seoTitle: "Overpay Mortgage or Invest? The Real Math",
    description:
      "Overpaying a 6.5% mortgage by $300 a month saves $135,115 in interest. See how that compares with investing at 4%, 6% or 8%, and where the breakeven sits.",
    published: "2026-11-09",
    updated: "2026-11-09",
    readingMinutes: 7,
    calculator: "loan-amortization",
  },
  {
    slug: "dollar-cost-averaging",
    title: "Dollar-Cost Averaging Explained: How It Works",
    description:
      "Dollar-cost averaging explained with numbers: how fixed monthly investing lowers your average cost, what $300 a month grows to, and when it helps.",
    published: "2026-11-05",
    updated: "2026-11-05",
    readingMinutes: 7,
    calculator: "sip-return",
  },
  {
    slug: "minimum-payment-trap",
    title: "The Credit Card Minimum Payment Trap",
    description:
      "Paying only the minimum on a $5,000 card at 22% APR can take 19 years and cost $8,099.77 in interest. See how fixed payments change the result.",
    published: "2026-11-02",
    updated: "2026-11-02",
    readingMinutes: 6,
    calculator: "credit-card-payoff",
  },
  {
    slug: "car-loan-48-vs-72-months",
    title: "Car Loan: 48 vs 72 Months, the Real Cost",
    seoTitle: "Car Loan: 48 vs 72 Months, the Real Cost",
    description:
      "A 72-month car loan costs $2,343.26 more interest than a 48-month loan on $30,000 at 7% APR. See the payments, the negative equity risk and how to choose.",
    published: "2026-11-02",
    updated: "2026-11-02",
    readingMinutes: 6,
    calculator: "auto-loan",
  },
  {
    slug: "debt-consolidation-loans",
    title: "Debt Consolidation Loans: Pros and Cons",
    seoTitle: "Debt Consolidation Loans: Worth It? Pros & Cons",
    description:
      "Is a debt consolidation loan worth it? On $15,000 of 24% card debt, an 11% loan with a 5% fee costs $5,598 vs $10,891 on the cards. Pros, cons and break-even.",
    published: "2026-10-29",
    updated: "2026-11-24",
    readingMinutes: 7,
    calculator: "credit-card-payoff",
  },
  {
    slug: "simple-vs-compound-interest",
    title: "Simple vs Compound Interest: What's the Difference?",
    seoTitle: "Simple vs Compound Interest: The Difference",
    description:
      "Simple vs compound interest explained: formulas, where each applies, and why $10,000 at 5% for 30 years earns $15,000 simple but $34,677 compounded.",
    published: "2026-10-26",
    updated: "2026-10-26",
    readingMinutes: 7,
    calculator: "compound-interest",
  },
  {
    slug: "rent-vs-buy",
    title: "Rent vs Buy: The Full Cost Comparison",
    seoTitle: "Rent vs Buy: Full Cost Comparison Over 7 Years",
    description:
      "Rent vs buy compared over 7 years: mortgage interest, property tax, maintenance, closing costs and the cost of tying up your down payment.",
    published: "2026-10-26",
    updated: "2026-10-26",
    readingMinutes: 7,
    calculator: "mortgage",
  },
  {
    slug: "apr-vs-apy-aer",
    title: "AER vs APY (and APR): What's the Difference?",
    seoTitle: "AER vs APY: Are They the Same? UK vs US Savings Rates",
    description:
      "Are AER and APY the same? Yes: AER is the UK name and APY the US one. See why APR differs, a $10,000 example and which rate to compare.",
    published: "2026-10-22",
    updated: "2026-11-24",
    readingMinutes: 7,
    calculator: "compound-interest",
  },
  {
    slug: "isa-vs-sipp",
    title: "ISA vs SIPP: Which Is Better for Your Retirement Savings?",
    seoTitle: "ISA vs SIPP: Can You Have Both, and Which Is Better?",
    description:
      "Can you have an ISA and a SIPP? Yes. Compare tax relief, access and limits, which ISA types fit alongside a SIPP, and £400 a month over 25 years.",
    published: "2026-10-19",
    updated: "2026-12-13",
    readingMinutes: 8,
    calculator: "retirement",
  },
  {
    slug: "401k-vs-ira",
    title: "401(k) vs IRA: Which Should You Fund First?",
    seoTitle: "401(k) vs IRA: Which to Fund First in 2026?",
    description:
      "401(k) vs IRA compared: 2026 contribution limits, employer match, Roth vs traditional, fees and withdrawal rules, with a worked example over 30 years.",
    published: "2026-10-19",
    updated: "2026-10-19",
    readingMinutes: 8,
    calculator: "retirement",
  },
  {
    slug: "real-vs-nominal-returns",
    title: "Real vs Nominal Returns: How Inflation Shrinks Your Savings",
    seoTitle: "Real vs Nominal Returns: What Inflation Costs You",
    description:
      "Real vs nominal returns explained: the exact formula, why 7% becomes 3.88% after 3% inflation, and what $10,000 is worth in today's money after 30 years.",
    published: "2026-10-16",
    updated: "2026-12-13",
    readingMinutes: 7,
    calculator: "inflation",
  },
  {
    slug: "pay-rise-below-inflation",
    title: "Is a Pay Rise Below Inflation Really a Pay Cut?",
    seoTitle: "Is a Pay Rise Below Inflation a Pay Cut? Real Pay",
    description:
      "Yes, in real terms: a 3% pay rise at 5% inflation is a 1.9% pay cut. See the real pay rise formula, raises vs inflation tables and how to ask for more.",
    published: "2026-10-16",
    updated: "2026-11-24",
    readingMinutes: 7,
    calculator: "inflation",
  },
  {
    slug: "emergency-fund-size",
    title: "How Big Should Your Emergency Fund Be?",
    description:
      "The 3-6 month emergency fund rule of thumb, dollar targets for $2,000-$4,500 of monthly essentials, when to save more and how long it takes to build.",
    published: "2026-10-16",
    updated: "2026-10-16",
    readingMinutes: 7,
    calculator: "savings-goal",
  },
  {
    slug: "high-yield-savings-vs-cds",
    title: "High-Yield Savings vs CDs: Which Is Better?",
    description:
      "High-yield savings vs CDs on $10,000 over 1, 3 and 5 years at example rates, with rate-drop scenarios, early withdrawal penalties, CD ladders and UK notes.",
    published: "2026-10-16",
    updated: "2026-10-16",
    readingMinutes: 8,
    calculator: "savings-goal",
  },
  {
    slug: "sip-vs-lump-sum",
    title: "Lump Sum vs Monthly Investing (SIP): Which Wins?",
    description:
      "Lump sum vs monthly investing with real numbers: $60,000 now grows to $120,580 against $87,047 for $500 a month over 10 years at 7%. How to decide.",
    published: "2026-10-16",
    updated: "2026-11-24",
    readingMinutes: 8,
    calculator: "sip-return",
  },
  {
    slug: "investment-fees-impact",
    title: "How a 1% Fee Eats Your Returns (With Real Numbers)",
    seoTitle: "How Much Does a 1% Fee Cost Over 30 Years?",
    description:
      "A 1% fee costs $209,392 (25.8%) of a $100,000 investment over 30 years at 7%. Compare 0.25%, 1% and 2% fees, a flat fee vs 1%, and how to cut them.",
    published: "2026-10-16",
    updated: "2026-12-13",
    readingMinutes: 9,
    calculator: "compound-interest",
  },
  {
    slug: "how-long-to-pay-off-credit-card",
    title: "How Long Will It Take to Pay Off $5,000 or $10,000 of Credit Card Debt?",
    seoTitle: "How Long to Pay Off $5K or $10K Credit Card Debt",
    description:
      "How many months $5,000 or $10,000 of credit card debt takes at 20-28% APR, why minimum payments drag on for decades, and what to pay to be free in 12-36 months.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 8,
    calculator: "credit-card-payoff",
  },
  {
    slug: "balance-transfer-math",
    title: "Balance Transfer Cards: The Real Math (Fees, 0% Periods and Break-Even)",
    seoTitle: "Balance Transfer Fees: 1% vs 3% and Break-Even",
    description:
      "Is a balance transfer worth it? Compare 1% vs 3% fees and 0% promo lengths with break-even: at 24% APR a 3% fee is repaid in 1.5 months. UK notes too.",
    published: "2026-10-10",
    updated: "2026-11-24",
    readingMinutes: 8,
    calculator: "credit-card-payoff",
  },
  {
    slug: "4-percent-rule",
    title: "The 4% Rule Explained: How Much Can You Withdraw in Retirement?",
    seoTitle: "4% Rule Explained: How Much Can You Withdraw?",
    description:
      "The 4% rule explained: where it comes from, the 25x spending target, what $500k to $1.5M can pay each month, and where the rule falls short.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 8,
    calculator: "retirement",
  },
  {
    slug: "retirement-savings-by-age",
    title: "How Much Should You Have Saved for Retirement by Age?",
    seoTitle: "Retirement Savings by Age: Benchmarks & Targets",
    description:
      "Common retirement savings benchmarks by age, plus our projections of what $300, $500 or $1,000 a month grows to by 67 and how to catch up.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 8,
    calculator: "retirement",
  },
  {
    slug: "extra-mortgage-payments",
    title: "How Extra Mortgage Payments Save You Money",
    description:
      "See exactly how much paying an extra $100, $200 or $500 a month off your mortgage saves, the best ways to pay extra, and when not to.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 6,
    calculator: "loan-amortization",
  },
  {
    slug: "refinance-break-even",
    title: "Should You Refinance? Mortgage Break-Even Explained",
    description:
      "How to calculate your mortgage refinance break-even point, with a worked example showing when refinancing saves money and when it costs more.",
    published: "2026-10-10",
    updated: "2026-10-16",
    readingMinutes: 6,
    calculator: "refinance",
  },
  {
    slug: "how-much-house-can-i-afford",
    title: "How Much House Can I Afford? The 28/36 Rule Explained",
    description:
      "Use the 28/36 rule to work out how much house you can afford, with a worked example, the factors that change your budget and costs lenders ignore.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 6,
    calculator: "home-affordability",
  },
  {
    slug: "what-is-pmi",
    title: "What Is PMI? How Much It Costs and How to Avoid It",
    description:
      "Private mortgage insurance explained: what PMI costs at 5%, 10% and 15% down, when it's removed, and five ways to avoid or shorten it.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 6,
    calculator: "mortgage",
  },
  {
    slug: "15-vs-30-year-mortgage",
    title: "15-Year vs. 30-Year Mortgage: Which Saves You More?",
    description:
      "Compare 15-year and 30-year mortgages side by side: monthly payments, total interest, equity and flexibility — with real numbers.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 6,
    calculator: "mortgage",
  },
  {
    slug: "debt-avalanche-vs-snowball",
    title: "Debt Avalanche vs. Debt Snowball: Which Payoff Method Wins?",
    seoTitle: "Debt Avalanche vs. Snowball: Which Method Wins?",
    description:
      "How the avalanche and snowball debt payoff methods work, a worked example with three debts, and how to choose the right one for you.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 6,
    calculator: "credit-card-payoff",
  },
  {
    slug: "rule-of-72",
    title: "The Rule of 72: How Long Does It Take to Double Your Money?",
    seoTitle: "Rule of 72: How Long to Double Your Money?",
    description:
      "Learn the Rule of 72 shortcut for estimating how fast money doubles, how accurate it is, and how to use it for investing, debt and inflation.",
    published: "2026-10-10",
    updated: "2026-10-10",
    readingMinutes: 5,
    calculator: "compound-interest",
  },
];

export function guidePath(slug: string): string {
  return `/guides/${slug}`;
}

export function getGuide(slug: string): GuideMeta {
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide slug: ${slug}`);
  return guide;
}
