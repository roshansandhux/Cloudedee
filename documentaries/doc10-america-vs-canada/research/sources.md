# doc10 – sources and assumptions

**Format:** a SIMULATION using today's rules and prices (December 2026), in today's dollars. It is not a prediction.
Alex and Chris are fictional. Every rule and price comes from the sources below. The winner came out of the model (`model.py`, `model2.py`, `dash.py`); it was not picked beforehand.

**Exchange rate:** 1 USD = 1.44 CAD (Bank of Canada daily rate, mid-December 2026: 1.4412 / 1.4470).

## The two lives
- Michigan (suburban Detroit area) vs Ontario (Windsor/Toronto-area suburbs), both mechanical engineers.
- Both have two children, retire at 65 and die at 80.
- Savings: both put the same share of pay (10% of pay plus the employer match) into investments.
- Growth: investments grow 4% a year after inflation.

## Ch2 – Birth
- **US:** about $20k total cost of pregnancy, birth and postpartum care for families with employer plans, and about $2.7k paid out of pocket. Sources: Peterson-KFF Health System Tracker; KFF Employer Health Benefits Survey.
- **Ontario:** OHIP covers hospital and physician care for eligible residents. Source: Ontario Ministry of Health.

## Ch3 – Childhood
- **Canada Child Benefit** (2026–27 amounts and income phase-outs). Source: CRA.
- **US Child Tax Credit:** up to $2,200 per child in 2026. Sources: IRS; One Big Beautiful Bill Act 2025.
- **Michigan infant centre care costs.** Source: Child Care Aware of America / Michigan cost data.
- **Ontario CWELCC** ($10-a-day target, current fee cap). Sources: Ontario Ministry of Education; Government of Canada.
- **Education savings:**
  - RESP + CESG (20% grant, up to $500 a year). Source: ESDC.
  - Michigan 529 (MESP). Sources: MESP; Michigan Treasury.

## Ch4 – First paycheck
- Minimum wages: Michigan $13.73 (2026), Ontario $17.60 (Oct 2025 →). Sources: Michigan LEO; Ontario Ministry of Labour.
- Payroll deductions:
  - **US:** FICA 7.65%. Source: SSA/IRS.
  - **Canada:** CPP 5.95% above the $3,500 exemption, EI 1.63% (2026). Source: CRA.

## Ch5 – University
- **US:** in-state tuition at a large Michigan public university. Source: MSU tuition tables.
- **Canada:** average undergraduate tuition. Source: Statistics Canada, Tuition and living accommodation costs 2025/26.
- **Federal Direct Loans:**
  - $27k dependent undergraduate limit; 2025–26 undergrad rate 6.39%. Source: studentaid.gov.
- **OSAP:**
  - The Canada portion carries 0% interest.
  - The Ontario portion carries prime + 1%.
  - Sources: Ontario OSAP; Government of Canada.

## Ch6 – Salaries
- **US mechanical engineers:** median pay. Source: BLS OEWS May 2024, SOC 17-2141.
- **Canadian mechanical engineers:** median wage. Source: Job Bank Canada, NOC 21301.
- **Entry-level offers.** Sources: NACE salary survey; Engineers Canada / Job Bank.
- **Credit scores.** Sources: FICO; Equifax / TransUnion Canada.

## Ch7 – Taxes
- **US:** 2026 federal brackets and standard deduction (IRS), Michigan 4.25% flat (Michigan Treasury), FICA.
- **Canada:** 2026 federal and Ontario brackets plus the Ontario surtax and Health Premium (CRA), CPP/CPP2, EI.
- **Health premiums:** average worker contribution for family coverage. Source: KFF Employer Health Benefits Survey 2025.
- **Sales taxes:** Michigan 6% sales tax (groceries exempt); Ontario 13% HST (basic groceries zero-rated). Sources: Michigan Treasury; CRA.

## Ch8 – Cars
- **Average new-vehicle price:**
  - US. Source: Kelley Blue Book / Cox Automotive (late 2026).
  - Canada. Source: AutoTrader.ca price index.
- **Auto-loan rates.** Sources: Edmunds / Cox Automotive; Canadian lenders.
- **Car insurance:**
  - Michigan averages. Source: Insurance Information Institute / NAIC.
  - Ontario averages. Source: FSRA / IBC.

