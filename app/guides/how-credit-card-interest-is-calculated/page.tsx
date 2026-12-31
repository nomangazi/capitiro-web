import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "how-credit-card-interest-is-calculated";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** One month of interest (APR ÷ 12) on a balance carried for the whole month. */
const MONTHLY_INTEREST = [
  { balance: "$1,000", at20: "$16.67", at24: "$20.00", at28: "$23.33" },
  { balance: "$3,000", at20: "$50.00", at24: "$60.00", at28: "$70.00" },
  { balance: "$5,000", at20: "$83.33", at24: "$100.00", at28: "$116.67" },
  { balance: "$10,000", at20: "$166.67", at24: "$200.00", at28: "$233.33" },
];

/** $5,000 at an assumed 24% APR, fixed payments, no new spending. */
const PAYMENTS = [
  { payment: "$101", principal: "$1", time: "234 months", interest: "$18,539", total: "$23,539" },
  { payment: "$150", principal: "$50", time: "56 months", interest: "$3,322", total: "$8,322" },
  { payment: "$250", principal: "$150", time: "26 months", interest: "$1,449", total: "$6,449" },
  { payment: "$400", principal: "$300", time: "15 months", interest: "$812", total: "$5,812" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        Many card issuers turn your APR into a daily rate, apply it to your balance for each day of the billing cycle and add the
        result to your statement. <strong>At an assumed 24% APR, a $5,000 balance costs about $100 in interest a month</strong>, or
        roughly $3.29 a day. If your card has a grace period and you pay the statement balance in full and on time, you can often
        pay no interest on purchases at all.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>The daily periodic rate is usually the APR divided by 365. Some agreements divide by 360.</li>
        <li>Interest is commonly charged on the average daily balance, so the day you pay matters as well as the amount.</li>
        <li>A quick monthly estimate is balance × APR ÷ 12: $100 on $5,000 at 24%.</li>
        <li>Paying $250 instead of $150 a month on that balance saves about $1,873 in interest and 30 months.</li>
        <li>A grace period is conditional. Carrying a balance usually means losing it for a while.</li>
      </ul>
      <p>
        <small>
          Assumptions: the rates are examples, not quotes or current offers. Examples use one APR, with no fees, cash advances or
          new purchases unless stated. The arithmetic is the same in pounds or euros, but card rules differ by country and issuer.
          Your card agreement and statement show the method that applies to you.
        </small>
      </p>

      <h2>What is a daily periodic rate?</h2>
      <p>
        The APR (annual percentage rate) is a yearly figure, but card interest usually builds up day by day. The daily periodic
        rate is the slice of the APR that applies to one day:
      </p>
      <p>
        <strong>Daily periodic rate = APR ÷ 365</strong>
      </p>
      <p>
        At an assumed 24% APR that is 24 ÷ 365, or about 0.0658% a day. At 20% it is about 0.0548%, and at 28% about 0.0767%. On
        $5,000 at 24%, one day of interest is about $3.29. An issuer that divides by 360 instead gets a slightly higher daily rate:
        a 30-day cycle on the same balance would cost $100.00 rather than $98.63.
      </p>
      <p>
        APR is also not the whole story over a full year if unpaid interest is added to the balance and then earns interest
        itself. Our guide to <Link href="/guides/apr-vs-apy-aer">APR vs APY and AER</Link> explains that difference.
      </p>

      <h2>How does the average daily balance method work?</h2>
      <p>
        This is a common method. The issuer records your balance on each day of the billing cycle, adds those daily figures and
        divides by the number of days. Then:
      </p>
      <p>
        <strong>Interest = average daily balance × daily periodic rate × days in the cycle</strong>
      </p>
      <p>
        Take a 30-day cycle that starts at $5,000 with an assumed 24% APR, and one $500 payment. The table shows why timing counts.
      </p>
      <table>
        <thead>
          <tr>
            <th>When the $500 counts</th>
            <th>Average daily balance</th>
            <th>Interest for the cycle</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>No payment in the cycle</td><td>$5,000.00</td><td>$98.63</td></tr>
          <tr><td>From day 21</td><td>$4,833.33</td><td>$95.34</td></tr>
          <tr><td>From day 11</td><td>$4,666.67</td><td>$92.05</td></tr>
        </tbody>
      </table>
      <p>
        For the day 11 case, the balance is $5,000 for 10 days and $4,500 for 20 days, which averages $4,666.67. Paying ten days
        earlier saves $3.29 on this one payment. New purchases work the other way: they raise the average from the day they are
        added, if no grace period applies to them.
      </p>
      <p>
        Some agreements also compound daily, adding each day&apos;s interest to the next day&apos;s balance. With no payment, a
        30-day cycle would then cost $99.58 instead of $98.63.
      </p>

      <h2>How much interest will $5,000 cost per month?</h2>
      <p>
        At an assumed 24% APR, expect about $92 to $102 for a cycle of 28 to 31 days if the balance stays at $5,000: $92.05 for 28
        days, $98.63 for 30 and $101.92 for 31, before any daily compounding. The shortcut of APR ÷ 12 gives $100. The table uses
        that shortcut.
      </p>
      <table>
        <thead>
          <tr>
            <th>Balance carried</th>
            <th>20% APR</th>
            <th>24% APR</th>
            <th>28% APR</th>
          </tr>
        </thead>
        <tbody>
          {MONTHLY_INTEREST.map((row) => (
            <tr key={row.balance}>
              <td>{row.balance}</td>
              <td>{row.at20}</td>
              <td>{row.at24}</td>
              <td>{row.at28}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Interest is the price of standing still. If your payment on $5,000 at 24% is $100, the balance does not fall at all under
        this monthly model, and at 28% even $101 is below the first month&apos;s interest.
      </p>

      <h2>Worked example: how does the payment change the total?</h2>
      <p>
        Start with $5,000 at an assumed 24% APR. The daily periodic rate is about 0.0658% and the first month&apos;s interest is
        about $100. Whatever you pay above that reduces the debt. These results come from our{" "}
        <Link href="/calculators/credit-card-payoff">credit card payoff calculator</Link>:
      </p>
      <table>
        <thead>
          <tr>
            <th>Fixed monthly payment</th>
            <th>Off the balance in month 1</th>
            <th>Time to clear</th>
            <th>Total interest</th>
            <th>Total paid</th>
          </tr>
        </thead>
        <tbody>
          {PAYMENTS.map((row) => (
            <tr key={row.payment}>
              <td>{row.payment}</td>
              <td>{row.principal}</td>
              <td>{row.time}</td>
              <td>{row.interest}</td>
              <td>{row.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The $101 row is deliberately extreme: it takes 19 and a half years. Moving from $150 to $250 cuts interest by about
        $1,873, and moving from $250 to $400 saves a further $637. For more balances and rates, see{" "}
        <Link href="/guides/how-long-to-pay-off-credit-card">how long it takes to pay off credit card debt</Link>.
      </p>

      <h2>Why might your statement differ from the calculator?</h2>
      <p>
        The calculator charges APR ÷ 12 once a month on the remaining balance. It does not count days, average your balance or
        model fees. Your issuer probably does count days, so expect small differences. As a test, we reran the example with a
        monthly rate equal to daily compounding at APR ÷ 365 over an average month:
      </p>
      <ul>
        <li><strong>$150 a month:</strong> still 56 months, with $3,390 of interest instead of $3,322.</li>
        <li><strong>$250 a month:</strong> still 26 months, with $1,469 instead of $1,449.</li>
        <li><strong>$400 a month:</strong> still 15 months, with $822 instead of $812.</li>
      </ul>
      <p>
        That is an approximation too, but it shows the scale: for these payments, the method moves the total a little, while the
        payment moves it a lot. The exception is a payment barely above the interest: in the same test, $101 a month takes 412
        months instead of 234.
      </p>

      <h2>Does a grace period mean no interest?</h2>
      <p>
        Not automatically. A grace period is the time between the end of a billing cycle and the due date during which new
        purchases are not charged interest, provided you meet the card&apos;s conditions. Usually that means paying the full
        statement balance by the due date. Not every card or transaction has one.
      </p>
      <ul>
        <li><strong>Carrying a balance:</strong> if you pay only part of the statement, new purchases can start accruing interest straight away, and it may take one or more full payments to get the grace period back.</li>
        <li><strong>Cash advances:</strong> these commonly have no grace period and often have their own APR and fee.</li>
        <li><strong>Interest after payoff:</strong> a charge can appear on the next statement for the days between the last statement date and the day your payment arrived.</li>
        <li><strong>Promotional rates:</strong> a 0% offer on transfers does not always cover purchases. See <Link href="/guides/balance-transfer-math">balance transfer math</Link>.</li>
      </ul>

      <h2>How do I pay less interest?</h2>
      <ol>
        <li><strong>Pay the statement balance in full</strong> if you can, so any grace period keeps working.</li>
        <li><strong>If you cannot, set a fixed payment</strong> well above the first month&apos;s interest. A shrinking minimum stretches the debt, as shown in <Link href="/guides/minimum-payment-trap">the minimum payment trap</Link>.</li>
        <li><strong>Pay earlier in the cycle</strong> where possible. It lowers the average daily balance. Still make at least the minimum by the due date.</li>
        <li><strong>Stop adding purchases</strong> to a card that is carrying a balance.</li>
        <li><strong>Look for a cheaper rate.</strong> At $250 a month, $5,000 at 18% rather than 24% costs $989 instead of $1,449 and finishes two months sooner. Fees are not included, and approval is not guaranteed. Compare <Link href="/guides/personal-loan-vs-credit-card">a personal loan with a credit card</Link>.</li>
      </ol>

      <h2>How should you decide what to do?</h2>
      <p>
        First find the APR, balance, cycle length and interest charged on your latest statement. If you pay in full every month,
        check that the interest line is zero. If you carry a balance, choose a payoff date and work backwards: under the same
        monthly model, clearing $5,000 at 24% takes about $265 a month over 24 months, or $473 over 12. If neither fits your
        budget, pick the highest fixed amount you can keep up, and if even the minimum is out of reach, contact the issuer or a
        free, regulated debt advice service early. You can test your own figures in the{" "}
        <Link href="/calculators/credit-card-payoff">credit card payoff calculator</Link>.
      </p>
    </GuideLayout>
  );
}
