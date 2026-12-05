import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "new-vs-used-car";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** Assumed new car $35,000 at 6.5% APR; assumed used car $22,000 at 8% APR; $3,000 down, 60 months, no tax or fees. */
const COMPARE = [
  { row: "Purchase price", newCar: "$35,000", used: "$22,000" },
  { row: "Down payment", newCar: "$3,000", used: "$3,000" },
  { row: "Amount financed", newCar: "$32,000.00", used: "$19,000.00" },
  { row: "Loan APR (assumed)", newCar: "6.5%", used: "8%" },
  { row: "Monthly payment, 60 months", newCar: "$626.12", used: "$385.25" },
  { row: "Total interest", newCar: "$5,567.00", used: "$4,115.09" },
  { row: "Assumed value after 5 years", newCar: "$17,500 (50% of price)", used: "$13,200 (60% of price)" },
  { row: "Value lost over 5 years", newCar: "$17,500", used: "$8,800" },
  { row: "Assumed repairs beyond warranty", newCar: "$1,500", used: "$4,500" },
  { row: "Net 5-year cost", newCar: "$24,567.00", used: "$17,415.09" },
  { row: "Average per month", newCar: "$409.45", used: "$290.25" },
];

/** Used-car net cost when assumed repairs are higher than the $4,500 base case. New car net cost stays $24,567.00. */
const REPAIRS = [
  { repairs: "$4,500 (base case)", net: "$17,415.09", gap: "$7,151.91" },
  { repairs: "$6,500", net: "$19,415.09", gap: "$5,151.91" },
  { repairs: "$8,500", net: "$21,415.09", gap: "$3,151.91" },
  { repairs: "$11,651.91", net: "$24,567.00", gap: "$0.00" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        The cheapest car over five years is usually not the one with the lowest sticker price, and not the one with the lowest
        payment either. It is the one with the lowest cost after you subtract what you can sell it for.{" "}
        <strong>
          On assumed prices of $35,000 new and $22,000 for a used version, the new car nets out at $24,567.00 over 5 years
          against $17,415.09 for the used one, a gap of $7,151.91.
        </strong>{" "}
        That result moves with the price gap, loan rates, resale values and repair bills, so this guide shows each input and
        which ones can reverse it.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>A newer car loses more dollars of value early on, so in the example it loses $17,500 in 5 years against $8,800 for the used car.</li>
        <li>The used car&apos;s loan payment is $240.87 a month lower ($385.25 against $626.12), even at a higher assumed rate.</li>
        <li>Repairs narrow the gap but do not close it in the base case. The used car would need $11,651.91 of repairs and maintenance, against the assumed $4,500, before the two cost the same.</li>
        <li>Total cost means cash paid in minus resale value, not the payment. Compare cars on that figure.</li>
        <li>These are example numbers. Your price gap, rate, warranty and the specific car decide your own answer.</li>
      </ul>
      <p>
        <small>
          Every figure is illustrative, not a forecast or an offer. Assumptions: a new car at $35,000 and a used example of the
          same model at $22,000, each with $3,000 down, a 60-month loan and no sales tax, fees, insurance or fuel. Loan APR
          6.5% for the new car and 8% for the used car. Value after 5 years: $17,500 for the new car (50% of price) and $13,200
          for the used one (60% of price). Repairs and maintenance beyond what the warranty covers: $1,500 and $4,500. These are
          assumed values, not market data. The arithmetic is the same in any currency. Figures are rounded to the cent.
        </small>
      </p>

      <h2>Is it cheaper to buy a new or used car?</h2>
      <p>
        Often the used car costs less in total, mainly because the first owner has already absorbed part of the steepest loss in
        value. You borrow less, pay less interest and have less value left to lose. A new car can still win when the price gap
        is small, when it comes with a low promotional rate, or when you keep it long enough that its extra warranty cover
        saves real repair money. The only way to know is to run both sets of numbers.
      </p>

      <h2>How do new and used cars compare over 5 years?</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>New car</th>
            <th>Used car</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((r) => (
            <tr key={r.row}>
              <td>{r.row}</td>
              <td>{r.newCar}</td>
              <td>{r.used}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Net 5-year cost is the down payment, plus all 60 payments, plus assumed repairs, minus the assumed sale value. You can
        try your own price, rate, term and down payment in the <Link href="/calculators/auto-loan">auto loan calculator</Link>.
      </p>

      <h2>What does the worked example look like step by step?</h2>
      <ul>
        <li><strong>New car:</strong> $3,000 down leaves $32,000 to finance. At 6.5% over 60 months the payment is $626.12, so payments total $37,567.00 and interest is $5,567.00.</li>
        <li><strong>New car net cost:</strong> $3,000 + $37,567.00 + $1,500 repairs = $42,067.00 spent, less $17,500 resale = $24,567.00.</li>
        <li><strong>Used car:</strong> $3,000 down leaves $19,000 to finance. At 8% over 60 months the payment is $385.25 (rounded to the cent), so payments total $23,115.09 and interest is $4,115.09.</li>
        <li><strong>Used car net cost:</strong> $3,000 + $23,115.09 + $4,500 repairs = $30,615.09 spent, less $13,200 resale = $17,415.09.</li>
      </ul>
      <p>
        The new car costs $409.45 a month on average against $290.25. Notice that the used car carries the higher interest rate
        and the higher repair bill and still comes out well ahead, because it starts $13,000 cheaper and loses less value.
      </p>

      <h2>Why does a new car lose more value?</h2>
      <p>
        Depreciation is the drop in what a car is worth over time. It tends to be largest in the first years, which is why a
        used car often has less left to lose. The example assumes the new car keeps 50% of its price and the used car keeps 60%
        of its lower price after 5 years. Those percentages are placeholders, not predictions for any model. Real resale values
        vary with the make, mileage, condition and market, so check recent listings for similar cars rather than relying on a
        rule of thumb.
      </p>

      <h2>When can a new car be the better deal?</h2>
      <p>
        The used car&apos;s lead depends on assumptions you can test. Here is the used car&apos;s net cost as the assumed repair
        bill rises, against the new car&apos;s $24,567.00.
      </p>
      <table>
        <thead>
          <tr>
            <th>Assumed used-car repairs</th>
            <th>Used net 5-year cost</th>
            <th>New car costs more by</th>
          </tr>
        </thead>
        <tbody>
          {REPAIRS.map((r) => (
            <tr key={r.repairs}>
              <td>{r.repairs}</td>
              <td>{r.net}</td>
              <td>{r.gap}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Other changes also shift the result. If the new car were worth only $14,000 after 5 years, its net cost would rise to
        $28,067.00. If it held $21,000, it would fall to $21,067.00, which would shrink the gap to $3,651.91. A cheap
        manufacturer or dealer loan rate on the new car, or a high rate on the used one, would also move the balance. Make sure
        any special rate applies to the car and price you actually negotiate.
      </p>

      <h2>What costs are missing from this comparison?</h2>
      <ul>
        <li><strong>Insurance.</strong> It often costs more for a newer, higher-value car, but quotes vary by driver and place, so get your own.</li>
        <li><strong>Sales tax and fees.</strong> Tax is charged on the price, so a lower price usually means less tax. Rules differ by US state and by country.</li>
        <li><strong>Fuel.</strong> Newer models may be more efficient, which can narrow the gap over 5 years.</li>
        <li><strong>Warranty and reliability.</strong> A new car usually has the manufacturer&apos;s cover. A used car may have the remainder of it, or none, so ask what is included and get an independent inspection.</li>
        <li><strong>Loan term.</strong> A longer term lowers the payment but costs more interest and can leave you owing more than the car is worth. See <Link href="/guides/car-loan-48-vs-72-months">car loan 48 vs 72 months</Link>.</li>
      </ul>

      <h2>How do you decide between new and used?</h2>
      <ul>
        <li><strong>Start with a budget.</strong> Work out what you can afford first, as covered in <Link href="/guides/how-much-car-can-i-afford">how much car can I afford</Link>, then shop within it.</li>
        <li><strong>Compare total cost.</strong> Add the down payment, every payment and likely repairs, then subtract a realistic sale value.</li>
        <li><strong>Price the used option properly.</strong> Look at similar listings, a vehicle history report and a pre-purchase inspection before trusting the lower price.</li>
        <li><strong>Think about how long you will keep it.</strong> Long ownership favours whichever car is cheaper to run once the warranty ends. Short ownership favours the one that holds its value.</li>
        <li><strong>Consider other routes.</strong> If you replace cars every few years, compare with <Link href="/guides/lease-vs-buy-car">leasing versus buying</Link>.</li>
        <li><strong>Get loan quotes first.</strong> A pre-approved rate from a bank or credit union gives you something to compare with the dealer&apos;s offer.</li>
      </ul>

      <h2>FAQ</h2>
      <h3>Is it cheaper to buy a new or used car?</h3>
      <p>
        In the example, the used car is cheaper by $7,151.91 over 5 years. That is not a rule. It depends on the price gap,
        interest rates, resale values and repair costs for the cars you are considering.
      </p>
      <h3>Does a new car always lose more value?</h3>
      <p>
        New cars usually lose more in dollars in the early years, because they start at a higher price. The percentage that
        any given model loses varies widely, so check what comparable cars are listed for.
      </p>
      <h3>Should I pay off the car loan early?</h3>
      <p>
        If your rate is high, paying extra can save interest. See{" "}
        <Link href="/guides/pay-off-car-loan-early">should you pay off your car loan early</Link> for the numbers.
      </p>
      <h3>Where can I get official guidance on car buying?</h3>
      <p>
        The US Consumer Financial Protection Bureau publishes{" "}
        <a href="https://www.consumerfinance.gov/" target="_blank" rel="noopener noreferrer">consumer finance resources</a>.
        In the UK, see the Financial Conduct Authority&apos;s{" "}
        <a href="https://www.fca.org.uk/consumers" target="_blank" rel="noopener noreferrer">consumer pages</a>. This guide is
        general information, not financial advice, and real offers may differ from the assumptions above.
      </p>
    </GuideLayout>
  );
}
