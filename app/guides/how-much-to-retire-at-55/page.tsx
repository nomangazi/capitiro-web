import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "how-much-to-retire-at-55";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        To retire at 55 and take $40,000 a year from your savings, you would need about{" "}
        <strong>$1,000,000 at a 4% withdrawal rate, or $1,142,857 at a more cautious 3.5%</strong>, in today&apos;s money. Your
        own target depends on your spending, on any income that starts later, and on how you cover the years before you can reach
        pensions. It is a planning estimate, not a guarantee.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>Start from yearly spending: divide it by 0.04 (× 25) or by 0.035 (about × 28.6).</li>
        <li>Retiring at 55 and planning to 95 means funding 40 years, longer than the 30 years usually linked to the 4% rule.</li>
        <li>Starting from zero at 30, reaching $1,000,000 by 55 takes $1,443 a month at an assumed 6% return. Starting from zero at 45, it takes $6,102.</li>
        <li>If you want $1,000,000 of today&apos;s buying power, inflation raises the target and the monthly amount.</li>
        <li>Plan separately for the bridge years before you can use pensions or Social Security.</li>
      </ul>

      <h2>How big a nest egg do you need to retire at 55?</h2>
      <p>
        Work out what you expect to spend in a year, including tax and health costs, then divide by a withdrawal rate. This is
        the share of your savings you take in the first year, with the amount then raised for inflation. The table assumes all
        spending comes from savings.
      </p>
      <table>
        <thead>
          <tr>
            <th>Monthly spending</th>
            <th>Yearly spending</th>
            <th>Target at 4%</th>
            <th>Target at 3.5%</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$2,000</td><td>$24,000</td><td>$600,000</td><td>$685,714</td></tr>
          <tr><td>$3,000</td><td>$36,000</td><td>$900,000</td><td>$1,028,571</td></tr>
          <tr><td>$4,000</td><td>$48,000</td><td>$1,200,000</td><td>$1,371,429</td></tr>
          <tr><td>$5,000</td><td>$60,000</td><td>$1,500,000</td><td>$1,714,286</td></tr>
        </tbody>
      </table>
      <p>
        The same arithmetic works in pounds or euros. Our <Link href="/guides/fire-number">FIRE number guide</Link> covers the
        formula in more detail.
      </p>

      <h2>Is the 4% rule safe for a 40-year retirement?</h2>
      <p>
        It is less certain. The 4% guideline comes from US historical data and is usually discussed for a retirement of about 30
        years. From 55 to 95 is 40 years, which leaves more time for poor markets and rising prices to do damage. A lower rate
        such as 3.5% gives more margin, though no rate is guaranteed. On $40,000 of yearly spending, that extra caution means
        saving $142,857 more. See <Link href="/guides/4-percent-rule">the 4% rule explained</Link> for its limits, including the
        risk of bad returns early on.
      </p>
      <p>
        Inflation matters over that span. At an assumed 2.5% a year, spending that costs $40,000 today would cost about $107,403
        in 40 years.
      </p>

      <h2>How much do you need to save each month to retire at 55?</h2>
      <p>
        The table starts from zero savings and assumes a 6% annual return compounded monthly, level deposits at the end of each
        month, and no fees or taxes. The 6% is an assumption, not a forecast. These targets are fixed amounts in the money of
        the year you turn 55.
      </p>
      <table>
        <thead>
          <tr>
            <th>Start age</th>
            <th>Years to 55</th>
            <th>To reach $1,000,000</th>
            <th>To reach $1,142,857</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>30</td><td>25</td><td>$1,443 a month</td><td>$1,649 a month</td></tr>
          <tr><td>35</td><td>20</td><td>$2,164 a month</td><td>$2,473 a month</td></tr>
          <tr><td>40</td><td>15</td><td>$3,439 a month</td><td>$3,930 a month</td></tr>
          <tr><td>45</td><td>10</td><td>$6,102 a month</td><td>$6,974 a month</td></tr>
        </tbody>
      </table>
      <p>
        Those targets ignore inflation, so they will buy less by the time you get there. To have the buying power of $1,000,000
        today, at an assumed 2.5% inflation, the figures look like this:
      </p>
      <table>
        <thead>
          <tr>
            <th>Start age</th>
            <th>Target in future money</th>
            <th>Monthly saving</th>
            <th>Total you pay in (unrounded deposits)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>30</td><td>$1,853,944</td><td>$2,675</td><td>$802,580</td></tr>
          <tr><td>35</td><td>$1,638,616</td><td>$3,546</td><td>$851,154</td></tr>
          <tr><td>40</td><td>$1,448,298</td><td>$4,980</td><td>$896,413</td></tr>
          <tr><td>45</td><td>$1,280,085</td><td>$7,811</td><td>$937,337</td></tr>
        </tbody>
      </table>
      <p>
        This second table is the more realistic one to plan with. Returns change the answer too: for a 35-year-old aiming at
        $1,000,000 (not adjusted for inflation), the monthly figure is $2,433 at 5%, $2,164 at 6% and $1,920 at 7%. Test your own
        assumptions with the <Link href="/calculators/compound-interest">compound interest calculator</Link>.
      </p>

      <h2>What are the bridge years, and what do they cost?</h2>
      <p>
        The bridge years are the gap between stopping work and being able to draw pensions or state benefits. At $40,000 a year
        in today&apos;s money, and ignoring any investment growth, the 7 years from 55 to 62 cost $280,000 and the 12 years from
        55 to 67 cost $480,000. That money is part of your nest egg, but it needs to be somewhere you can actually reach.
      </p>
      <p>
        Later income can lower the target. Suppose, hypothetically, a pension or benefit worth $15,000 a year in today&apos;s
        money starts at 67. At 3.5%, the remaining $25,000 of spending needs $714,286. Add $180,000 to replace the $15,000 for
        the 12 years before it starts, and the total is about $894,286. That is $248,571 less than $1,142,857. This is a rough
        shortcut: it ignores growth on the bridge money and assumes the later income keeps pace with prices and arrives as
        expected.
      </p>

      <h2>When can you access retirement money at 55?</h2>
      <h3>United States</h3>
      <p>
        Withdrawals from retirement accounts before age 59½ generally carry a 10% additional tax, on top of any income tax.
        One exception is often called the &quot;Rule of 55&quot;: if you leave your job in or after the calendar year you turn
        55, you can take money from that employer&apos;s 401(k) without the 10% penalty. It does not apply to IRAs or, in
        general, to plans left with earlier employers, and your plan&apos;s own withdrawal options still matter. Other exceptions
        exist; see the{" "}
        <a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-tax-on-early-distributions" target="_blank" rel="noopener noreferrer">
          IRS list of exceptions to the early distribution tax
        </a>
        .
      </p>
      <p>
        Social Security retirement benefits cannot start before 62, and claiming before your full retirement age permanently
        reduces them, as the{" "}
        <a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer">
          Social Security Administration explains
        </a>
        . Medicare eligibility generally starts at 65, so budget for health insurance until then. Our{" "}
        <Link href="/guides/401k-vs-ira">401(k) vs IRA guide</Link> compares the two account types.
      </p>
      <h3>United Kingdom</h3>
      <p>
        The normal minimum pension age for private and workplace pensions rises from 55 to 57 on 6 April 2028. After that, you
        generally cannot draw them at 55 unless you have a protected pension age or qualify on grounds such as ill health. For
        example, if you turn 55 after 6 April 2028 and have no protected pension age, spending £40,000 a year at ages 55 and 56
        would take £80,000 from other savings, such as a cash or stocks and shares ISA (ignoring inflation and growth). The State Pension starts later still. Check{" "}
        <a href="https://www.gov.uk/personal-pensions-your-rights" target="_blank" rel="noopener noreferrer">
          GOV.UK on personal pensions
        </a>{" "}
        and your scheme&apos;s rules, and see <Link href="/guides/isa-vs-sipp">ISA vs SIPP</Link>.
      </p>
      <h3>European Union</h3>
      <p>
        There is no single EU rule. State pension ages, early retirement options, access to private pensions and tax all vary by
        country, so check your national pension authority before fixing a date.
      </p>

      <h2>What does a worked example look like?</h2>
      <p>
        A hypothetical 40-year-old has $150,000 saved and wants $40,000 a year of today&apos;s spending from age 55, using a 3.5%
        withdrawal rate. The assumptions are a 6% return and 2.5% inflation.
      </p>
      <ol>
        <li>Target in today&apos;s money: $40,000 ÷ 0.035 = $1,142,857.</li>
        <li>Adjusted for 15 years of inflation, that is about $1,655,198 at 55.</li>
        <li>Saving needed on top of the $150,000 already invested: about $4,426 a month.</li>
        <li>
          Check: entering $4,426 into the <Link href="/calculators/retirement">retirement calculator</Link> gives about
          $1,655,278 at 55, or $1,142,912 in today&apos;s money, which supports about $3,333 a month of today&apos;s spending,
          before tax.
        </li>
      </ol>
      <p>
        If that monthly figure is too high, the levers are visible. Waiting until 60 lowers it to $2,978, even though the
        inflation-adjusted target rises to $1,872,705. Using 4% instead of 3.5% lowers it to $3,714, with less margin for a long
        retirement. If returns average 5% instead of 6%, it rises to $5,006.
      </p>

      <h2>How to decide whether retiring at 55 is realistic</h2>
      <ol>
        <li><strong>Track your spending.</strong> Add health insurance, home repairs and tax, which are easy to underestimate.</li>
        <li><strong>Pick two withdrawal rates.</strong> Compare 4% with 3.5% and see whether you can live with the higher target.</li>
        <li><strong>Map your income by age.</strong> List which money you can reach at 55, at pension access age and at state pension age.</li>
        <li><strong>Run a lower return.</strong> A plan that only works at an optimistic figure is fragile.</li>
        <li><strong>Keep a fallback.</strong> Part-time work, a later date or flexible spending can absorb a bad market.</li>
        <li><strong>Review every year</strong> and compare progress with <Link href="/guides/retirement-savings-by-age">savings benchmarks by age</Link>.</li>
      </ol>

      <h2>FAQ</h2>
      <h3>Can I retire at 55 with $500,000?</h3>
      <p>
        At 4% that supports $20,000 a year, and at 3.5% it supports $17,500, before tax. It may work with low costs or other
        income, but check the bridge years carefully.
      </p>
      <h3>Is $1 million enough to retire at 55?</h3>
      <p>
        It supports $40,000 a year at 4% or $35,000 at 3.5%, before tax. Whether that is enough depends on your spending and on
        how long the money must last.
      </p>
      <h3>Does the Rule of 55 apply to an IRA?</h3>
      <p>
        No. It applies to the plan of the employer you leave, not to IRAs. Moving that 401(k) into an IRA can give up the
        exception, so check before you roll it over.
      </p>
      <p>
        This guide is general education, not personal financial or tax advice. Investments can fall as well as rise, and pension
        and tax rules can change.
      </p>
    </GuideLayout>
  );
}
