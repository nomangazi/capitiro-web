import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "debt-to-income-ratio";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** $90,000 income ($7,500 a month), 6.5% 30-year loan, $50,000 down, 1.1% tax, $1,500 insurance, 0.5% PMI, no HOA, back-end cap only. */
const CAPS = [
  { debts: "$750 (car, student loan, card)", at36: "$282,449 ($1,950)", at43: "$351,040 ($2,475)" },
  { debts: "$350 (car paid off)", at36: "$334,709 ($2,350)", at43: "$403,300 ($2,875)" },
  { debts: "$0 (all debts paid off)", at36: "$380,437 ($2,700)", at43: "$449,028 ($3,225)" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        <strong>Your debt-to-income ratio (DTI) is your monthly debt payments divided by your gross monthly income, and it is one of the first numbers a mortgage lender checks.</strong>{" "}
        On an assumed $90,000 income, a lender that caps DTI at 36% allows $2,700 a month of total debt payments. Every dollar of
        that already going to other loans is a dollar that cannot go to a mortgage, so a lower DTI means a bigger loan.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>DTI = monthly debt payments ÷ gross monthly income. On $7,500 of monthly income, $2,850 of debt payments is 38%.</li>
        <li>Lenders look at two versions: front-end (housing costs only) and back-end (housing plus all other debts).</li>
        <li>On the assumed household below, paying off a $400 monthly car loan lifts the maximum home price by $52,260 under a 36% back-end cap.</li>
        <li>Moving the cap from 36% to 43% adds $68,591 to the maximum price with $750 of other debts. Limits vary by lender and loan type.</li>
        <li>UK and EU lenders usually rely on income multiples and affordability checks rather than a published DTI limit.</li>
      </ul>
      <p>
        <small>
          Assumptions for every figure: $90,000 gross annual income ($7,500 a month); other debts of $750 a month (a $400 car loan,
          a $250 student loan and $100 of minimum card payments); a $50,000 down payment; a 30-year fixed loan at an assumed 6.5%;
          1.1% annual property tax, $1,500 a year of home insurance, 0.5% annual PMI when the loan is above 80% of the price, and no
          HOA fees. The rate is illustrative, not a current offer. The same arithmetic works in pounds or euros. Prices are rounded to the dollar.
        </small>
      </p>

      <h2>What is a debt-to-income ratio?</h2>
      <p>
        DTI measures how much of your pre-tax income is already committed to debt each month. Add up your monthly debt payments,
        then divide by your gross monthly income. The US Consumer Financial Protection Bureau explains the idea in its{" "}
        <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" target="_blank" rel="noopener noreferrer">guide to debt-to-income ratios</a>.
        Lenders use the ratio because it shows how much room is left in your budget before a new payment is added.
      </p>
      <p>
        In the example, the other debts total $400 + $250 + $100 = $750 a month. Income is $90,000 ÷ 12 = $7,500 a month. The
        debt-only DTI is $750 ÷ $7,500 = 10%. If a proposed mortgage payment of $2,100 is added, the total is $2,850, and
        $2,850 ÷ $7,500 = 38%.
      </p>

      <h2>What is the difference between front-end and back-end DTI?</h2>
      <ul>
        <li><strong>Front-end DTI</strong> (the housing ratio) counts only the housing payment: mortgage principal and interest, property tax, insurance, PMI and any HOA fees. In the example, $2,100 ÷ $7,500 = 28%.</li>
        <li><strong>Back-end DTI</strong> (the total ratio) adds your other monthly debt payments to the housing payment. In the example, ($2,100 + $750) ÷ $7,500 = 38%.</li>
      </ul>
      <p>
        Lenders can apply either or both. The back-end ratio is usually the stricter test once you carry other debts, because your
        car loan, student loan and credit cards all feed into it. The common 28/36 pairing of the two limits is covered in{" "}
        <Link href="/guides/how-much-house-can-i-afford">how much house you can afford</Link>, so this guide stays on the
        back-end ratio itself.
      </p>

      <h2>What counts as debt and income in DTI?</h2>
      <p>Practices differ by lender and loan program, but these are the usual treatments.</p>
      <ul>
        <li><strong>Debts usually counted:</strong> the proposed housing payment, car loans, student loans, personal loans, the minimum payment on credit cards and court-ordered payments such as child support.</li>
        <li><strong>Usually not counted:</strong> groceries, utilities, phone bills and subscriptions. They are real costs, but they are not credit obligations.</li>
        <li><strong>Income:</strong> gross (before tax) monthly income that a lender can document, such as salary, regular bonuses or overtime with a history, and sometimes rental or self-employment income averaged over time.</li>
      </ul>
      <p>
        Cards count at the minimum payment, not the balance, so a large card balance with a small minimum affects DTI less than a
        car loan with a high monthly payment, even though the balance is the bigger risk.
      </p>

      <h2>What DTI do lenders look for?</h2>
      <p>
        No single limit applies to every loan. Lenders set their own limits, and loan programs, credit scores, down payments and
        savings can all move the line. Figures such as 36% and 43% are frequently quoted guidelines, and some lenders approve
        higher ratios when other parts of the application are strong. Treat any number you read online as a starting point and ask
        a lender what applies to your loan.
      </p>
      <p>
        This guide uses 36% and 43% only as two illustrative back-end caps for comparison. They are assumptions, not a statement
        of what any particular lender will approve.
      </p>

      <h2>How does DTI cap your mortgage payment and loan size?</h2>
      <p>
        The back-end cap turns into a dollar limit on housing: the cap times your monthly income, minus your other debts. At a 36%
        cap, $7,500 × 0.36 = $2,700, minus $750 leaves $1,950 for the full housing payment. That payment includes tax, insurance
        and PMI, so the loan is smaller than the payment alone suggests. We used the{" "}
        <Link href="/calculators/home-affordability">home affordability calculator</Link> with only the back-end ratio applied
        (front-end set to 100% so it does not bind) to turn each payment into a maximum home price.
      </p>

      <h2>How much does DTI change what you can borrow?</h2>
      <table>
        <thead>
          <tr>
            <th>Other monthly debts</th>
            <th>Max price at 36% cap (max housing payment)</th>
            <th>Max price at 43% cap (max housing payment)</th>
          </tr>
        </thead>
        <tbody>
          {CAPS.map((row) => (
            <tr key={row.debts}>
              <td>{row.debts}</td>
              <td>{row.at36}</td>
              <td>{row.at43}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Two things stand out. First, the cap matters: at $750 of debts, 43% supports $68,591 more than 36%. Second, debts are
        expensive in buying power. Removing the $400 car payment lifts the 36% price from $282,449 to $334,709, a gain of $52,260,
        or about $13,065 of price for every $100 of monthly debt cleared. Clearing all $750 adds $97,988.
      </p>

      <h2>What does a real DTI example look like?</h2>
      <p>
        Take the assumed household. They earn $7,500 a month before tax and pay $750 on other debts. A lender with a 36% back-end
        cap allows total payments of $2,700, so housing can be at most $1,950. At 6.5% with $50,000 down, that supports a home of
        $282,449 (a loan of $232,449). They wanted a home with a $2,100 payment, which is a 38% back-end DTI. That is over the
        assumed cap, so they have three options: look for a lender or program with a higher limit, pay off the $400 car loan
        first, or look at cheaper homes.
      </p>
      <p>
        If they clear the car loan, the other debts fall to $350 and the same 36% cap allows $2,350 for housing. The $2,100
        payment now gives a back-end DTI of ($2,100 + $350) ÷ $7,500 = 32.7%, inside the cap. Whether it is worth using savings
        to clear the car loan depends on the loan&apos;s rate and your emergency fund.
      </p>

      <h2>How can you lower your DTI?</h2>
      <ul>
        <li><strong>Pay off small loans.</strong> A loan with a high monthly payment relative to its balance frees the most monthly room per dollar spent.</li>
        <li><strong>Stop adding debt before applying.</strong> A new car loan or card can shift the ratio, and lenders may check again before closing.</li>
        <li><strong>Raise documented income.</strong> A raise, a second earner on the application or a steady record of bonuses all add to the denominator.</li>
        <li><strong>Lower the housing payment.</strong> A larger down payment or a lower price shrinks the loan. See how rates change the payment in <Link href="/guides/mortgage-rates-and-affordability">mortgage rates and affordability</Link>.</li>
        <li><strong>Lower the payments on other debts.</strong> A longer term cuts the payment but usually raises total interest, so weigh the trade-off.</li>
      </ul>

      <h2>Is DTI used the same way in the UK and Europe?</h2>
      <p>
        Not in the same form. UK lenders generally look at how many times your income they will lend (a loan-to-income measure)
        and run an affordability assessment of your income against your committed spending. Lenders in EU countries also assess
        whether a borrower can afford repayments, and the tests and limits vary by country. Outside the US, DTI is still a useful
        way to see how much of your income is tied up, but your lender&apos;s own test decides what you can borrow.
      </p>

      <h2>How do you decide?</h2>
      <ul>
        <li><strong>1. Calculate both ratios.</strong> Use gross monthly income, your actual minimum payments and a realistic housing payment including tax and insurance.</li>
        <li><strong>2. Find the binding limit.</strong> Test the front-end and back-end limits a lender states, and see which one caps your payment.</li>
        <li><strong>3. Compare paying off debt with other uses of cash.</strong> Clearing a payment raises your price limit, but it should not drain your emergency fund.</li>
        <li><strong>4. Do not borrow up to the limit.</strong> A lender&apos;s maximum is not a budget. Run your own costs through the <Link href="/calculators/mortgage">mortgage calculator</Link> and decide what payment feels comfortable.</li>
        <li><strong>5. Ask for a pre-approval.</strong> It confirms the limits a real lender will apply to your file.</li>
      </ul>
      <p>This guide is general information, not financial advice. Limits and definitions vary by lender, loan program and country.</p>
    </GuideLayout>
  );
}
