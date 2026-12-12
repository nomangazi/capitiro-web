import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "roth-vs-traditional-401k";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** $6,000 a year of pre-tax pay for 30 years at 7%. Traditional invests $6,000; Roth invests $4,680 after an assumed 22% tax. Balances: $609,985 and $475,789. */
const OUTCOMES = [
  { rate: "12%", trad: "$536,787", roth: "$475,789", result: "Traditional ahead by $60,999" },
  { rate: "22% (same as now)", trad: "$475,789", roth: "$475,789", result: "Tie" },
  { rate: "24%", trad: "$463,589", roth: "$475,789", result: "Roth ahead by $12,200" },
  { rate: "32%", trad: "$414,790", roth: "$475,789", result: "Roth ahead by $60,999" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        A traditional 401(k) gives you a tax break now and taxes the money when you withdraw it. A Roth 401(k) gives no break now
        and, if the rules are met, no tax on withdrawals. So which saves more tax depends on one thing: your tax rate today
        compared with your tax rate in retirement.{" "}
        <strong>
          In the example below, the two tie if your rate stays at 22%, and the winner is ahead by $60,999 if your retirement rate
          turns out 10 points lower or higher.
        </strong>{" "}
        This guide shows the maths and how to choose.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>Traditional contributions reduce taxable pay now and are taxed as ordinary income later. Roth contributions are taxed now and qualified withdrawals are tax-free.</li>
        <li>For the same take-home pay, a Roth account holds fewer dollars, because you invest the money after tax. The example compares $6,000 traditional with $4,680 Roth.</li>
        <li>If your tax rate is the same now and in retirement, the two give the same after-tax result ($475,789 in the example).</li>
        <li>If your rate falls in retirement, traditional wins. If it rises, Roth wins. Nobody knows future rates, so many people split contributions.</li>
        <li>Both share one 2026 employee limit of $24,500, and neither has an income limit for contributing.</li>
      </ul>
      <p>
        <small>
          Every figure is illustrative, not a forecast. Assumptions: $6,000 a year of pre-tax pay is set aside (paid as $500 a
          month), invested for 30 years at a constant 7% a year compounded monthly, with contributions made at the end of each
          month. The 22% current rate and the retirement rates of 12%, 22%, 24% and 32% are example assumptions, not
          bracket thresholds, and they ignore state tax and the effect of withdrawals on your bracket. Figures were calculated
          with the same maths as the <Link href="/calculators/compound-interest">compound interest calculator</Link> and are
          rounded to the nearest dollar; differences are worked out before rounding.
        </small>
      </p>

      <h2>What is the difference between a Roth and traditional 401(k)?</h2>
      <p>
        Both are workplace retirement accounts, and money in both grows without yearly tax on the gains. The difference is when
        you pay tax. With a traditional 401(k) you pay tax when you take money out. With a Roth 401(k) you pay tax on the money
        before it goes in, and qualified withdrawals, which must meet age and holding-period tests, come out tax-free. A Roth
        option only exists if your employer&apos;s plan offers it. For how a 401(k) differs from an IRA, see our guide to{" "}
        <Link href="/guides/401k-vs-ira">401(k) vs IRA</Link>.
      </p>

      <h2>How do the two account types compare?</h2>
      <table>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Traditional 401(k)</th>
            <th>Roth 401(k)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Tax on contributions</td>
            <td>Pre-tax, so taxable pay is lower now</td>
            <td>After-tax, with no deduction now</td>
          </tr>
          <tr>
            <td>Tax on withdrawals</td>
            <td>Taxed as ordinary income</td>
            <td>Tax-free if qualified</td>
          </tr>
          <tr>
            <td>2026 employee limit</td>
            <td colSpan={2}>$24,500 in total across both types, not $24,500 each</td>
          </tr>
          <tr>
            <td>Catch-up at age 50 or older</td>
            <td colSpan={2}>$8,000 extra ($11,250 at ages 60 to 63 if the plan allows). Above a pay threshold, catch-ups must be Roth.</td>
          </tr>
          <tr>
            <td>Employer match</td>
            <td>Pre-tax, taxed when withdrawn</td>
            <td>Often still pre-tax; a plan may allow a Roth match, which is taxed in the year it is made</td>
          </tr>
          <tr>
            <td>Required minimum distributions</td>
            <td>Required from age 73 or 75, depending on birth year</td>
            <td>None from 2024 under SECURE 2.0</td>
          </tr>
          <tr>
            <td>Income limits to contribute</td>
            <td>None</td>
            <td>None (unlike a Roth IRA)</td>
          </tr>
        </tbody>
      </table>
      <p>
        The limits come from the IRS{" "}
        <a
          href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500"
          target="_blank"
          rel="noopener noreferrer"
        >
          announcement of 2026 retirement plan limits
        </a>
        . They change most years, so check the current figures before you contribute.
      </p>

      <h2>Which leaves you more money after tax?</h2>
      <p>
        Compare like with like. Suppose you set aside $6,000 a year of pay. In a traditional 401(k), all $6,000 goes in. In a
        Roth 401(k), you pay tax first. At a 22% rate that leaves $6,000 × (1 − 0.22) = $4,680 to invest. Over 30 years at 7%,
        the traditional account grows to $609,985 and the Roth account to $475,789. The Roth balance looks smaller, but it is
        all yours. The traditional balance is only partly yours, because tax is still due.
      </p>
      <table>
        <thead>
          <tr>
            <th>Tax rate in retirement</th>
            <th>Traditional, after tax</th>
            <th>Roth (tax-free)</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {OUTCOMES.map((r) => (
            <tr key={r.rate}>
              <td>{r.rate}</td>
              <td>{r.trad}</td>
              <td>{r.roth}</td>
              <td>{r.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The traditional figures take the $609,985 balance and remove the tax rate. At 22%, tax would be $134,197, leaving
        $475,789, the same as the Roth. So neither type is better by itself. The better one is the one taxed at the lower rate.
        Try your own numbers in the <Link href="/calculators/compound-interest">compound interest calculator</Link>.
      </p>

      <h2>What if your tax rate changes in retirement?</h2>
      <p>
        Traditional tends to win if you expect a lower rate later, for example because your income will drop when you stop
        working. Roth tends to win if you expect a higher rate, for example because you are early in your career, or because you
        think tax rates in general may rise. The example shows the gap can be large: $60,999 either way when the rate differs by
        10 points.
      </p>
      <p>
        Two cautions. First, your rate in retirement depends on how much you withdraw, your other income and the tax law of the
        day, none of which you can know. Second, tax rates are tiered, so what matters is the rate on your last dollars, not the
        average. Because the future is uncertain, splitting contributions between traditional and Roth gives you some
        tax-free money and some taxable money to draw from, which can help you manage your rate each year.
      </p>

      <h2>How do employer matches and RMDs work for Roth?</h2>
      <p>
        <strong>Employer match.</strong> Traditionally, matching money goes into the pre-tax side of the plan even if you
        contribute to the Roth side, and it is taxed when you withdraw it. Some plans can now offer the match as Roth money,
        which is taxed in the year it is added to your account. Ask your plan administrator what yours does. Either way, a
        match is worth capturing first. See our <Link href="/guides/401k-vs-ira">401(k) vs IRA guide</Link> for what a match
        can add over 30 years.
      </p>
      <p>
        <strong>Required minimum distributions (RMDs).</strong> Traditional 401(k) balances must start to be withdrawn at age 73
        or 75, depending on your birth year. Before 2024, Roth 401(k) balances had the same rule. Under SECURE 2.0, Roth 401(k)
        accounts no longer have RMDs during your lifetime from 2024, which puts them in line with a Roth IRA. The IRS covers
        the rules in its{" "}
        <a
          href="https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs"
          target="_blank"
          rel="noopener noreferrer"
        >
          required minimum distribution FAQs
        </a>
        . Because RMDs can push traditional withdrawals into a higher bracket, no RMDs on the Roth side is one real advantage.
      </p>

      <h2>How to decide</h2>
      <ol>
        <li>Contribute enough to get the full employer match, whichever type you choose.</li>
        <li>Estimate your tax rate now and what you expect in retirement. If you expect them to be about equal, either type works.</li>
        <li>Lean Roth if you are early in your career, in a low bracket now, or want tax-free money and no RMDs.</li>
        <li>Lean traditional if you are in a high bracket now and expect a lower one later, or you need the tax saving to afford saving at all.</li>
        <li>If you are unsure, split your contributions. You can change the split each year.</li>
        <li>Check whether your total savings are on track with the <Link href="/calculators/retirement">retirement calculator</Link>, and compare them with the benchmarks in <Link href="/guides/retirement-savings-by-age">retirement savings by age</Link>.</li>
      </ol>

      <h2>Frequently asked questions</h2>
      <h3>Can I contribute to both a Roth and a traditional 401(k)?</h3>
      <p>
        Usually yes, if your plan offers both. The $24,500 limit for 2026 applies to your combined employee contributions, so
        you could put $12,000 in one and $12,500 in the other, but not $24,500 in each.
      </p>
      <h3>Is there an income limit for a Roth 401(k)?</h3>
      <p>
        No. Unlike a Roth IRA, a Roth 401(k) has no income limit for contributing, so higher earners can use it.
      </p>
      <h3>Is a Roth 401(k) tax-free forever?</h3>
      <p>
        Qualified withdrawals are tax-free under current rules, but they must meet age and holding-period tests, and tax law can
        change. Withdrawals that are not qualified can be partly taxable and may carry an additional tax.
      </p>
      <h3>Which is better for a high earner?</h3>
      <p>
        A higher current rate favours traditional if you expect a lower rate later. Retirees with large pensions or other income
        can still have a high rate, which favours Roth. The comparison above is the same either way.
      </p>
      <p>
        This guide is general information, not personal financial or tax advice. Tax rules and limits change, and your own
        situation may differ, so check with the IRS or a qualified adviser.
      </p>
    </GuideLayout>
  );
}
