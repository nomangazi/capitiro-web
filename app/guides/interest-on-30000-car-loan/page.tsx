import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "interest-on-30000-car-loan";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** $30,000 financed, fixed APR, no fees. Cells are [monthly payment, total interest] for 36 to 84 months. */
const RATES = [
  { apr: "4%", cells: [["$886", "$1,886"], ["$677", "$2,514"], ["$552", "$3,150"], ["$469", "$3,794"], ["$410", "$4,445"]] },
  { apr: "5%", cells: [["$899", "$2,369"], ["$691", "$3,162"], ["$566", "$3,968"], ["$483", "$4,787"], ["$424", "$5,617"]] },
  { apr: "6%", cells: [["$913", "$2,856"], ["$705", "$3,818"], ["$580", "$4,799"], ["$497", "$5,797"], ["$438", "$6,814"]] },
  { apr: "7%", cells: [["$926", "$3,347"], ["$718", "$4,483"], ["$594", "$5,642"], ["$511", "$6,826"], ["$453", "$8,034"]] },
  { apr: "9%", cells: [["$954", "$4,344"], ["$747", "$5,834"], ["$623", "$7,365"], ["$541", "$8,935"], ["$483", "$10,544"]] },
  { apr: "12%", cells: [["$996", "$5,871"], ["$790", "$7,921"], ["$667", "$10,040"], ["$587", "$12,228"], ["$530", "$14,485"]] },
  { apr: "15%", cells: [["$1,040", "$7,439"], ["$835", "$10,076"], ["$714", "$12,822"], ["$634", "$15,673"], ["$579", "$18,628"]] },
];

