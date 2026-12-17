import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "how-much-interest-on-a-mortgage";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        On a $300,000 mortgage at an assumed 6.5% fixed rate over 30 years, you would pay about <strong>$382,633 in interest</strong>,
        more than the amount you borrowed. Over 15 years at the same rate the total is about $170,398. The exact figure depends on
        the loan amount, the rate and the term, and this guide shows how each one moves it.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>On $300,000 at 6.5% for 30 years, the monthly principal-and-interest payment is $1,896 and total interest is $382,633.</li>
        <li>The same loan over 15 years costs $717 more a month ($2,613) but about $212,235 less in total interest ($170,398).</li>
        <li>In the first month, $1,625 of the $1,896 payment is interest and only $271 reduces the balance.</li>
        <li>One percentage point on the rate changes 30-year interest by roughly $70,000 in either direction on this loan.</li>
        <li>An extra $200 a month finishes the loan 83 months sooner and saves about $103,449 in interest.</li>
      </ul>

      <h2>How is mortgage interest calculated?</h2>
      <p>
        A standard repayment mortgage charges interest on the balance you still owe. Each month, the lender takes the annual rate,
        divides it by 12 and applies it to the current balance. The rest of your fixed payment reduces the balance, so next month&apos;s
        interest is a little smaller.
      </p>
      <p>
        Your payment is set so that the balance reaches exactly zero at the end of the term. The standard formula for that payment is
        the same one used by the <Link href="/calculators/mortgage">mortgage calculator</Link>. Total interest is simply every payment
        added together, minus the amount you borrowed. All figures here cover principal and interest only. Property tax, insurance
        and PMI are extra and do not change the interest you owe the lender.
      </p>

      <h2>How much interest on a $300,000 mortgage?</h2>
      <p>
        Here is a <strong>$300,000 loan</strong> at four example rates and two terms. The rates are illustrations, not current market
        rates. Amounts are rounded to the nearest dollar.
      </p>
      <table>
        <thead>
          <tr>
            <th>Rate</th>
            <th>30-year payment</th>
            <th>30-year interest</th>
            <th>15-year payment</th>
            <th>15-year interest</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>5%</td>
            <td>$1,610</td>
            <td>$279,767</td>
            <td>$2,372</td>
            <td>$127,029</td>
          </tr>
          <tr>
            <td>6%</td>
            <td>$1,799</td>
            <td>$347,515</td>
            <td>$2,532</td>
            <td>$155,683</td>
          </tr>
          <tr>
            <td>6.5%</td>
            <td>$1,896</td>
            <td>$382,633</td>
            <td>$2,613</td>
            <td>$170,398</td>
          </tr>
          <tr>
            <td>7%</td>
            <td>$1,996</td>
            <td>$418,527</td>
            <td>$2,696</td>
            <td>$185,367</td>
          </tr>
        </tbody>
      </table>
      <p>
        At 5% the 30-year interest is about 93% of the loan. At 7% it is about 140%. The 15-year loan keeps interest between about 42%
        and 62% of the amount borrowed. To compare your own quote, enter it in the{" "}
        <Link href="/calculators/mortgage">mortgage calculator</Link>.
      </p>

      <h2>Worked example: $300,000 at 6.5% for 30 years</h2>
      <p>These are the numbers from the <Link href="/calculators/loan-amortization">loan amortization calculator</Link> for this loan:</p>
      <ul>
        <li>Monthly principal and interest: <strong>$1,896.20</strong></li>
        <li>Total paid over 360 months: $682,633, of which $300,000 is principal and <strong>$382,633 is interest</strong></li>
        <li>Balance after 5 years: $280,833. After 10 years: $254,328. After 15 years: $217,677.</li>
      </ul>
      <p>
        So after 15 years of on-time payments you would have paid back about $82,000 of the $300,000 you borrowed. That is the
        interest-heavy start of a long loan, and the next section explains why.
      </p>

      <h2>Why do early payments go mostly to interest?</h2>
      <p>
        Interest is charged on the balance, and the balance is highest at the start. In month 1 the interest is $300,000 × 6.5% ÷ 12 =
        $1,625.00. Your payment is $1,896.20, so only $271.20 goes to principal. That is about 86% of the first payment going to
        interest.
      </p>
      <p>
        Over the whole first year you pay about $19,401 in interest and reduce the balance by only $3,353, leaving $296,647. The
        balance falls slowly at first and faster later, because each payment cuts the balance a bit more than the last.
      </p>
      <ul>
        <li>Principal first exceeds interest in month 233, which is 19 years 5 months into the loan.</li>
        <li>Half of the original $300,000 has been repaid by month 257, about 21 years 5 months in.</li>
        <li>The final payment (month 360) is $10.22 of interest and $1,885.99 of principal.</li>
      </ul>
      <p>
        This is why extra payments early in a loan are powerful, and why refinancing late in a loan is rarely worth much for
        interest. See our guide on <Link href="/guides/extra-mortgage-payments">extra mortgage payments</Link> for the details.
      </p>

      <h2>How do rate and term change total interest?</h2>
      <p>
        <strong>Rate.</strong> On the same $300,000, 30-year loan, moving from 6.5% to 7.5% adds about $72,518 of interest. Moving
        down to 5.5% removes about $69,421. A small rate difference is worth real money on a long loan.
      </p>
      <p>
        <strong>Term.</strong> Shortening the term at the same 6.5% rate cuts interest from $382,633 to $170,398, a saving of about
        $212,235. You pay for it with a payment that is $717 higher each month. In practice, shorter terms often carry lower rates, which
        widens the gap, though the difference varies. The{" "}
        <Link href="/guides/15-vs-30-year-mortgage">15-year vs 30-year mortgage guide</Link> compares the two with full tables.
      </p>

      <h2>How can you pay less interest?</h2>
      <p>
        The levers are the rate, the term, the loan size and how quickly you repay. Here is what extra monthly payments do on the
        $300,000, 6.5%, 30-year loan:
      </p>
      <table>
        <thead>
          <tr>
            <th>Extra per month</th>
            <th>Time to pay off</th>
            <th>Total interest</th>
            <th>Interest saved</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>$0</td>
            <td>30 years</td>
            <td>$382,633</td>
            <td>—</td>
          </tr>
          <tr>
            <td>$100</td>
            <td>26 years</td>
            <td>$321,639</td>
            <td>$60,995</td>
          </tr>
          <tr>
            <td>$200</td>
            <td>23 years 1 month</td>
            <td>$279,185</td>
            <td>$103,449</td>
          </tr>
          <tr>
            <td>$500</td>
            <td>17 years 6 months</td>
            <td>$202,874</td>
            <td>$179,759</td>
          </tr>
        </tbody>
      </table>
      <p>
        An extra $200 a month ends the loan after 277 payments instead of 360, which is 83 months (6 years 11 months) sooner, and
        saves about $103,449. Other ways to reduce interest include:
      </p>
      <ul>
        <li><strong>Borrow less.</strong> A larger down payment shrinks the loan, and interest scales with it.</li>
        <li><strong>Shop the rate.</strong> Compare Loan Estimates from several lenders, including fees and points, not only the headline rate.</li>
        <li><strong>Pay half the payment every two weeks.</strong> This adds one extra payment a year. See <Link href="/guides/biweekly-mortgage-payments">bi-weekly mortgage payments</Link>.</li>
        <li><strong>Refinance when the numbers work.</strong> Only if the savings outlast the closing costs.</li>
      </ul>
      <p>
        Before paying extra, check your contract for prepayment limits or penalties and confirm the extra goes to principal.
      </p>

      <h2>Does this work the same in the UK and Europe?</h2>
      <p>
        Repayment mortgages in the UK and the euro area follow the same logic: interest is charged on the outstanding balance, and
        each payment shifts gradually from interest to principal. The main differences are in the product. In the US, a 30-year fixed
        rate for the whole term is common. In the UK, the rate is typically fixed for a set period and then reverts to a different
        rate, so total interest depends on what happens after the fixed period. Terms, fixed periods and overpayment rules vary by
        lender and country, so use your own offer documents. Interest-only mortgages work differently and are not covered here. The
        calculators let you choose your currency, but they do not convert amounts.
      </p>

      <h2>How to decide how much interest is acceptable</h2>
      <ol>
        <li>Start with the payment you can carry comfortably, including taxes, insurance and any PMI, not only principal and interest.</li>
        <li>Compare total interest for two or three terms, as in the table above, and note the extra monthly cost of each shorter term.</li>
        <li>Keep an emergency fund and any employer retirement match ahead of extra mortgage payments.</li>
        <li>If you prefer flexibility, take the longer term and make optional extra payments, since you can stop them but cannot lower a required payment.</li>
        <li>Consider how long you expect to stay. If you may move or refinance within a few years, you will pay far less than the full-term figure.</li>
      </ol>
      <p>
        The Consumer Financial Protection Bureau&apos;s{" "}
        <a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer">home-buying guide</a>{" "}
        explains how to compare Loan Estimates. All figures here are examples based on the stated assumptions, not quotes or advice.
        Run your own loan through the <Link href="/calculators/mortgage">mortgage calculator</Link> below.
      </p>
    </GuideLayout>
  );
}
