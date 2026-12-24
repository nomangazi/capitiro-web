import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "home-equity-loan-vs-heloc";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        A home equity loan gives you one lump sum with a usually fixed rate and a level payment. A HELOC (home equity line of
        credit) is a credit line with a usually variable rate that you draw from as needed. In the example below, at an assumed 8.5% rate, borrowing $50,000
        costs <strong>$492.37 a month</strong> as a 15-year home equity loan, while a HELOC starts at{" "}
        <strong>$354.17 a month</strong> interest-only but can cost far more over its life.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>Choose between them mainly on two questions: do you need all the money now, and can your budget absorb a payment that changes?</li>
        <li>An interest-only HELOC payment is low because it repays none of the balance. After the draw period, the payment rises.</li>
        <li>In our example, the HELOC costs $96,639 in interest over 30 years if the rate never moves, against $38,627 for the 15-year loan. Most of that gap comes from borrowing for longer.</li>
        <li>A 2-point rate rise in the repayment phase lifts the HELOC payment from $433.91 to $499.19.</li>
        <li>Both are secured by your home, so missed payments can put it at risk. All rates here are illustrative assumptions, not current market rates.</li>
      </ul>

      <h2>What is the difference between a home equity loan and a HELOC?</h2>
      <p>
        Home equity is your home&apos;s value minus what you still owe on it. Both products let you borrow against part of it, and
        both usually sit behind your existing mortgage as a second loan, so your first mortgage rate stays as it is.
      </p>
      <table>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Home equity loan</th>
            <th>HELOC</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>How you get the money</td><td>One lump sum at closing</td><td>Draw what you need, up to a limit</td></tr>
          <tr><td>Interest rate</td><td>Usually fixed</td><td>Usually variable</td></tr>
          <tr><td>Interest charged on</td><td>The whole loan from day one</td><td>Only what you have drawn</td></tr>
          <tr><td>Payments</td><td>Level principal and interest</td><td>Often interest-only in the draw period, then principal and interest</td></tr>
          <tr><td>Upfront and ongoing costs</td><td>Some closing costs</td><td>Often lower upfront; some have annual or other fees</td></tr>
          <tr><td>Main risk</td><td>Paying interest on money you did not need</td><td>Rising rates and a payment jump</td></tr>
        </tbody>
      </table>
      <p>
        Terms differ between lenders. Some HELOCs let you lock part of the balance at a fixed rate, and a lender may be able to
        freeze or reduce a credit line in some circumstances, such as a drop in the home&apos;s value. Read the agreement.
      </p>

      <h2>How is a home equity loan payment calculated?</h2>
      <p>
        It works like any other amortizing loan: the payment is set so the balance reaches zero at the end of the term. These are
        the figures for <strong>$50,000</strong> at an assumed fixed rate of <strong>8.5%</strong>, excluding closing costs.
      </p>
      <table>
        <thead>
          <tr>
            <th>Term</th>
            <th>Monthly payment</th>
            <th>Total interest</th>
            <th>Total repaid</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>10 years</td><td>$619.93</td><td>$24,391</td><td>$74,391</td></tr>
          <tr><td>15 years</td><td>$492.37</td><td>$38,627</td><td>$88,627</td></tr>
          <tr><td>20 years</td><td>$433.91</td><td>$54,139</td><td>$104,139</td></tr>
        </tbody>
      </table>
      <p>
        In the first month of the 15-year loan, $354.17 is interest and only $138.20 reduces the balance. The principal share
        grows each month. You can see the full schedule, and test extra payments, in the{" "}
        <Link href="/calculators/loan-amortization">loan amortization calculator</Link>.
      </p>

      <h2>How does a HELOC payment work?</h2>
      <p>
        Many HELOCs have two phases. During the <strong>draw period</strong> you can borrow and often need to pay only the
        interest. During the <strong>repayment period</strong> borrowing stops and you pay off the balance. An interest-only
        payment is simply the balance multiplied by the annual rate, divided by 12.
      </p>
      <p>
        Assume you draw the full $50,000 at the start, with a 10-year interest-only draw period, a 20-year repayment period and a
        starting rate of 8.5%. The draw payment is <strong>$354.17</strong>. Over 10 years that is $42,500 of interest, and you
        still owe $50,000. If the rate is unchanged, the repayment-period payment is <strong>$433.91</strong>, a rise of $79.74.
      </p>
      <p>
        Real HELOC bills can differ: rates can reset often, lenders may set minimum payments differently, and draws and
        repayments change the balance from month to month.
      </p>

      <h2>What happens if HELOC rates rise?</h2>
      <p>
        The table keeps the draw period at 8.5% and then applies one rate for the whole repayment period. That is a simplification,
        since a variable rate can move at any time.
      </p>
      <table>
        <thead>
          <tr>
            <th>Repayment-period rate</th>
            <th>Payment, years 11 to 30</th>
            <th>Change from $354.17</th>
            <th>Total interest, 30 years</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>6.5% (2 points lower)</td><td>$372.79</td><td>+$18.62</td><td>$81,969</td></tr>
          <tr><td>8.5% (unchanged)</td><td>$433.91</td><td>+$79.74</td><td>$96,639</td></tr>
          <tr><td>10.5% (2 points higher)</td><td>$499.19</td><td>+$145.02</td><td>$112,306</td></tr>
        </tbody>
      </table>
      <p>
        A rise can also hit during the draw period. At 10.5%, the interest-only payment on $50,000 is $437.50 instead of $354.17.
        If the rate stayed at 10.5% for all 30 years, total interest would be $122,306. HELOC agreements usually state a maximum rate (a lifetime cap), so ask what
        the highest possible rate is and work out the payment at that level. Our guide to{" "}
        <Link href="/guides/fixed-vs-variable-rate-mortgage">fixed vs variable rates</Link> explains the trade-off in more detail.
      </p>

      <h2>Which costs less: a home equity loan or a HELOC?</h2>
      <p>
        It depends on how much you draw, how fast you repay it and where rates go. The 30-year HELOC above looks expensive partly
        because it runs twice as long as the 15-year loan. To compare like with like, suppose the HELOC has a 10-year
        interest-only draw and then only 5 years to repay, so both finish after 15 years.
      </p>
      <table>
        <thead>
          <tr>
            <th>$50,000 over 15 years at 8.5%</th>
            <th>Home equity loan</th>
            <th>HELOC, interest-only first</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Payment, years 1 to 10</td><td>$492.37</td><td>$354.17</td></tr>
          <tr><td>Payment, years 11 to 15</td><td>$492.37</td><td>$1,025.83</td></tr>
          <tr><td>Balance after 10 years</td><td>$23,999</td><td>$50,000</td></tr>
          <tr><td>Total interest</td><td>$38,627</td><td>$54,050</td></tr>
        </tbody>
      </table>
      <p>
        Even at the same rate and end date, waiting to repay principal costs about $15,423 more. If the HELOC rate were 10.5% for
        those last 5 years, the payment would be $1,074.70 and total interest $56,982. On the other hand, you are usually free to
        pay more than the minimum. At a steady 8.5%, paying $492.37 a month on the HELOC from the start would clear it on the same
        schedule as the loan. Check for prepayment or early closure fees first.
      </p>

      <h2>How do I decide between them?</h2>
      <ol>
        <li><strong>Define the need.</strong> A single known cost, such as a quoted roof replacement, suits a lump-sum loan. Staged or uncertain costs, such as a renovation in phases, may suit a line of credit.</li>
        <li><strong>Test your budget.</strong> If a higher payment would strain it, favour a fixed rate and level payment.</li>
        <li><strong>Plan the payoff date.</strong> With a HELOC, set your own repayment amount instead of relying on the interest-only minimum.</li>
        <li><strong>Compare written offers.</strong> Look at the rate, margin, caps, fees, draw and repayment periods, and any balloon payment. The{" "}
          <a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer">CFPB home buying and mortgage resources</a>{" "}
          are a useful starting point.
        </li>
        <li><strong>Add it to your housing costs.</strong> Put your current mortgage into the <Link href="/calculators/mortgage">mortgage calculator</Link>, then add the new payment to see the full monthly figure.</li>
        <li><strong>Price the other routes.</strong> A <Link href="/guides/cash-out-refinance">cash-out refinance</Link> replaces your whole mortgage, which matters if your current rate is low. The <Link href="/calculators/refinance">refinance calculator</Link> shows that option.</li>
      </ol>
      <p>
        If the goal is to pay off cards or other loans, remember that this turns unsecured debt into debt secured on your home.
        Read <Link href="/guides/debt-consolidation-loans">debt consolidation loans</Link> before you do that.
      </p>

      <h2>Is the interest tax deductible?</h2>
      <p>
        In the US, interest on these loans may be deductible only when the funds are used to buy, build or substantially improve
        the home that secures the loan. You generally need to itemize deductions, and other limits apply, so check{" "}
        <a href="https://www.irs.gov/publications/p936" target="_blank" rel="noopener noreferrer">IRS Publication 936</a> or ask a
        tax professional.
      </p>

      <h2>What are the UK and EU equivalents?</h2>
      <p>
        HELOCs are mainly a US product. In the UK, the closest routes are usually a further advance, which is extra borrowing from
        your current mortgage lender, or a second-charge mortgage, which is a separate loan secured on the same property. Rates,
        fees, early repayment charges and affordability checks vary by lender. Across the EU, the available products and rules
        differ by country, so check with a local lender or adviser. The payment arithmetic above works in any currency.
      </p>

      <h2>FAQ</h2>
      <h3>Is a HELOC payment lower than a home equity loan payment?</h3>
      <p>
        Often at the start, if the HELOC is interest-only. In the example it is $354.17 against $492.37. It can be higher later,
        when the balance has to be repaid.
      </p>
      <h3>What is the monthly payment on a $50,000 home equity loan?</h3>
      <p>
        At an assumed 8.5%, it is $619.93 over 10 years, $492.37 over 15 years and $433.91 over 20 years. Your rate and fees
        depend on the lender and your circumstances.
      </p>
      <h3>Can I pay off a HELOC early?</h3>
      <p>
        Usually you can pay down the balance at any time, but closing the line early may carry a fee. Ask before you sign.
      </p>
    </GuideLayout>
  );
}
