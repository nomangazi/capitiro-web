import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "should-you-refinance-car-loan";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** $25,000 left. Current: 9% APR, 48 months. New: 6% APR over 48 or 60 months. Fee of $300 paid in cash. */
const SCENARIOS = [
  { loan: "Keep the current loan (9%, 48 months)", payment: "$622", interest: "$4,862", paid: "$29,862", saved: "-" },
  { loan: "Refinance at 6%, 48 months", payment: "$587", interest: "$3,182", paid: "$28,482", saved: "$1,380" },
  { loan: "Refinance at 6%, 60 months", payment: "$483", interest: "$3,999", paid: "$29,299", saved: "$563" },
];

/** Same $25,000 and 48 months, starting at 9% APR, with a $300 fee. */
const RATE_DROPS = [
  { apr: "8%", monthly: "$12", saved: "$567", net: "$267", months: "26" },
  { apr: "7%", monthly: "$23", saved: "$1,127", net: "$827", months: "13" },
  { apr: "6%", monthly: "$35", saved: "$1,680", net: "$1,380", months: "9" },
  { apr: "5%", monthly: "$46", saved: "$2,227", net: "$1,927", months: "7" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        Refinancing a car loan is usually worth a look when you can get a lower APR, keep the term no longer than the months you
        have left, and save more than the fees.{" "}
        <strong>
          With $25,000 and 48 months left, moving from an assumed 9% APR to 6% over 48 months saves $35 a month and $1,380 after an
          assumed $300 fee.
        </strong>{" "}
        Stretch the new loan to 60 months and much of that saving disappears.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>A lower rate over the same remaining term cuts both the payment and the interest; the total cost falls only if that saving beats the fees.</li>
        <li>A longer term cuts the payment more, but you pay interest for longer.</li>
        <li>In the example, 60 months lowers the payment to $483 but costs $817 more interest than 48 months at the same 6%.</li>
        <li>Compare what is left to pay on each loan, including every fee, not only the monthly payment.</li>
      </ul>
      <p>
        <small>
          All rates and fees here are assumed for illustration, not current offers or averages. Examples use fixed rates, equal
          monthly payments and interest charged monthly at APR ÷ 12. Figures are rounded to the nearest dollar. The same logic applies
          in pounds or euros, though UK and EU APRs are calculated differently and include some fees.
        </small>
      </p>

      <h2>When does refinancing a car loan save money?</h2>
      <p>
        Refinancing means a new loan pays off your old one, with its own APR and term. It tends to help when your credit record has
        improved or market rates have fallen, when your first loan was expensive, and when plenty of balance and time remain.
      </p>
      <p>
        The timing matters. Here the same move from 9% to 6%, with a $300 fee and no change to the months left, is tried at three
        stages:
      </p>
      <table>
        <thead>
          <tr>
            <th>Balance and months left</th>
            <th>Monthly saving</th>
            <th>Interest saved</th>
            <th>Saving after the fee</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$25,000, 48 months</td><td>$35</td><td>$1,680</td><td>$1,380</td></tr>
          <tr><td>$15,000, 30 months</td><td>$21</td><td>$616</td><td>$316</td></tr>
          <tr><td>$8,000, 18 months</td><td>$11</td><td>$197</td><td>-$103 (a loss)</td></tr>
        </tbody>
      </table>
      <p>
        Near the end of a loan, even a clearly lower rate may not cover the fee. Each row is a separate example, not one loan
        followed over time.
      </p>

      <h2>What does a worked example look like?</h2>
      <p>
        Say you owe <strong>$25,000 at 9% APR with 48 months left</strong>. The payment is $622, and $4,862 of interest is still
        to come. A new lender offers an assumed 6% APR for either 48 or 60 months, with a $300 fee paid in cash.
      </p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Monthly payment</th>
            <th>Remaining interest</th>
            <th>Remaining total paid, including fee</th>
            <th>Saving vs current</th>
          </tr>
        </thead>
        <tbody>
          {SCENARIOS.map((row) => (
            <tr key={row.loan}>
              <td>{row.loan}</td>
              <td>{row.payment}</td>
              <td>{row.interest}</td>
              <td>{row.paid}</td>
              <td>{row.saved}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        In the first month, interest drops from $188 on the old loan to $125 on the new one. With the 48-month offer, you finish on
        the same date as before.
      </p>
      <p>
        <strong>How long until the fee pays for itself?</strong> On the 48-month offer, $300 divided by the $35 monthly saving is
        about 8.6 months, so you are ahead on payments from month 9. On the 60-month offer the payment falls by $139, so the same
        sum gives about 2.2 months. That faster figure is misleading, because most of the extra drop comes from repaying more
        slowly, not from paying less.
      </p>
      <p>
        To check your own offer, open the <Link href="/calculators/auto-loan">auto loan calculator</Link>. Enter your payoff
        balance as the vehicle price, set the down payment, trade-in, sales tax and fees to zero, then enter the new APR and
        term. It offers terms of 36, 48, 60, 72 and 84 months. Add any refinance fee yourself.
      </p>

      <h2>Does extending the term cost more?</h2>
      <p>
        Usually it costs more than a shorter loan at the same rate. In the example, the 60-month refinance costs $3,999 in
        interest against $3,182 over 48 months. It still beats the 9% loan, but only by $563 after the fee. At 72 months and 6%,
        interest rises to $4,831, so after the fee you would pay more than by keeping the current loan.
      </p>
      <p>
        A lower rate does not guarantee a lower total. For this balance, a 60-month loan costs the same interest as the current
        48-month one at about 7.2% APR, before fees. A 60-month offer somewhat above that could still lower your payment
        while costing more overall.
      </p>
      <p>
        A longer loan also pays down slowly. After 12 months, the balance would be $20,580 on the 60-month loan, compared with
        $19,299 on the 48-month refinance and $19,564 on the old loan. That raises the chance of owing more than the car is worth.
        See <Link href="/guides/upside-down-car-loan">upside-down car loans and negative equity</Link>, and our{" "}
        <Link href="/guides/car-loan-48-vs-72-months">48 vs 72 month car loan comparison</Link>.
      </p>
      <p>
        If you need the lower required payment as a safety net, you could take 60 months and keep paying the 48-month payment of $587.13. The loan would then
        end in 48 months with $3,182 of interest, the same as the shorter loan. This assumes the rate is identical for both terms,
        extra money goes straight to the balance and there is no charge for paying early. Read more on{" "}
        <Link href="/guides/pay-off-car-loan-early">paying off a car loan early</Link>.
      </p>

      <h2>How much lower does the rate need to be?</h2>
      <p>
        There is no fixed rule. It depends on the balance, the months left and the fees. Here is the $25,000, 48-month example at
        different new rates:
      </p>
      <table>
        <thead>
          <tr>
            <th>New APR (from 9%)</th>
            <th>Monthly saving</th>
            <th>Interest saved</th>
            <th>Saving after $300 fee</th>
            <th>Months to break even</th>
          </tr>
        </thead>
        <tbody>
          {RATE_DROPS.map((row) => (
            <tr key={row.apr}>
              <td>{row.apr}</td>
              <td>{row.monthly}</td>
              <td>{row.saved}</td>
              <td>{row.net}</td>
              <td>{row.months}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>What fees and costs should you count?</h2>
      <ul>
        <li><strong>Lender fees</strong> for setting up the new loan.</li>
        <li><strong>Title, registration or lien fees</strong> to record the new lender, where they apply.</li>
        <li><strong>Early repayment charges</strong> on the old loan. Read the agreement and ask for a written payoff or settlement figure.</li>
        <li><strong>Add-ons</strong> such as gap cover or an extended warranty. Check whether they continue, end or qualify for a partial refund.</li>
        <li><strong>Lost benefits</strong> such as a promotional rate or a discount tied to the original finance.</li>
      </ul>
      <p>
        Adding a fee to the new loan means you pay interest on it too. Rolling the $300 into the 48-month refinance raises the
        payment to $594, and the saving against the current loan falls from $1,380 to $1,342.
      </p>

      <h2>Does refinancing hurt your credit score?</h2>
      <p>
        It can lower it a little for a while. A lender will normally check your credit, and a new account replaces an old one.
        The effect depends on your file and the scoring model. Some models count several car loan applications made
        within a short period as one search, so it can help to gather quotes close together. Where a lender offers an eligibility
        check that does not affect your score, start there. Paying the new loan on time matters, and so does avoiding a gap: keep
        paying the old loan until the lender confirms it is settled. If a mortgage application is coming soon, consider waiting.
      </p>

      <h2>When might you not be able to refinance?</h2>
      <p>
        Lenders may decline an old or high-mileage car, a small balance, or a loan larger than the car&apos;s value. If your
        credit or income has weakened, you may be offered a higher rate.
      </p>
      <p>
        In the UK, hire purchase (HP) and personal contract purchase (PCP) agreements work differently from a standard loan, and
        PCP has a large optional final payment. Ask for a settlement figure and compare the total amount payable. In the EU, early
        repayment rights and any compensation to the lender depend on consumer credit rules that vary in detail by country.
      </p>

      <h2>How to decide</h2>
      <ol>
        <li><strong>Gather your figures.</strong> Find the payoff balance, APR, months left, payment and any early repayment charge.</li>
        <li><strong>Get more than one quote.</strong> Ask for the APR, term, fees and total repayable in writing.</li>
        <li><strong>Match the term first.</strong> Compare offers at your remaining months or fewer, then look at longer ones.</li>
        <li><strong>Add up what is left to pay.</strong> Current payment × months left, against new payment × new months plus fees.</li>
        <li><strong>Check break-even.</strong> Make sure you expect to keep the loan well past it.</li>
        <li><strong>Confirm the payoff.</strong> Check that the old account shows a zero balance and the lien or finance record is updated.</li>
      </ol>
      <p>
        For official
        information on car finance, see the US{" "}
        <a href="https://www.consumerfinance.gov/consumer-tools/auto-loans/" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau auto loan pages</a>{" "}
        or the UK{" "}
        <a href="https://www.fca.org.uk/consumers" target="_blank" rel="noopener noreferrer">Financial Conduct Authority consumer pages</a>.
      </p>

      <h2>Frequently asked questions</h2>
      <h3>How soon can you refinance a car loan?</h3>
      <p>
        It depends on the lender and your contract. Some want a few payments made or the title paperwork completed first.
      </p>
      <h3>Is it worth refinancing near the end of a loan?</h3>
      <p>
        Often not. In the example with $8,000 and 18 months left, moving from 9% to 6% saves $197 in interest, which is less than
        a $300 fee.
      </p>
    </GuideLayout>
  );
}
