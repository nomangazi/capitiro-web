import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "true-cost-of-owning-a-home";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        The monthly cost of owning a home is more than the mortgage bill. <strong>On top of the loan, you pay property tax,
        insurance, any HOA dues, utilities, and a steady stream of maintenance and repairs.</strong> In the example below, a
        $2,023 principal and interest payment becomes about $3,323 a month once those costs are included. This guide covers the
        costs that sit beyond the mortgage payment, so you can budget for them before you buy.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>On an assumed $400,000 home with 20% down, principal and interest is <strong>$2,022.62</strong> a month, but tax, insurance and HOA lift the lender-style payment to $2,689.28.</li>
        <li>Adding maintenance at 1% of the home&apos;s value a year ($333.33 a month) and $300 a month of utilities brings the all-in cost to <strong>$3,322.62</strong>. At 2% maintenance it is $3,655.95.</li>
        <li>Principal and interest is only about 61% of the all-in cost at the 1% guideline, and about 55% at 2%.</li>
        <li>Maintenance is lumpy: the monthly figure is an average, so the practical move is to save it every month rather than wait for a bill.</li>
        <li>Reserving $633 a month for upkeep and utilities cuts the price a $120,000 income supports under the 28% guideline from $400,000 to about $327,789.</li>
      </ul>
      <p>
        <small>
          Assumptions for every figure, all illustrative and not quotes or forecasts: $400,000 home price, 20% down ($80,000) unless
          stated, a 30-year fixed loan at 6.5%, property tax of 1.1% of the price a year, homeowners insurance of $1,800 a year, HOA
          dues of $150 a month, a 0.5% PMI rate where PMI applies, and $300 a month for utilities. Maintenance uses the 1% and 2%
          of home value per year guidelines. Figures are calculated before rounding, so a column can differ from its total by a cent.
        </small>
      </p>

      <h2>What does it really cost to own a home each month?</h2>
      <p>
        The bill has three layers. The first is <strong>principal and interest</strong>, fixed by your loan. The second is
        the rest of the payment a lender sees: property tax, insurance, PMI and HOA dues, covered in our guide to the{" "}
        <Link href="/guides/mortgage-payment-with-taxes-insurance-pmi">mortgage payment with taxes, insurance and PMI</Link>. The
        third layer is what this guide adds, and no lender collects it: <strong>maintenance, repairs and utilities</strong>. You pay
        these directly, and they never appear on a mortgage statement.
      </p>
      <table>
        <thead>
          <tr>
            <th>Line item</th>
            <th>How it is calculated</th>
            <th>Per month</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Principal and interest</td><td>$320,000 at 6.5% over 360 payments</td><td>$2,022.62</td></tr>
          <tr><td>Property tax</td><td>1.1% × $400,000 ÷ 12</td><td>$366.67</td></tr>
          <tr><td>Homeowners insurance</td><td>$1,800 ÷ 12</td><td>$150.00</td></tr>
          <tr><td>PMI</td><td>None at 20% down</td><td>$0.00</td></tr>
          <tr><td>HOA dues</td><td>Assumed</td><td>$150.00</td></tr>
          <tr><td><strong>Subtotal: what a lender sees</strong></td><td></td><td><strong>$2,689.28</strong></td></tr>
          <tr><td>Maintenance and repairs</td><td>1% × $400,000 ÷ 12</td><td>$333.33</td></tr>
          <tr><td>Utilities</td><td>Assumed</td><td>$300.00</td></tr>
          <tr><td><strong>All-in monthly cost</strong></td><td></td><td><strong>$3,322.62</strong></td></tr>
        </tbody>
      </table>
      <p>
        Costs beyond principal and interest come to $1,300 a month, about 64% on top of the loan payment. Over a year the all-in
        cost is $39,871.41.
      </p>

      <h2>How much should you budget for home maintenance?</h2>
      <p>
        A common guideline is to set aside <strong>1% to 2% of the home&apos;s value each year</strong> for maintenance and repairs.
        It is a rule of thumb, not a fact: real spending depends on the home&apos;s age, condition, climate and how much you do
        yourself. A new build may need little in the first few years, and an older home may need more.
      </p>
      <table>
        <thead>
          <tr>
            <th>Home price</th>
            <th>1% a year, per month</th>
            <th>2% a year, per month</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$250,000</td><td>$208.33</td><td>$416.67</td></tr>
          <tr><td>$400,000</td><td>$333.33</td><td>$666.67</td></tr>
          <tr><td>$600,000</td><td>$500.00</td><td>$1,000.00</td></tr>
        </tbody>
      </table>
      <p>
        On the $400,000 example, that is $4,000 to $8,000 a year, or $40,000 to $80,000 over 10 years. Spending does not arrive in
        equal slices. A year with nothing can be followed by a year with a major repair, which is why a monthly set-aside works
        better than a one-off cushion. Our <Link href="/guides/sinking-funds">sinking funds guide</Link> shows how to split a
        lumpy cost into a monthly amount.
      </p>

      <h2>How do HOA dues and utilities add up?</h2>
      <p>
        <strong>HOA dues</strong> are charged by a homeowners association, usually for shared spaces or services. They are set by
        the association and can rise. The $150 a month here is an assumption: ask for the actual figure and for the
        association&apos;s budget before you commit.
      </p>
      <p>
        <strong>Utilities</strong> usually include electricity, heating, water, trash and internet. A bigger home generally costs
        more to heat and cool than a small rental, so do not assume your current bills will carry over. Ask the seller for recent
        bills, and treat our $300 a month as a placeholder. Over a year, HOA dues and utilities come to $5,400 in this example.
      </p>

      <h2>Mortgage payment vs all-in cost: what changes with a smaller down payment?</h2>
      <p>
        PMI adds another line when you put down less than 20%. The same $400,000 home with 5% down ($20,000) means a $380,000 loan
        and, at an assumed 0.5% PMI rate, $158.33 a month for 135 months until the balance reaches 78% of the original value.
      </p>
      <table>
        <thead>
          <tr>
            <th>Per month</th>
            <th>20% down</th>
            <th>5% down</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Principal and interest</td><td>$2,022.62</td><td>$2,401.86</td></tr>
          <tr><td>Tax, insurance and HOA</td><td>$666.67</td><td>$666.67</td></tr>
          <tr><td>PMI</td><td>$0.00</td><td>$158.33</td></tr>
          <tr><td>Mortgage-style subtotal</td><td>$2,689.28</td><td>$3,226.86</td></tr>
          <tr><td>Maintenance (1%) and utilities</td><td>$633.33</td><td>$633.33</td></tr>
          <tr><td><strong>All-in cost</strong></td><td><strong>$3,322.62</strong></td><td><strong>$3,860.19</strong></td></tr>
        </tbody>
      </table>
      <p>
        Upkeep and utilities do not depend on how much you borrowed. They are the same $633.33 in both columns, which is why a small
        down payment leaves less room for surprises.
      </p>

      <h2>How does this change how much house you can afford?</h2>
      <p>
        The 28% guideline caps the housing payment at 28% of gross income, and lenders count tax, insurance, PMI and HOA in it. They
        do not count upkeep or utilities. Suppose a $120,000 income ($10,000 a month), no other debts, $80,000 down and the assumptions
        above. The 28% limit is $2,800 a month, and the maximum price is $400,000. The payment is then $2,689.28, or 26.9% of income, but
        the all-in cost of $3,322.62 is 33.2% of income.
      </p>
      <p>
        If you instead set aside $633.33 a month for upkeep and utilities out of that $2,800, the housing budget falls to $2,166.67 and
        the maximum price falls to about <strong>$327,789</strong>, $72,211 less. Holding the $633.33 fixed is cautious, since a
        cheaper home would cost less to maintain. Reserving only the $333.33 maintenance figure gives about $369,240, $30,760 less.
        Either way, the lender&apos;s maximum is not the same as a comfortable budget. Our guide on{" "}
        <Link href="/guides/rent-vs-buy">renting versus buying</Link> shows how these costs compare with paying rent.
      </p>

      <h2>Do the UK and Europe have the same costs?</h2>
      <p>
        The categories are similar, but several names and rules differ. PMI as described here is a US product; other countries have their own lender insurance for high-LTV loans, so check your lender’s terms.
        In the UK, <strong>council tax</strong> takes the place of US property tax and is paid by whoever lives in the home, so
        renters pay it too. The{" "}
        <a href="https://www.gov.uk/council-tax" target="_blank" rel="noopener noreferrer">GOV.UK council tax page</a> explains how it
        works. Buildings insurance is usually required by the lender, and leaseholders often pay a service charge as well. Property
        taxes and insurance in other European countries vary by country and region, so use your local figures. Set PMI to zero in
        the calculator for a non-US estimate.
      </p>

      <h2>How do you budget for the true cost of owning?</h2>
      <ol>
        <li>Price the full monthly payment, including tax, insurance and HOA, not only principal and interest. The <Link href="/calculators/home-affordability">home affordability calculator</Link> does this for you.</li>
        <li>Add maintenance at 1% to 2% of the home&apos;s value a year, divided by 12. Use the higher figure for an older home.</li>
        <li>Estimate utilities from the seller&apos;s recent bills or local providers, not from your current rental.</li>
        <li>Open a separate savings account and pay the maintenance figure into it every month. Our <Link href="/guides/emergency-fund-size">emergency fund guide</Link> covers the cushion that sits beside it.</li>
        <li>Check that the all-in cost, not just the lender payment, fits your income with room left for saving.</li>
      </ol>

      <h2>Frequently asked questions</h2>
      <h3>What is the monthly cost of owning a house?</h3>
      <p>
        It is the mortgage payment plus property tax, insurance, any HOA dues, utilities and a maintenance set-aside. On the
        assumed $400,000 home with 20% down, that is $3,322.62 a month with maintenance at 1% a year, against $2,022.62 for principal
        and interest alone.
      </p>
      <h3>How much is home maintenance per month?</h3>
      <p>
        Under the 1% to 2% guideline, a $400,000 home costs $333.33 to $666.67 a month. It is an average: the real cost arrives in
        uneven amounts, and a new home may need less than an older one.
      </p>
      <h3>What are the hidden costs of homeownership?</h3>
      <p>
        The most commonly overlooked are maintenance, repairs, higher utility bills, HOA dues and increases in tax and insurance.
        One-off costs such as closing costs are covered in our <Link href="/guides/rent-vs-buy">rent vs buy guide</Link>.
      </p>
      <p>
        All figures in this guide are illustrations based on the stated assumptions, not offers, quotes or advice. For general home
        buying information, see the{" "}
        <a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer">
          Consumer Financial Protection Bureau&apos;s Owning a Home tools
        </a>
        .
      </p>
    </GuideLayout>
  );
}
