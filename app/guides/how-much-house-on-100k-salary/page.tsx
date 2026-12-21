import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "how-much-house-on-100k-salary";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        <strong>On a $100,000 salary, the common 28/36 guideline points to a home price of roughly $370,000 with 20% down, or about $316,000 with 10% down.</strong>{" "}
        Those figures use assumed costs, and your own rate, taxes and debts can move the answer by tens of thousands of dollars.
        Below you will see the math step by step, tables by debt level and rate, and how to pick a number you are comfortable with.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>$100,000 a year is $8,333.33 a month before tax. The 28% limit gives a maximum housing payment of $2,333.33.</li>
        <li>With assumed costs (6.5%, 30 years, 20% down), that payment supports a home price of about $369,706.</li>
        <li>With 10% down and PMI, the same payment supports about $316,367, which is $53,339 less.</li>
        <li>Existing debts only matter once they pass about $667 a month. Above that, the 36% limit takes over.</li>
        <li>The number is a ceiling, not a target. Many buyers choose a lower price to keep room for savings.</li>
      </ul>

      <h2>What does a $100k salary mean in monthly terms?</h2>
      <p>
        Lenders measure your income before tax. So $100,000 a year becomes $8,333.33 a month. They then apply two limits:
      </p>
      <ul>
        <li><strong>Front-end (28%):</strong> housing costs of at most $2,333.33 a month.</li>
        <li><strong>Back-end (36%):</strong> housing plus other debts of at most $3,000 a month.</li>
      </ul>
      <p>
        Housing costs here mean principal and interest, property tax, insurance, and PMI if you put down less than 20%. HOA fees
        count too. For the full rule, see our guide on{" "}
        <Link href="/guides/how-much-house-can-i-afford">how much house you can afford</Link>. These ratios are guidelines, and
        some loan programs allow higher ones.
      </p>

      <h2>What assumptions do these numbers use?</h2>
      <p>
        <strong>Every figure below is hypothetical.</strong> They are not quotes and not forecasts. We assume:
      </p>
      <ul>
        <li>A 30-year fixed loan at 6.5% (we vary this later).</li>
        <li>Property tax of 1.1% of the home price a year.</li>
        <li>Home insurance of $1,500 a year ($125 a month).</li>
        <li>PMI of 0.5% of the loan a year when you put down less than 20%.</li>
        <li>No HOA fees, unless stated.</li>
      </ul>
      <p>
        These use the same default rate and costs as our{" "}
        <Link href="/calculators/home-affordability">home affordability calculator</Link>. Enter the down payment and debts from each row to reproduce it.
      </p>

      <h2>How much house can I afford with 20% or 10% down?</h2>
      <p>
        With no other debts, the 28% limit is the lower one, so the payment cap is $2,333.33. The table shows what that cap buys.
      </p>
      <table>
        <thead>
          <tr>
            <th>Down payment</th>
            <th>Max home price</th>
            <th>Cash down</th>
            <th>Loan</th>
            <th>Monthly breakdown</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>20%</td>
            <td><strong>$369,706</strong></td>
            <td>$73,941</td>
            <td>$295,765</td>
            <td>$1,869 P&amp;I + $339 tax + $125 insurance</td>
          </tr>
          <tr>
            <td>10%</td>
            <td><strong>$316,367</strong></td>
            <td>$31,637</td>
            <td>$284,731</td>
            <td>$1,800 P&amp;I + $290 tax + $125 insurance + $119 PMI</td>
          </tr>
        </tbody>
      </table>
      <p>
        The 10% buyer needs about $42,300 less cash up front but buys a home that costs $53,339 less. PMI takes $119 a month of the
        budget and the loan is larger. Our guide to{" "}
        <Link href="/guides/how-much-down-payment-for-a-house">how much down payment you need</Link> compares 5%, 10% and 20% in
        more detail.
      </p>

      <h2>How do existing debts change the answer?</h2>
      <p>
        Car loans, student loans and card minimums count toward the 36% limit. The back-end limit leaves $3,000 for housing and
        debts combined. The two limits are equal when debts are $666.67 a month. Below that, debts do not change your price.
        Above it, each extra dollar of debt takes a dollar from your housing budget.
      </p>
      <table>
        <thead>
          <tr>
            <th>Other monthly debts</th>
            <th>Max housing payment</th>
            <th>Max price, 20% down</th>
            <th>Max price, 10% down</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$0</td><td>$2,333.33</td><td>$369,706</td><td>$316,367</td></tr>
          <tr><td>$300</td><td>$2,333.33</td><td>$369,706</td><td>$316,367</td></tr>
          <tr><td>$600</td><td>$2,333.33</td><td>$369,706</td><td>$316,367</td></tr>
          <tr><td>$1,000</td><td>$2,000.00</td><td>$313,902</td><td>$268,614</td></tr>
          <tr><td>$1,200</td><td>$1,800.00</td><td>$280,419</td><td>$239,962</td></tr>
        </tbody>
      </table>
      <p>
        Going from $600 to $1,200 of debt cuts the 20%-down price by $89,288. Paying off a car loan before you apply can lift your
        range more than a raise would. Read{" "}
        <Link href="/guides/debt-to-income-ratio">how debt-to-income ratio works</Link> for the details.
      </p>

      <h2>How do interest rates change a $100k budget?</h2>
      <p>
        The rate sets how much loan each dollar of payment can carry. We keep debts at $0 and compare three assumed rates:
      </p>
      <table>
        <thead>
          <tr>
            <th>Assumed rate</th>
            <th>Max price, 20% down</th>
            <th>Max price, 10% down</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>5.5%</td><td>$404,532</td><td>$344,957</td></tr>
          <tr><td>6.5%</td><td>$369,706</td><td>$316,367</td></tr>
          <tr><td>7.5%</td><td>$339,202</td><td>$291,160</td></tr>
        </tbody>
      </table>
      <p>
        Each one-point rise removes about $30,500 to $34,800 at 20% down. For more on rates, see{" "}
        <Link href="/guides/mortgage-rates-and-affordability">how mortgage rates change what you can afford</Link>.
      </p>

      <h2>Does where I live change the number?</h2>
      <p>
        Yes. Property tax and HOA fees vary a lot by location. Holding everything else at the 20%-down case:
      </p>
      <ul>
        <li>At an assumed 0.6% property tax, the max price is $397,429.</li>
        <li>At 1.1% (our base case), it is $369,706.</li>
        <li>At 2.0%, it falls to $328,464.</li>
        <li>With a $300 monthly HOA fee at 1.1%, it falls to $319,482.</li>
      </ul>
      <p>
        These are examples, not averages for any state. Use your area&apos;s actual tax rate. Our{" "}
        <Link href="/guides/mortgage-payment-with-taxes-insurance-pmi">guide to taxes, insurance and PMI in your payment</Link>{" "}
        shows how each piece adds up.
      </p>

      <h2>What is a worked example?</h2>
      <p>
        Say you earn $100,000, pay $1,000 a month on a car loan and student loans, and plan to put 20% down at 6.5%.
      </p>
      <ol>
        <li>Monthly income: $100,000 ÷ 12 = $8,333.33.</li>
        <li>Front-end limit: 28% × $8,333.33 = $2,333.33.</li>
        <li>Back-end limit: 36% × $8,333.33 = $3,000, minus $1,000 of debts = $2,000.</li>
        <li>The lower figure wins, so the housing budget is $2,000.</li>
        <li>That supports a home price of about $313,902 with a $62,780 down payment and a $251,121 loan.</li>
        <li>The payment: $1,587 P&amp;I + $288 tax + $125 insurance = $2,000.</li>
      </ol>
      <p>
        Paying off the $1,000 of debts first would move you back to the 28% limit and a price near $369,706. The{" "}
        <Link href="/calculators/mortgage">mortgage calculator</Link> lets you test any price against the full monthly payment.
      </p>

      <h2>How should I decide how much to spend?</h2>
      <p>
        <strong>Being approved for a loan is not the same as being able to afford it.</strong> A lender looks at ratios. It does
        not know your child care, commute or savings goals. Consider these steps:
      </p>
      <ul>
        <li><strong>Start from your take-home pay.</strong> The 28% limit uses pre-tax income. Check the payment against what actually lands in your account.</li>
        <li><strong>Test a lower limit.</strong> At 25% instead of 28%, the 20%-down price in our base case is about $327,853, about $41,854 less than the base case.</li>
        <li><strong>Plan for closing costs.</strong> If we assume 3% of the price, that is about $11,091 on a $369,706 home. Cash needed with 20% down is then about $85,032.</li>
        <li><strong>Keep an emergency fund after closing.</strong> Do not spend every dollar on the down payment. See our guide on <Link href="/guides/emergency-fund-size">how big an emergency fund should be</Link>.</li>
        <li><strong>Budget for upkeep.</strong> Repairs, utilities and maintenance are not in the lender&apos;s ratios.</li>
      </ul>

      <h2>What about the UK and Europe?</h2>
      <p>
        UK lenders more often look at a multiple of your income, plus a test of what you could pay if rates rose. As a loose
        guideline, you may see multiples of around 4 to 4.5 times income, but lenders differ and criteria change. On a £50,000
        income, that range would be £200,000 to £225,000. Rules vary across EU countries, so check with a local lender. PMI as
        described here is a US product.
      </p>

      <h2>Where can I check my number?</h2>
      <p>
        Enter your income, debts, down payment and rate into the{" "}
        <Link href="/calculators/home-affordability">home affordability calculator</Link>. For official background on
        mortgages and home buying, the Consumer Financial Protection Bureau has a{" "}
        <a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer">home buying guide</a>.
        This guide is general information, not financial advice.
      </p>
    </GuideLayout>
  );
}
