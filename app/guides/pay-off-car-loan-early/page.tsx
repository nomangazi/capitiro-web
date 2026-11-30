import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "pay-off-car-loan-early";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** $30,000 at 7.5% APR over 60 months (payment $601.14, interest $6,068.31). */
const SCENARIOS = [
  { scenario: "No extra payments", payment: "$601.14", months: "60", early: "-", interest: "$6,068.31", saved: "-" },
  { scenario: "+$100 a month", payment: "$701.14", months: "50", early: "10", interest: "$5,018.58", saved: "$1,049.73" },
  { scenario: "+$200 a month", payment: "$801.14", months: "43", early: "17", interest: "$4,284.03", saved: "$1,784.27" },
  { scenario: "+$300 a month", payment: "$901.14", months: "38", early: "22", interest: "$3,740.86", saved: "$2,327.45" },
  { scenario: "$5,000 lump sum after month 12", payment: "$601.14", months: "50", early: "10", interest: "$4,531.04", saved: "$1,537.27" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        Paying off a car loan early saves the interest that would have been charged on the balance in the months you skip. It is
        not free, because the money has other uses.{" "}
        <strong>
          On $30,000 at 7.5% APR over 60 months, adding $200 to each payment clears the loan 17 months early and saves $1,784.27
          in interest.
        </strong>{" "}
        Whether that is the best use of the cash depends on your rate, your other debts and your savings.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>Interest is charged on the balance you still owe, so every extra dollar early on cuts the interest on all the later months.</li>
        <li>With the example loan, $100 extra a month saves $1,049.73 and $200 extra saves $1,784.27.</li>
        <li>A single $5,000 payment after month 12 saves $1,537.27 and ends the loan 10 months early.</li>
        <li>The higher your rate, the better paying early looks. A guaranteed saving at 7.5% is hard to beat with a savings account.</li>
        <li>Build a basic emergency fund and clear higher-interest debt first, and check the loan for early repayment charges.</li>
      </ul>
      <p>
        <small>
          Assumptions for every figure: $30,000 financed at a fixed 7.5% APR for 60 months, no down payment, tax or fees, equal
          monthly payments, interest added monthly (APR ÷ 12). Rates and terms are illustrative, not current offers. The
          arithmetic is the same in any currency, so $30,000 can be read as £30,000 or €30,000. Figures are rounded to the cent.
        </small>
      </p>

      <h2>How does paying a car loan early save money?</h2>
      <p>
        Each month the lender charges interest on the balance, and the rest of your payment reduces it. In the first month of the
        example, $187.50 of the $601.14 payment is interest and $413.64 reduces the balance. By month 36, the interest part has
        fallen to $86.71, and the balance is $13,358.75.
      </p>
      <p>
        An extra payment goes straight to the balance, so next month&apos;s interest is calculated on a smaller number. That
        effect repeats every month until the loan ends. Money paid in the early years saves the most because it stops interest
        for the longest. With no extra payments, the full 60 months cost $6,068.31 in interest, so the total repaid is $36,068.31.
      </p>

      <h2>How much do extra payments save on a $30,000 loan?</h2>
      <table>
        <thead>
          <tr>
            <th>Scenario</th>
            <th>Monthly payment</th>
            <th>Months to pay off</th>
            <th>Months saved</th>
            <th>Total interest</th>
            <th>Interest saved</th>
          </tr>
        </thead>
        <tbody>
          {SCENARIOS.map((row) => (
            <tr key={row.scenario}>
              <td>{row.scenario}</td>
              <td>{row.payment}</td>
              <td>{row.months}</td>
              <td>{row.early}</td>
              <td>{row.interest}</td>
              <td>{row.saved}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The lump-sum row assumes the regular payment continues unchanged and the $5,000 is applied to the balance after 12
        payments. The pattern is that a small regular extra beats waiting, and a bigger extra brings diminishing returns: the
        second $100 saves $734.54 against $1,049.73 for the first. Try your own numbers in the{" "}
        <Link href="/calculators/auto-loan">auto loan calculator</Link>.
      </p>

      <h2>What does a payoff look like in a real example?</h2>
      <p>
        Suppose you are 24 payments into the example loan. The balance is $19,325.35, and the interest still to come on the
        original schedule is $2,315.64 (the total of $6,068.31 less the $3,752.67 you have already paid). If you had the cash and
        cleared the loan that day, you would avoid that $2,315.64, though you would no longer have the cash.
      </p>
      <p>
        If you instead add $200 a month from that point, the remaining balance is repaid in 27 months rather than 36, and the
        remaining interest is $1,687.89, a saving of about $627.75. Starting earlier saves more than starting later. Each payment also shows its split between principal and interest in the{" "}
        <Link href="/calculators/loan-amortization">loan amortization calculator</Link>.
      </p>
      <p>
        These numbers are a best case. A real payoff figure is quoted by your lender for a specific date and can include accrued
        interest or fees, so ask for it in writing before you send a large payment.
      </p>

      <h2>When does paying off the car loan early make sense?</h2>
      <ul>
        <li><strong>The rate is high.</strong> Repaying a 7.5% loan is a guaranteed saving of 7.5% a year on the balance. Compare that with what a savings account or investment might earn, which is uncertain and often lower after tax. A loan at 2% to 3% is a weaker case than one at 9%.</li>
        <li><strong>You have an emergency fund.</strong> If a job loss or repair would force you onto a credit card, keep the cash. See <Link href="/guides/emergency-fund-size">how big an emergency fund should be</Link>.</li>
        <li><strong>No higher-interest debt remains.</strong> Credit cards and store cards usually cost more than a car loan, so they come first. The logic is covered in <Link href="/guides/debt-avalanche-vs-snowball">debt avalanche vs snowball</Link>.</li>
        <li><strong>The loan has no early repayment penalty.</strong> A charge can cancel part of the saving.</li>
        <li><strong>You want a lower fixed cost.</strong> Removing a $601.14 payment gives more room in the budget for years afterwards.</li>
      </ul>
      <p>
        When a loan is long and costly, extra payments can recover much of the cost, as shown in{" "}
        <Link href="/guides/car-loan-48-vs-72-months">car loan 48 vs 72 months</Link>.
      </p>

      <h2>Are there penalties for paying off a car loan early?</h2>
      <p>
        Often not, but check. In the US, some loans, especially some subprime or older contracts, carry a prepayment penalty, and
        some use precomputed interest, where the total interest is fixed at the start and added to the loan. Under a method called
        the Rule of 78, interest is weighted toward the early months, so paying early saves less than a standard loan would.
        Rules and permitted methods vary by state and by contract, so read the agreement and ask the lender how an early payoff
        is calculated. The US Consumer Financial Protection Bureau has{" "}
        <a href="https://www.consumerfinance.gov/" target="_blank" rel="noopener noreferrer">consumer finance resources</a>.
      </p>
      <p>
        In the UK, regulated consumer credit agreements generally let you repay early, and the lender may be allowed to charge a
        limited amount for doing so. Hire purchase and PCP agreements work differently from a standard loan, so ask for a
        settlement figure and check the terms. In the EU, consumer credit rules usually give a right to early repayment, and
        a lender can often claim fair compensation for certain costs, with national rules varying. The FCA has{" "}
        <a href="https://www.fca.org.uk/consumers" target="_blank" rel="noopener noreferrer">consumer information</a> for UK borrowers.
      </p>

      <h2>Will paying off a car loan early hurt your credit score?</h2>
      <p>
        Closing an instalment loan can change a credit score in either direction, and the effect is usually small and temporary.
        Scoring models look at many factors, including your payment history, the mix of accounts and the age of the
        accounts. A closed loan that was paid on time stays on your credit report for some time. Do not let a worry about a
        short-term score movement outweigh thousands in interest, but if you are about to apply for a mortgage, it may be worth
        asking a lender or a credit-reference agency how it would treat the change.
      </p>

      <h2>How do you decide?</h2>
      <ul>
        <li><strong>1. Check the cost.</strong> Note your APR, the balance and any penalty or fee for repaying early.</li>
        <li><strong>2. Cover the basics.</strong> Hold a starter emergency fund and clear any debt with a higher rate.</li>
        <li><strong>3. Compare returns honestly.</strong> Your loan rate is a certain return. A savings rate or investment return may be lower or riskier. The same trade-off is explored for homes in <Link href="/guides/overpay-mortgage-or-invest">overpay your mortgage or invest</Link>.</li>
        <li><strong>4. Pick an amount you can keep up.</strong> A steady $100 beats a big plan you abandon. Make sure the lender applies extra money to principal, not to next month&apos;s payment.</li>
        <li><strong>5. Keep the standard payment.</strong> Extra payments are optional, so you keep the lower required amount as a safety net in a tight month.</li>
      </ul>
      <p>
        A middle route is common: keep a cash buffer, then send part of any bonus or tax refund to the loan. This guide is
        general information, not financial advice, and your agreement and local rules decide what applies to you.
      </p>
    </GuideLayout>
  );
}
