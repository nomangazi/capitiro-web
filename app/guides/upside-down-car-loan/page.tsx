import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "upside-down-car-loan";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** Assumed $30,000 car, 7% APR, no tax or fees. Trade-in worth $14,000 with $18,000 owed ($4,000 negative equity). */
const COMPARE = [
  { option: "Roll $4,000 in, 60 months", financed: "$34,000.00", payment: "$673.24", interest: "$6,394.45", cash: "$0" },
  { option: "Clear the gap first, 60 months", financed: "$30,000.00", payment: "$594.04", interest: "$5,642.16", cash: "$4,000" },
  { option: "Roll $4,000 in, 72 months", financed: "$34,000.00", payment: "$579.67", interest: "$7,735.97", cash: "$0" },
  { option: "Clear the gap first, 72 months", financed: "$30,000.00", payment: "$511.47", interest: "$6,825.85", cash: "$4,000" },
];

/** Loan balance against assumed car values: $24,000 after 12 months, $21,000 after 24 months. */
const BALANCES = [
  { option: "Roll in, 60 months", y1: "$28,114.67", gap1: "Owes $4,114.67 more than the car is worth", y2: "$21,803.89", gap2: "Owes $803.89 more than the car is worth" },
  { option: "Roll in, 72 months", y1: "$29,274.30", gap1: "Owes $5,274.30 more than the car is worth", y2: "$24,206.98", gap2: "Owes $3,206.98 more than the car is worth" },
  { option: "Clear first, 60 months", y1: "$24,807.06", gap1: "Owes $807.06 more than the car is worth", y2: "$19,238.72", gap2: "Car is worth $1,761.28 more than the loan" },
  { option: "Clear first, 72 months", y1: "$25,830.26", gap1: "Owes $1,830.26 more than the car is worth", y2: "$21,359.10", gap2: "Owes $359.10 more than the car is worth" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        An upside-down car loan means you owe more on the car than it is worth, which is also called negative equity. If you
        trade the car in and roll that gap into a new loan, you borrow the shortfall again, with interest.{" "}
        <strong>
          On an assumed $30,000 car at 7%, rolling $4,000 of negative equity into the new loan adds $79.20 a month over 60
          months and $752.29 of interest.
        </strong>{" "}
        This guide shows how to check your position, what rolling the gap in really costs, and ways out.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>Negative equity is the loan payoff minus the car&apos;s market value. Owing $18,000 on a $14,000 car is $4,000 of negative equity.</li>
        <li>Rolling it into a new $30,000 purchase makes the loan $34,000. At 7% over 60 months the payment is $673.24, against $594.04 with no negative equity.</li>
        <li>Stretching the rolled-in loan to 72 months lowers the payment to $579.67 but raises interest to $7,735.97, which is $1,341.52 more than the 60-month version.</li>
        <li>With the gap rolled in, the example loan is still $4,114.67 above the assumed car value after 12 months on a 60-month term.</li>
        <li>The cheapest fixes are usually paying the gap down, waiting, or choosing a cheaper car. Rolling it in is the costliest.</li>
      </ul>
      <p>
        <small>
          Every figure is illustrative, not a forecast or an offer. Assumptions: you owe $18,000 on a car worth $14,000, you buy
          a $30,000 car at a fixed 7% APR (an example rate, not a current offer) with equal monthly payments, and there is no sales
          tax, fees or down payment. The new car is assumed to be worth $24,000 after 12 months and $21,000 after 24 months.
          Those values are assumptions, not market data, and real depreciation varies by model and market. Figures were
          calculated with the same maths as the <Link href="/calculators/auto-loan">auto loan calculator</Link> and are rounded
          to the cent.
        </small>
      </p>

      <h2>What does upside down on a car loan mean?</h2>
      <p>
        You are upside down when your loan payoff is higher than what the car would sell for. It happens because cars lose
        value fastest early on, while a loan with little down and a long term shrinks slowly at first, since early payments are
        mostly interest. Rolling earlier negative equity into a new loan, a small deposit and a long term all make it more
        likely. Being upside down costs nothing by itself if you keep the car and keep paying. It becomes a problem when you
        want to sell or trade the car, or if it is written off.
      </p>

      <h2>How do you work out if you have negative equity?</h2>
      <p>
        Take your payoff amount from the lender, not the balance on your last statement, because the payoff includes interest
        up to the settlement date. Then check what the car is worth by looking at listings for similar cars and any trade-in
        offers you can get. Subtract the value from the payoff. A positive result is negative equity, so $18,000 minus $14,000
        is $4,000. A negative result means you have equity you can put towards the next car. Dealers may offer a different
        trade-in figure than the listings suggest, so compare more than one quote.
      </p>

      <h2>What happens if you roll negative equity into a new loan?</h2>
      <p>
        The dealer pays off your old loan using the trade-in value, and the remaining $4,000 is added to the new loan. You do
        not get a $30,000 car for a $30,000 loan. You get a $30,000 car for a $34,000 loan, so you start deeper underwater than
        if you had borrowed the price alone. The calculator&apos;s trade-in fields show this directly: enter the trade-in value
        and the amount owed, and the negative equity appears as extra amount financed.
      </p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Amount financed</th>
            <th>Monthly payment</th>
            <th>Total interest</th>
            <th>Cash needed to clear the gap</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((r) => (
            <tr key={r.option}>
              <td>{r.option}</td>
              <td>{r.financed}</td>
              <td>{r.payment}</td>
              <td>{r.interest}</td>
              <td>{r.cash}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Over 60 months, the rolled-in loan costs $79.20 a month more and $752.29 more interest. Over 72 months, the gap is
        $68.20 a month and $910.11 of interest. If you count the $4,000 of cash as a cost, the rolled-in 60-month loan still
        costs $752.29 more in total, because the $4,000 is repaid either way and the extra is interest. Test your own numbers in
        the <Link href="/calculators/auto-loan">auto loan calculator</Link>.
      </p>

      <h2>What does the worked example look like against the car&apos;s value?</h2>
      <ul>
        <li><strong>Start:</strong> you owe $18,000 and the car is worth $14,000, so negative equity is $4,000.</li>
        <li><strong>Roll it in:</strong> $30,000 plus $4,000 is a $34,000 loan. At 7% over 60 months the payment is $673.24.</li>
        <li><strong>Clear it first:</strong> pay $4,000 in cash and borrow $30,000. The payment is $594.04, which is $79.20 lower.</li>
        <li><strong>The 72-month trap:</strong> the rolled-in payment drops to $579.67, which is $93.57 below the 60-month payment, but interest rises by $1,341.52.</li>
      </ul>
      <p>
        Now compare each loan balance with the assumed car values. If the new car is worth $24,000 after 12 months and
        $21,000 after 24 months, the position looks like this.
      </p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Balance after 12 months</th>
            <th>Against $24,000 value</th>
            <th>Balance after 24 months</th>
            <th>Against $21,000 value</th>
          </tr>
        </thead>
        <tbody>
          {BALANCES.map((r) => (
            <tr key={r.option}>
              <td>{r.option}</td>
              <td>{r.y1}</td>
              <td>{r.gap1}</td>
              <td>{r.y2}</td>
              <td>{r.gap2}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The rolled-in 72-month loan is the worst position, still $3,206.98 above the car&apos;s assumed value after two years.
        Clearing the gap first on a 60-month loan puts the car $1,761.28 ahead of the loan at the same point. A longer term
        also drags this out, as covered in <Link href="/guides/car-loan-48-vs-72-months">car loan 48 vs 72 months</Link>.
      </p>

      <h2>How do you get out of an upside-down loan?</h2>
      <ul>
        <li><strong>Keep the car and pay extra.</strong> Even small additional payments cut principal faster. See <Link href="/guides/pay-off-car-loan-early">should you pay off your car loan early</Link>.</li>
        <li><strong>Wait.</strong> Each payment shrinks the balance while depreciation slows, so the gap usually narrows over time. Make sure the car stays reliable.</li>
        <li><strong>Pay the gap in cash</strong> when you sell or trade, so it is not added to the next loan.</li>
        <li><strong>Choose a cheaper next car.</strong> A lower price keeps the combined loan manageable. Compare options in <Link href="/guides/new-vs-used-car">new vs used car</Link>.</li>
        <li><strong>Refinance carefully.</strong> A lower rate can cut interest, but a longer term can leave you underwater for longer, and some lenders will not refinance when you owe more than the car is worth.</li>
        <li><strong>Put more down next time.</strong> A larger down payment on the next car helps, as shown in <Link href="/guides/car-down-payment">how big a car down payment should be</Link>.</li>
      </ul>

      <h2>What about GAP insurance and UK equivalents?</h2>
      <p>
        If a car is written off or stolen, standard insurance usually pays its market value, not your loan payoff. Guaranteed
        asset protection (GAP) insurance is designed to cover some or all of that difference. It exists in both the US and UK,
        but terms, exclusions and what it covers differ by provider, so read the policy and ask who is paying for it and how
        long it lasts. GAP does not remove negative equity if you sell or trade the car yourself.
      </p>
      <p>
        UK finance works differently. With hire purchase (HP) you do not own the car until the end, and with personal contract
        purchase (PCP) a final balloon payment is set when you sign. Under the Consumer Credit Act, you can generally end
        regulated HP and PCP agreements early once you have paid a set share of the total amount payable, a right known as
        voluntary termination, but you must check your own agreement and any shortfall you would owe. Rules differ across EU
        countries. For official guidance, see the US{" "}
        <a href="https://www.consumerfinance.gov/" target="_blank" rel="noopener noreferrer">consumer finance resources</a> and the UK{" "}
        <a href="https://www.fca.org.uk/consumers" target="_blank" rel="noopener noreferrer">consumer pages</a> for rules on car
        finance.
      </p>

      <h2>How do you decide what to do?</h2>
      <ul>
        <li><strong>Get the real numbers.</strong> Payoff from the lender, value from listings and offers.</li>
        <li><strong>If the gap is small and the car runs well,</strong> keep it and pay it down rather than rolling it into a bigger loan.</li>
        <li><strong>If you must replace the car,</strong> pay as much of the gap in cash as you can and keep the term at 60 months or less.</li>
        <li><strong>If you must roll it in,</strong> choose a cheaper car, put money down and check that the payment fits your budget using <Link href="/guides/how-much-car-can-i-afford">how much car can I afford</Link>.</li>
        <li><strong>Do not drain your emergency fund</strong> to clear the gap. A smaller gap paid slowly is safer than no savings.</li>
      </ul>

      <h2>FAQ</h2>
      <h3>Can you trade in a car with negative equity?</h3>
      <p>
        Yes. The dealer pays off the old loan and the shortfall is usually added to the new loan or paid in cash. In the
        example, $4,000 of negative equity makes the new loan $34,000 instead of $30,000.
      </p>
      <h3>Is it bad to roll negative equity into a new car loan?</h3>
      <p>
        It is the costliest way to handle it. The example adds $752.29 of interest over 60 months and leaves the loan $4,114.67
        above the assumed car value after a year. It can still be the only option, so compare it against waiting.
      </p>
      <h3>How long does it take to get out of negative equity?</h3>
      <p>
        It depends on the price, rate, term and how fast the car loses value. In the example, the rolled-in 60-month loan is
        still $803.89 above the assumed value after 24 months, while the 72-month loan is $3,206.98 above.
      </p>
      <h3>Does GAP insurance cover negative equity?</h3>
      <p>
        GAP may cover the difference between the insurer&apos;s payout and your loan if the car is written off or stolen. It
        does not cover a gap when you sell or trade voluntarily. Check the policy terms. This guide is general information, not
        financial advice, and real offers may differ from the assumptions above.
      </p>
    </GuideLayout>
  );
}