## Ch9 – Houses
- **Prices:**
  - Michigan median home. Sources: Zillow / Michigan Realtors.
  - Ontario benchmark price. Source: CREA MLS HPI.
- **Mortgage rates:**
  - US 30-year fixed. Source: Freddie Mac PMMS.
  - Canada 5-year fixed, with 5-year renewal. Source: Bank of Canada posted / market rates.
- **FHSA:** $8k a year, $40k lifetime. Source: CRA.
- **Ontario land transfer tax** schedule. Source: Ontario Ministry of Finance.
- **Property tax:**
  - Michigan. Source: Michigan Treasury / Tax Foundation.
  - Ontario. Source: municipal rates.
- **When the house is sold:**
  - US: capital gains exclusion of $250k single / $500k married. Source: IRS Pub. 523.
  - Canada: principal residence exemption. Source: CRA.

## Ch10 – Family
- **Weddings:** average cost. Source: The Knot Real Weddings Study.
- **Canada EI maternity and parental benefits** (55%, standard or extended). Source: Service Canada.
- **US FMLA:** 12 weeks unpaid. Source: US Department of Labor.
- **Michigan:** no state paid family leave program. Source: DOL / NCSL.

## Ch11 – Medical emergency
- **US cost-sharing:**
  - ACA 2026 out-of-pocket maximum. Source: HHS/CMS.
  - No Surprises Act (2022). Source: CMS.
- **Ontario drug coverage for working-age adults** (Trillium). Source: Ontario Ministry of Health.
- **EI sickness benefits:** up to 26 weeks. Source: Service Canada.
- **Wait times.** Source: Fraser Institute, Waiting Your Turn 2025.

## Ch12 – Investing
- **US:** 401(k) limit $24,500 (2026) and IRA limit $7,500. Source: IRS.
- **Canada:** RRSP 18% up to the 2026 limit, TFSA $7,000. Source: CRA.

## Ch13 – Job loss
- **Michigan UIA:** maximum weekly benefit $446 (2025 →). Source: Michigan UIA.
- **Canada EI regular benefits:** 55%, maximum weekly amount for 2026. Source: Service Canada.
- **COBRA and marketplace subsidies.** Sources: DOL; HealthCare.gov.
- **Bankruptcy:** Chapter 7/13 in the US (US Courts); consumer proposal in Canada (OSB).

## Ch14 – Retirement
- **US:**
  - Social Security benefit formula and 2026 COLA. Source: SSA.
  - Medicare Part B 2026 standard premium. Source: CMS.
  - RMDs from age 73/75. Source: IRS.
- **Canada:**
  - CPP and OAS 2026 amounts, plus the OAS recovery tax (clawback threshold). Sources: Service Canada; CRA.
  - RRIF conversion by 71. Source: CRA.
  - Ontario Drug Benefit at 65. Source: Ontario Ministry of Health.
- **4% rule:** the Bengen / Trinity study rule of thumb.

## Ch15 – Death
- **US:**
  - Median funeral with viewing and burial. Source: NFDA 2023 General Price List study.
  - Federal estate tax exemption $15M (2026). Source: IRS / OBBBA 2025.
  - Step-up in basis (IRC §1014). Inherited IRA 10-year rule (SECURE Act).
  - Michigan has no estate or inheritance tax. Source: Michigan Treasury.
- **Canada:**
  - Deemed disposition at death; RRIF fully taxable without a spouse; TFSA tax-free. Source: CRA.
  - Ontario Estate Administration Tax: 1.5% above $50k. Source: Ontario Ministry of Finance.

## Ch16 – Scoreboard (model output, USD at 1.44)
| | Alex | Chris |
|---|---|---|
| Lifetime earnings | ≈ $4.5M | ≈ $3.0M |
| Income + payroll taxes | ≈ $1.15M | ≈ $0.78M |
| Taxes as a share of earnings | ≈ 25% | ≈ 25% |
| Health insurance | $300k+ in premiums | paid through taxes |
| Net worth at 65 | ≈ $1.72M | CA$2.15M ≈ $1.49M |
| Heirs receive | ≈ $1.47M | CA$1.66M ≈ $1.15M |

- The gap is ≈ $300k in Alex's favour.
- Caveats: one simulation, two places, one exchange rate. Results change with the city, career, health, the exchange rate and future laws.
