import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "mortgage-rates-and-affordability";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        <strong>A higher mortgage rate does not change your income, but it shrinks the loan that income can carry.</strong> For the
        household in this guide, every extra percentage point of rate removes roughly $21,000 to $27,500 from the maximum home price.
        Below, we show the numbers rate by rate, then how to use them when you decide whether to buy, wait or pay for a lower rate.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>On an assumed $100,000 income, $500 of monthly debts and $60,000 down, the maximum home price is $381,319 at 5% and $308,338 at 8%, a drop of $72,981.</li>
        <li>Each 1 percentage point of rate costs this household about $27,500 of buying power between 5% and 6%, and about $21,300 between 7% and 8%.</li>
        <li>On a fixed $300,000 loan, the monthly principal and interest rises from $1,610 at 5% to $2,201 at 8%, an extra $591 a month.</li>
        <li>The effect is largest at low rates, so the first point of increase hurts most in percentage and dollar terms.</li>
        <li>All rates here are assumptions for comparison. They are not forecasts or today&apos;s market rates.</li>
      </ul>

      <h2>How do mortgage rates change what you can afford?</h2>
      <p>
        Lenders cap your housing payment as a share of income. Under the common 28/36 guideline, the housing payment is limited to
        28% of gross monthly income, and housing plus other debts to 36%. Our guide to{" "}
        <Link href="/guides/how-much-house-can-i-afford">how much house you can afford</Link> explains those limits in full, so we do
        not repeat them here. What matters is that the limit is a <em>payment</em>, not a price. When the rate rises, each borrowed
        dollar costs more per month, so the same payment supports a smaller loan.
      </p>
      <p>
        <strong>The household and rates below are assumptions, not quotes.</strong> We use a $100,000 gross income ($8,333 a month),
        $500 a month of other debts, a $60,000 down payment, a 30-year fixed loan, 1.1% annual property tax, $1,500 a year of home
        insurance, 0.5% annual PMI when the loan is above 80% of the price, and no HOA fees. These are the calculator&apos;s default
        tax, insurance and PMI inputs. In every row the 28% front-end limit binds: it allows a $2,333 housing payment, while the
        36% limit would allow $2,500.
      </p>

      <h2>What does each rate do to your maximum price?</h2>
      <p>
        We ran the same household through the{" "}
        <Link href="/calculators/home-affordability">home affordability calculator</Link> at six assumed rates. The last column is a
        separate comparison: the monthly principal and interest on a fixed $300,000 loan at each rate.
      </p>
      <table>
        <thead>
          <tr>
            <th>Assumed rate</th>
            <th>Max home price</th>
            <th>Max loan</th>
            <th>P&amp;I on that loan / month</th>
            <th>P&amp;I on a $300,000 loan / month</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>5%</td>
            <td>$381,319</td>
            <td>$321,319</td>
            <td>$1,725</td>
            <td>$1,610</td>
          </tr>
          <tr>
            <td>6%</td>
            <td>$353,816</td>
            <td>$293,816</td>
            <td>$1,762</td>
            <td>$1,799</td>
          </tr>
          <tr>
            <td>6.5%</td>
            <td>$341,334</td>
            <td>$281,334</td>
            <td>$1,778</td>
            <td>$1,896</td>
          </tr>
          <tr>
            <td>7%</td>
            <td>$329,626</td>
            <td>$269,626</td>
            <td>$1,794</td>
            <td>$1,996</td>
          </tr>
          <tr>
            <td>7.5%</td>
            <td>$318,644</td>
            <td>$258,644</td>
            <td>$1,808</td>
            <td>$2,098</td>
          </tr>
          <tr>
            <td>8%</td>
            <td>$308,338</td>
            <td>$248,338</td>
            <td>$1,822</td>
            <td>$2,201</td>
          </tr>
        </tbody>
      </table>
      <p>
        Two things stand out. First, the maximum price falls steadily as the rate rises: from $381,319 at 5% to $308,338 at 8%, a
        loss of $72,981, or about 19%. Second, the P&amp;I on the maximum loan barely moves ($1,725 to $1,822). That is the point:
        the budget stays put, so the loan has to shrink to hold the payment. Because the down payment is a fixed $60,000, every
        dollar of lost loan is a dollar of lost home price.
      </p>
      <p>
        P&amp;I is only part of the budget. At 6.5%, for example, the $2,333 payment is $1,778 of P&amp;I plus $313 of property tax,
        $125 of insurance and $117 of PMI. A lower price also lowers the tax and PMI, which is why the loan does not shrink faster.
      </p>

      <h2>How much buying power does each percentage point cost?</h2>
      <p>
        From our own table, the price lost per full percentage point depends on where you start:
      </p>
      <ul>
        <li><strong>5% to 6%:</strong> about $27,500 less (the price falls from $381,319 to $353,816).</li>
        <li><strong>6% to 7%:</strong> about $24,200 less ($353,816 to $329,626).</li>
        <li><strong>7% to 8%:</strong> about $21,300 less ($329,626 to $308,338).</li>
      </ul>
      <p>
        <strong>Rule of thumb for this household: each extra point of rate costs roughly $21,000 to $27,500 of home price, about
        6.5% to 7% of the price.</strong> Across the whole 5% to 8% range the average is about $24,300 per point. This is a rule
        from our assumed numbers, not a universal constant. Your income, debts, down payment and local tax rate will change it, so
        rerun the calculator with your own inputs.
      </p>

      <h2>What does a rate change do to a fixed loan?</h2>
      <p>
        If you have already chosen a house and loan size, the same rate move shows up as a higher payment instead. On a $300,000
        loan, the P&amp;I goes from $1,610 at 5% to $1,799 at 6% and $2,201 at 8%. Moving from 6.5% to 7.5% alone adds about $200 a
        month ($1,896 to $2,098). Test your own loan in the <Link href="/calculators/mortgage">mortgage calculator</Link>.
      </p>

      <h2>Worked example: can this buyer absorb a rate rise?</h2>
      <p>
        Suppose the buyer in our example locks the maximum at an assumed 6.5%: a $341,334 home, a $281,334 loan, and a $2,333
        housing payment. Now stress-test it. If they had been quoted 8% on the same loan instead, the P&amp;I would be $2,064
        rather than $1,778, a rise of $286 a month. With tax, insurance and PMI unchanged, the total housing payment would be
        $2,619, or 31.4% of gross income, above the 28% guideline of $2,333.
      </p>
      <p>
        The practical lesson is to decide the payment you are comfortable with first, and let the rate set the price. If the buyer
        sticks to $2,333 at 8%, the house they can afford is the $308,338 one in the table, not the $341,334 one.
      </p>

      <h2>How do you decide: buy now, wait, or pay for a lower rate?</h2>
      <ol>
        <li><strong>Stress-test your payment.</strong> Run the loan at one or two percentage points above your quote. If the higher payment would break your budget, choose a cheaper home or a larger down payment. This matters most for variable-rate loans, which our <Link href="/guides/fixed-vs-variable-rate-mortgage">fixed vs variable rate guide</Link> compares.</li>
        <li><strong>Compare buying with waiting honestly.</strong> Waiting for a lower rate only helps if the rate actually falls and prices do not rise by more. Nobody can promise either, so price the wait: rent paid, savings added, and the risk that the house costs more.</li>
        <li><strong>Remember you can refinance later.</strong> If rates fall after you buy, a refinance may lower the payment, but it has closing costs and no guarantee, so do not rely on it to make today&apos;s payment work.</li>
        <li><strong>Price any buydown with a break-even.</strong> Lenders may offer a lower rate in exchange for upfront points. As an illustration, assume one point ($3,000 on a $300,000 loan) lowers the rate from 6.5% to 6.25%. P&amp;I falls from $1,896 to $1,847, saving about $49 a month, so the $3,000 takes about 61 months (just over 5 years) to earn back. If you may sell or refinance sooner, it does not pay. Real offers vary, so read our <Link href="/guides/mortgage-points">mortgage points guide</Link>.</li>
        <li><strong>Keep reserves.</strong> A buyer who stretches to the limit leaves no room if the roof leaks or income drops. Keeping the emergency fund intact matters more than squeezing in an extra $10,000 of price.</li>
      </ol>

      <h2>How does this differ in the UK and Europe?</h2>
      <p>
        The details vary by country and lender, so treat this as general background rather than rules. UK lenders assess affordability
        from your income and spending rather than a single 28/36 ratio, and they are generally expected to check that you could still
        pay if rates rose, so the loan they offer can be lower than a simple calculation at your quoted rate would suggest. Many UK
        mortgages are fixed for two to five years and then move to a variable rate, so the rate you face at remortgage time matters
        as much as today&apos;s. In the EU, practice differs by country: some markets favour long fixed rates and others mostly
        floating ones. Wherever you are, ask your lender which rate they use to test affordability, and ask what your payment would
        be if the rate rose by one to three points. The calculator here uses US-style inputs, so adapt it for local taxes and fees.
      </p>

      <h2>What mistakes do buyers make with rates?</h2>
      <ul>
        <li><strong>Shopping by price alone.</strong> The same house can cost very different amounts a month at different rates, so compare the payment, not just the sticker price.</li>
        <li><strong>Assuming today&apos;s rate is permanent.</strong> It may be if fixed, but an adjustable loan can reset.</li>
        <li><strong>Paying for points without a break-even.</strong> A lower rate is worth it only if you keep the loan long enough.</li>
        <li><strong>Ignoring the rest of the payment.</strong> Tax, insurance and PMI take a share of the same budget, as the 6.5% breakdown above shows. For more on official mortgage shopping steps, the CFPB&apos;s{" "}
          <a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer">Buying a House tools</a>{" "}
          are a good starting point.</li>
      </ul>
      <p>
        All figures are illustrations from the stated assumptions, not offers or advice, and every rate is an assumption rather than a
        current market rate. Confirm real rates, fees and eligibility with a lender before you decide.
      </p>
    </GuideLayout>
  );
}
