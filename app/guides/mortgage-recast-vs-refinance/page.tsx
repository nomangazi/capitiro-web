import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "mortgage-recast-vs-refinance";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        A mortgage recast and a refinance can both lower your monthly payment, but they work very differently. A recast keeps your
        loan, rate and end date and re-calculates the payment after you make a large lump sum. A refinance replaces the loan with a
        new one. In the example below, a $50,000 lump sum on a $400,000 loan cuts the payment by about <strong>$338 a month</strong>{" "}
        with a recast, usually for a small fee.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>A recast re-calculates your payment on the lower balance. The rate and the payoff date stay the same, and there is usually no new credit check or appraisal.</li>
        <li>A refinance is a new loan. It can lower the rate or change the term, but it brings closing costs and a fresh application.</li>
        <li>In our example, a recast drops the payment from $2,528 to $2,191 and trims remaining interest by about $51,281.</li>
        <li>Refinancing to a lower rate beats a recast only if the rate drop is large enough to repay the closing costs. At 6.0% that takes about 65 months, at 5.0% about 22 months.</li>
        <li>If you keep paying the old amount instead of recasting, you pay the loan off about 6 years 8 months early.</li>
      </ul>

      <h2>What is a mortgage recast?</h2>
      <p>
        A recast (sometimes called re-amortization) happens after you pay a large amount toward principal, often a bonus, an
        inheritance or the proceeds from selling a previous home. Your servicer then re-calculates the monthly payment on the new,
        lower balance, using your existing interest rate and the time you have left. Nothing else about the loan changes.
      </p>
      <p>
        Lenders set their own rules, so ask your servicer before you plan around it. Many require a minimum lump sum, and the fee is
        often a few hundred dollars. Many FHA and VA loans aren&apos;t eligible for a recast, so ask your servicer whether yours is.
      </p>

      <h2>How is recasting different from refinancing?</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Recast</th>
            <th>Refinance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>What it is</td><td>Your existing loan, re-calculated</td><td>A new loan that pays off the old one</td></tr>
          <tr><td>Interest rate</td><td>Unchanged</td><td>New rate at current market pricing</td></tr>
          <tr><td>Term</td><td>Unchanged (remaining term)</td><td>You choose, and it can restart the clock</td></tr>
          <tr><td>Needs a lump sum</td><td>Yes, usually a minimum</td><td>No</td></tr>
          <tr><td>Fees</td><td>Often a few hundred dollars; check with your servicer</td><td>Closing costs, commonly several thousand dollars</td></tr>
          <tr><td>Credit check and appraisal</td><td>Usually not required; confirm with your servicer</td><td>Usually yes</td></tr>
          <tr><td>Main benefit</td><td>Lower payment, same rate</td><td>Lower rate and/or different term</td></tr>
          <tr><td>Main risk</td><td>Locks your cash into the house; the rate stays as it is</td><td>Costs money up front and may restart the term</td></tr>
        </tbody>
      </table>

      <h2>How much does a recast lower your payment?</h2>
      <p>
        Assume a <strong>$400,000 loan at 6.5% for 30 years</strong> (an illustrative rate, not a quote). The principal-and-interest
        payment is <strong>$2,528</strong>. After five years of payments you owe about <strong>$374,444</strong>, with 25 years left.
        You then make a one-off <strong>$50,000</strong> payment, which leaves a balance of about <strong>$324,444</strong>.
      </p>
      <p>
        Without a recast, the payment stays at $2,528 and the loan simply ends sooner. With a recast, the same balance is spread
        over the remaining 300 months at 6.5%, and the payment becomes <strong>$2,191</strong>, which is $338 lower. If you had made
        no lump sum at all, you would owe about $384,038 in interest from this point on.
      </p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Monthly payment</th>
            <th>Time left</th>
            <th>Interest from here</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>No lump sum</td><td>$2,528</td><td>25 years</td><td>$384,038</td></tr>
          <tr><td>Lump sum, keep paying $2,528</td><td>$2,528</td><td>18 years 4 months</td><td>$231,460</td></tr>
          <tr><td>Lump sum, then recast</td><td>$2,191</td><td>25 years</td><td>$332,757</td></tr>
        </tbody>
      </table>
      <p>
        Both choices use the same $50,000. Recasting saves about $51,281 in interest, while keeping the old payment saves about
        $152,577 and ends the loan 6 years 8 months sooner. The recast buys monthly breathing room instead. If a $300 fee applied
        (an assumption), the $338 monthly saving would repay it in about a month.
      </p>

      <h2>When does refinancing beat recasting?</h2>
      <p>
        A refinance wins when the market rate is well below your current one. Suppose that after the lump sum you refinance the
        $324,444 balance into a new 25-year loan, with closing costs assumed at 2% of the new loan ($6,489). The new rates below are
        hypothetical. The break-even compares the refinance with the recast payment of $2,191.
      </p>
      <table>
        <thead>
          <tr>
            <th>New rate</th>
            <th>New payment</th>
            <th>Saving vs recast</th>
            <th>Break-even</th>
            <th>Interest from here</th>
            <th>Lifetime gain vs recast*</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>6.0%</td><td>$2,090</td><td>$100</td><td>≈ 65 months</td><td>$302,675</td><td>$23,593</td></tr>
          <tr><td>5.5%</td><td>$1,992</td><td>$198</td><td>≈ 33 months</td><td>$273,267</td><td>$53,001</td></tr>
          <tr><td>5.0%</td><td>$1,897</td><td>$294</td><td>≈ 22 months</td><td>$244,556</td><td>$81,712</td></tr>
        </tbody>
      </table>
      <p>
        <small>*Interest on the recast loan ($332,757) minus interest on the new loan, minus the $6,489 closing costs, if each loan runs to the end of its term.</small>
      </p>
      <p>
        A small rate drop does not clear the bar. A 0.25-point drop (to 6.25%) lowers the payment to $2,140, only $50 below the
        recast payment, and would take about 129 months to repay the closing costs. The rule is the same as in our{" "}
        <Link href="/guides/refinance-break-even">refinance break-even guide</Link>: divide the costs by the monthly saving and
        compare the answer with how long you expect to stay.
      </p>

      <h2>What about the money you used for the lump sum?</h2>
      <p>
        A recast uses cash you already have, so it only makes sense if you can spare it. Money paid into the house is hard to get
        back, and keeping an emergency fund comes first. Also compare the guaranteed return of paying down a 6.5% loan with what
        you might earn elsewhere, as our guide to <Link href="/guides/overpay-mortgage-or-invest">overpaying a mortgage or investing</Link>{" "}
        explains. A refinance, in contrast, can also pull cash out of the home. See <Link href="/guides/cash-out-refinance">cash-out refinance</Link>.
      </p>

      <h2>How do I decide?</h2>
      <ol>
        <li>Check whether your loan can be recast, what the minimum lump sum is and what the fee is. Many FHA and VA loans aren&apos;t eligible, so ask your servicer.</li>
        <li>Get today&apos;s refinance rate and fees as a Loan Estimate. The{" "}
          <a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer">CFPB home buying guide</a>{" "}
          explains how to read one.
        </li>
        <li>Enter your balance, rate and remaining term in the <Link href="/calculators/refinance">refinance calculator</Link> and note the break-even months.</li>
        <li>If your rate is already close to the market rate, a recast is usually simpler and cheaper.</li>
        <li>If the market rate is far below yours and you will stay past the break-even, a refinance may be better, with or without a lump sum.</li>
        <li>If you do not need the lower payment, keep paying the old amount. It shortens the loan and saves the most interest, as the table above shows.</li>
      </ol>
      <p>
        See your current balance and the effect of an extra payment on the{" "}
        <Link href="/calculators/loan-amortization">loan amortization calculator</Link>, and our guide to{" "}
        <Link href="/guides/extra-mortgage-payments">extra mortgage payments</Link> for the wider picture. If you are curious how
        much interest a loan costs overall, read{" "}
        <Link href="/guides/how-much-interest-on-a-mortgage">how much interest you will pay on a mortgage</Link>.
      </p>

      <h2>Is this the same in the UK and Europe?</h2>
      <p>
        &quot;Recast&quot; is mainly a US term. In the UK, many lenders recalculate your monthly payment after an overpayment or
        offer a choice between a lower payment and a shorter term, but practice and limits on overpayments (including early
        repayment charges during a fixed deal) vary by lender, so check your lender. Remortgaging in the UK and refinancing in the
        euro area is closer to the US refinance: a new deal with a new rate and fees. The same break-even logic applies.
      </p>

      <h2>What are the common mistakes?</h2>
      <ul>
        <li><strong>Assuming a lump sum lowers the payment automatically.</strong> It does not unless you recast.</li>
        <li><strong>Draining your cash.</strong> Leave an emergency fund before sending a lump sum to the lender.</li>
        <li><strong>Refinancing for a small rate drop.</strong> The closing costs can outweigh the saving for years.</li>
        <li><strong>Restarting a 30-year term.</strong> A lower payment on a longer term can mean more total interest.</li>
      </ul>
      <p>
        All figures are illustrations based on the stated assumptions, not quotes or advice. Test your own loan with the{" "}
        <Link href="/calculators/mortgage">mortgage calculator</Link>.
      </p>
    </GuideLayout>
  );
}