const TERM_HEADINGS = ["36 months", "48 months", "60 months", "72 months", "84 months"];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        On a $30,000 car loan at an assumed 7% APR over 60 months, you would pay{" "}
        <strong>$5,642 in interest, with a payment of $594 a month</strong>. Across the rates and terms below, the interest
        ranges from $1,886 to $18,628 on the same amount borrowed, so the rate and the length of the loan matter as much as the
        price.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>At an assumed 7% APR over 60 months, $30,000 costs $5,642 in interest, for $35,642 repaid in total.</li>
        <li>Over 60 months, moving from 7% to 9% APR adds $1,723 of interest, or about $29 a month.</li>
        <li>At 7%, stretching from 36 to 84 months adds $4,687 of interest.</li>
        <li>Borrowing less and paying extra both cut the total. Check for early repayment charges first.</li>
        <li>All rates here are examples chosen for illustration, not current offers or averages.</li>
      </ul>

      <h2>How much interest will I pay on $30,000?</h2>
      <p>
        The answer depends on two numbers besides the $30,000: the APR and the number of months. The table shows total interest,
        with the monthly payment underneath, for a fixed-rate loan with equal monthly payments. It assumes no fees, and that any
        tax or deposit is already settled, so exactly $30,000 is borrowed.
      </p>
      <table>
        <thead>
          <tr>
            <th>APR</th>
            {TERM_HEADINGS.map((term) => (
              <th key={term}>{term}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RATES.map((row) => (
            <tr key={row.apr}>
              <td>{row.apr}</td>
              {row.cells.map(([payment, interest], i) => (
                <td key={TERM_HEADINGS[i]}>
                  <strong>{interest}</strong>
                  <br />
                  {payment}/mo
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <small>
          Each cell shows total interest (bold) and the monthly payment. Interest is charged monthly at APR ÷ 12, and figures are
          rounded to the nearest dollar, so a payment multiplied by the months may differ slightly from the total. The arithmetic
          works the same for £30,000 or €30,000.
        </small>
      </p>
      <p>
        To use your own amount, rate, trade-in or sales tax, open the{" "}
        <Link href="/calculators/auto-loan">auto loan calculator with trade-in and tax</Link>.
      </p>

      <h2>How is car loan interest calculated?</h2>
      <p>
        Most car loans with equal payments charge interest on the balance you still owe. Each month, the lender works out the
        interest on that balance, and the rest of your payment reduces it. As the balance falls, less of each payment goes on
        interest and more on the loan itself. Total interest is simply all your payments added together, minus the $30,000 you
        borrowed. Some contracts calculate interest daily or use another method, so your agreement may give slightly different
        figures.
      </p>

      <h2>What does a worked example look like?</h2>
      <p>
        Take <strong>$30,000 at 7% APR for 60 months</strong>. The monthly rate is 7% ÷ 12, so the first month&apos;s interest is
        $175. The payment is $594, which leaves about $419 to reduce the balance. Here is how the five years unfold:
      </p>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Interest paid that year</th>
            <th>Balance at year end</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>$1,935</td><td>$24,807</td></tr>
          <tr><td>2</td><td>$1,560</td><td>$19,239</td></tr>
          <tr><td>3</td><td>$1,158</td><td>$13,268</td></tr>
          <tr><td>4</td><td>$726</td><td>$6,865</td></tr>
          <tr><td>5</td><td>$263</td><td>$0</td></tr>
        </tbody>
      </table>
      <p>
        About a third of the $5,642 is paid in the first year, when the balance is highest. That is why extra payments made early
        save more than the same payments made near the end.
      </p>

      <h2>How does the rate change the interest?</h2>
      <p>
        Over 60 months, going from 6% to 7% adds $843 of interest, and going from 7% to 9% adds $1,723. The gap between 4% and
        12% is $6,890. A small difference in APR is therefore worth shopping for, especially on a long loan.
      </p>
      <p>
        The rate you are offered can depend on your credit history, the age of the car, the term, the deposit and the lender. A
        practical step is to get a quote from a bank or credit union before you visit the dealer, then compare the APR and the
        total amount payable. If a dealer advertises a very low rate, check whether taking it means giving up a price discount.
      </p>

      <h2>How does the term change it?</h2>
      <p>
        A longer term lowers the payment but keeps you in debt, and paying interest, for more months. At 7% APR:
      </p>
      <ul>
        <li><strong>36 to 60 months:</strong> the payment falls by $332 and interest rises by $2,295.</li>
        <li><strong>60 to 72 months:</strong> the payment falls by $83 and interest rises by $1,184.</li>
        <li><strong>72 to 84 months:</strong> the payment falls by $58 and interest rises by $1,208.</li>
      </ul>
      <p>
        Each extra year buys a smaller drop in the payment. Long loans also pay down slowly, which raises the chance of owing more
        than the car is worth. Our comparison of{" "}
        <Link href="/guides/car-loan-48-vs-72-months">48-month and 72-month car loans</Link> covers that risk in detail. Lenders
        may also quote a different APR for each term, so compare the actual offers rather than one rate across the row.
      </p>

      <h2>How can you pay less interest?</h2>
      <p>
        <strong>Borrow less.</strong> At 7% over 60 months, a larger deposit or a cheaper car changes the figures like this:
      </p>
      <table>
        <thead>
          <tr>
            <th>Amount borrowed</th>
            <th>Monthly payment</th>
            <th>Total interest</th>
            <th>Interest saved</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$30,000</td><td>$594</td><td>$5,642</td><td>-</td></tr>
          <tr><td>$27,000</td><td>$535</td><td>$5,078</td><td>$564</td></tr>
          <tr><td>$24,000</td><td>$475</td><td>$4,514</td><td>$1,128</td></tr>
        </tbody>
      </table>
      <p>
        <strong>Pay extra.</strong> Adding $50 a month to the $594 payment on the $30,000 loan clears it in 55 months instead of 60
        and saves $533. Adding $100 clears it in 50 months and saves $972. This only works as shown if extra money comes straight
        off the balance and there is no charge for it. See{" "}
        <Link href="/guides/pay-off-car-loan-early">whether to pay off your car loan early</Link> before you start.
      </p>

      <h2>Is a flat rate the same as APR?</h2>
      <p>
        No. A flat rate charges interest on the original amount for the whole term, even though you are repaying it. A 7% flat
        rate on $30,000 over five years would be $10,500 of interest and a payment of $675, against $5,642 at 7% APR. That flat
        deal costs about the same as an APR of 12.5%. If a quote shows only a low percentage, ask for the APR and the total amount
        payable.
      </p>

      <h2>Does this work the same in the UK and EU?</h2>
      <p>
        The arithmetic does, but the products can differ. In the UK, car finance is often advertised with a representative
        APR, and EU adverts show a similar representative example. Either way, the advertised figure is an illustration, and the rate you are offered may be higher. In the UK, hire purchase (HP) and personal
        contract purchase (PCP) are common forms of car finance. PCP leaves a large optional final payment until the end, so its
        monthly payments and interest will not match the tables above. Compare the total amount payable, including that final
        payment and any fees.
      </p>

      <h2>How to decide what loan to take</h2>
      <ol>
        <li><strong>Set the budget first.</strong> Work out <Link href="/guides/how-much-car-can-i-afford">how much car you can afford</Link>, including insurance, fuel and repairs, before you choose a model.</li>
        <li><strong>Choose the shortest comfortable term.</strong> Leave room in your budget for surprises, then avoid adding months just to reach a lower payment.</li>
        <li><strong>Compare total interest, not only the payment.</strong> Ask each lender for the APR, the term, all fees and the total repayable.</li>
        <li><strong>Negotiate the price separately from the finance.</strong> A monthly figure can hide a higher price or a longer term.</li>
        <li><strong>Read the early repayment terms.</strong> They decide whether paying extra later will save what you expect.</li>
      </ol>
      <p>
        For official information on car finance, see the US{" "}
        <a href="https://www.consumerfinance.gov/" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau</a>{" "}
        or the UK{" "}
        <a href="https://www.fca.org.uk/consumers" target="_blank" rel="noopener noreferrer">Financial Conduct Authority consumer pages</a>.
      </p>
    </GuideLayout>
  );
}
