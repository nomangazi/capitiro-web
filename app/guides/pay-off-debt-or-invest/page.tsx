import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "pay-off-debt-or-invest";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        Paying off a debt earns a guaranteed return equal to its interest rate, while investing earns an uncertain return that may be
        higher or lower. So high-interest debt such as a credit card is usually worth paying off first, and low-interest debt is a
        closer call. In the example below, adding $500 a month to an $8,000 card at an assumed 22% APR clears it in{" "}
        <strong>13 months</strong> instead of 73 and saves <strong>$5,492</strong> in interest.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>Every dollar you put on a debt saves interest at that debt&apos;s rate, with no market risk. A 22% card is a 22% guaranteed return.</li>
        <li>On an $8,000 card at an assumed 22% APR, paying $700 a month instead of $200 saves <strong>$5,492</strong> in interest and <strong>60 months</strong>.</li>
        <li>Over 10 years, clearing that card first leaves you about <strong>$6,256</strong> ahead of investing the extra $500, even if investments return a hypothetical 6% a year.</li>
        <li>With a 6% loan, paying it off wins at a 4% return, ties at 6% and loses at 8%. With a 4% loan, it ties at 4% and investing wins at 6% and 8%.</li>
        <li>An employer match and a small emergency fund usually come before extra debt payments. Rates and returns here are assumptions, not forecasts.</li>
      </ul>

      <h2>Why is paying off debt a guaranteed return?</h2>
      <p>
        Interest is charged on what you owe. When you pay a balance down, you stop paying interest on that money from that day on.
        Avoiding a 22% charge is worth the same as earning 22% on cash, except it is certain. Nobody can promise that for an
        investment.
      </p>
      <p>
        One caution: the return is only as good as the rate. A card at 22% is a great place for spare cash. A loan at 4% is not. Our
        <Link href="/guides/minimum-payment-trap"> guide to the minimum payment trap</Link> shows how slowly a card shrinks when you pay
        little.
      </p>

      <h2>What does investing offer instead?</h2>
      <p>
        Investments can grow faster than a loan rate, slower, or fall for a while. The numbers below use hypothetical constant returns
        of 4%, 6% and 8% a year, compounded monthly. Real markets do not move in a straight line, and taxes and fees would reduce the
        result. You can test your own assumptions in the <Link href="/calculators/compound-interest">compound interest calculator</Link>.
      </p>
      <p>
        There is also a liquidity difference. Money paid to a lender is gone, while invested money can usually be sold, though it may be
        worth less on the day you need it.
      </p>

      <h2>What should come before extra debt payments or investing?</h2>
      <p>
        Two steps often come first, because both protect you from taking on more debt:
      </p>
      <ul>
        <li><strong>An employer match.</strong> In the US, a 401(k) match is extra pay that only arrives if you contribute. In the UK, workplace pensions usually include an employer contribution too. A common guideline is to take the full match before sending extra money to most debts. Check the rules of your own plan.</li>
        <li><strong>A starter emergency fund.</strong> Without cash, a car repair goes back on the card. See <Link href="/guides/emergency-fund-size">how big an emergency fund should be</Link>.</li>
      </ul>
      <p>
        After those, keep making every minimum payment on time. Then use the comparison below to decide where the rest goes.
      </p>

      <h2>How does the debt interest rate change the answer?</h2>
      <p>
        Here is the same plan at four assumed interest rates. You have an $8,000 balance, a $200 monthly payment you already make, and
        $500 a month of extra money. The table shows how much better off you are after 10 years if you put the extra $500 on the debt
        first, then invest the whole $700 once the debt is gone, compared with investing the $500 from the start.
      </p>
      <table>
        <thead>
          <tr>
            <th>Assumed debt rate</th>
            <th>Months to clear at $200</th>
            <th>Months to clear at $700</th>
            <th>Interest saved</th>
            <th>Paying debt ahead if investing at 4%</th>
            <th>at 6%</th>
            <th>at 8%</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>22% (credit card)</td><td>73</td><td>13</td><td>$5,492</td><td>+$6,057</td><td>+$6,256</td><td>+$6,363</td></tr>
          <tr><td>12%</td><td>52</td><td>13</td><td>$1,730</td><td>+$1,600</td><td>+$1,414</td><td>+$1,110</td></tr>
          <tr><td>6%</td><td>45</td><td>12</td><td>$690</td><td>+$322</td><td>Tie</td><td>-$450</td></tr>
          <tr><td>4%</td><td>44</td><td>12</td><td>$430</td><td>Tie</td><td>-$357</td><td>-$847</td></tr>
        </tbody>
      </table>
      <p>
        A positive number means paying the debt first finishes ahead. A negative number means investing first finishes ahead. The break-even
        equals the debt rate: the two options tie when investments return the same percentage as the debt costs. Few people can count on a return like that, which is why high-interest debt is usually the priority.
      </p>

      <h2>Worked example: an $8,000 card at 22% APR</h2>
      <p>
        You owe <strong>$8,000</strong> at an assumed <strong>22% APR</strong> and already pay <strong>$200</strong> a month. You have
        another <strong>$500</strong> a month to use. The first month of interest alone is $146.67, so $200 barely moves the balance.
      </p>
      <p>
        <strong>Option A, clear the card first.</strong> Pay $700 a month. The card is gone in 13 months and total interest is $1,060.
        The unused part of month 13&apos;s payment is invested, and from month 14 you invest the freed $700 each month until the end of year 10.
      </p>
      <p>
        <strong>Option B, invest the extra.</strong> Keep paying $200 and invest $500 a month. The card takes 73 months and costs
        $6,551 in interest. In its last month the unused part of the payment is invested, and after that you invest the freed $200 too.
      </p>
      <p>
        Both options use the same $700 a month and both end the 10 years with no card debt, so the invested pot is what is left to
        compare. Money is invested at the start of each month.
      </p>
      <table>
        <thead>
          <tr>
            <th>Investment return (assumed)</th>
            <th>A: clear card first</th>
            <th>B: invest $500 from day one</th>
            <th>Difference</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>4% a year</td><td>$90,177</td><td>$84,119</td><td>A ahead by $6,057</td></tr>
          <tr><td>6% a year</td><td>$99,287</td><td>$93,031</td><td>A ahead by $6,256</td></tr>
          <tr><td>8% a year</td><td>$109,583</td><td>$103,220</td><td>A ahead by $6,363</td></tr>
        </tbody>
      </table>
      <p>
        Option A wins at every return tested because 22% is much higher than any of them. For comparison, investing only $500 a month for
        10 years, with no card, would reach $73,870 at 4%, $82,349 at 6% and $92,083 at 8%, from $60,000 paid in. Test your own balance and
        payment in the <Link href="/calculators/credit-card-payoff">credit card payoff calculator</Link>.
      </p>

      <h2>What if the debt is a mortgage, car loan or student loan?</h2>
      <p>
        Lower-rate debt behaves like the 6% and 4% rows above: the choice is close and depends on the return you assume and the risk you
        can accept. For the mortgage case, with its own table and tax rules, see{" "}
        <Link href="/guides/overpay-mortgage-or-invest">overpay your mortgage or invest</Link>. For a car loan, see{" "}
        <Link href="/guides/pay-off-car-loan-early">paying off a car loan early</Link>.
      </p>
      <p>
        <strong>Tax differs by country.</strong> In the US, some student loan interest may be deductible, and mortgage interest can be for
        people who itemise, which lowers the real cost of that debt. Credit card interest is generally not deductible. In the UK and
        the euro area, the rules differ again. Pension and ISA contributions can also change
        the investing side. Check current rules for your situation.
      </p>

      <h2>How do you decide?</h2>
      <ol>
        <li><strong>Make every minimum payment.</strong> Missed payments bring fees and can lower your credit score.</li>
        <li><strong>Build a starter emergency fund.</strong> Even one month of essentials stops small shocks becoming new debt.</li>
        <li><strong>Take your employer match or contribution.</strong> It is usually the best return available.</li>
        <li><strong>Pay off high-interest debt.</strong> If the rate is well above what you could hope to earn, put extra money here. If you have several debts, see <Link href="/guides/debt-avalanche-vs-snowball">avalanche vs snowball</Link>.</li>
        <li><strong>Compare lower-rate debt with a cautious return.</strong> Use after-tax rates where relevant, and remember that investment returns are not guaranteed.</li>
        <li><strong>Consider splitting.</strong> Sending part to the debt and part to investments gives a certain saving plus some growth.</li>
      </ol>

      <h2>What mistakes should you avoid?</h2>
      <ul>
        <li><strong>Comparing different time periods.</strong> Once a debt is cleared, the freed payment can be invested. Count it.</li>
        <li><strong>Treating an assumed return as a promise.</strong> An 8% average does not mean 8% every year.</li>
        <li><strong>Ignoring fees and tax.</strong> They reduce investing results and vary by account and country.</li>
        <li><strong>Running the card back up.</strong> A cleared balance only helps if new spending stays within what you can repay in full.</li>
      </ul>

      <h2>Try it with your own numbers</h2>
      <p>
        Enter your balance, APR and payment in the <Link href="/calculators/credit-card-payoff">credit card payoff calculator</Link> to see months and
        interest at different payments. Then use the <Link href="/calculators/compound-interest">compound interest calculator</Link> with
        a cautious return to see what the same money could grow to. If your card rate is high, our{" "}
        <Link href="/guides/balance-transfer-math">balance transfer math</Link> guide covers another way to cut interest.
      </p>

      <p>
        This guide is general education, not personal financial advice. Investments can fall as well as rise. The interest rates and
        investment returns above are assumptions for illustration, and taxes, fees and local rules are not modelled. Speak to a qualified
        adviser about your own situation.
      </p>
    </GuideLayout>
  );
}
