import Link from "next/link";
import { GuideLayout } from "@/components/site/GuideLayout";
import { getGuide, guidePath } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";

const SLUG = "car-down-payment";
const guide = getGuide(SLUG);

export const metadata = buildMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, path: guidePath(SLUG), type: "article", published: guide.published, modified: guide.updated });

/** Assumed $30,000 car, 7% APR, 60 months, no tax, fees or trade-in. */
const COMPARE = [
  { down: "0% ($0)", financed: "$30,000.00", payment: "$594.04", interest: "$5,642.16", total: "$35,642.16" },
  { down: "10% ($3,000)", financed: "$27,000.00", payment: "$534.63", interest: "$5,077.94", total: "$35,077.94" },
  { down: "20% ($6,000)", financed: "$24,000.00", payment: "$475.23", interest: "$4,513.73", total: "$34,513.73" },
  { down: "30% ($9,000)", financed: "$21,000.00", payment: "$415.83", interest: "$3,949.51", total: "$33,949.51" },
];

/** Loan balance after 12 payments against an assumed car value of $21,000 (70% of the $30,000 price). */
const EQUITY = [
  { down: "0% ($0)", balance: "$24,807.06", position: "Owes $3,807.06 more than the car is worth" },
  { down: "10% ($3,000)", balance: "$22,326.36", position: "Owes $1,326.36 more than the car is worth" },
  { down: "20% ($6,000)", balance: "$19,845.65", position: "Car is worth $1,154.35 more than the loan" },
  { down: "30% ($9,000)", balance: "$17,364.94", position: "Car is worth $3,635.06 more than the loan" },
];

/**
 * Smallest down payment that leaves the $30,000 car worth at least the loan balance after 12 payments at 7% APR.
 * Balance scales with the amount financed: down = 30000 - value / (balance after 12 payments on $30,000 / 30000). Rounded up to the dollar.
 */
const MIN_DOWN = [
  { term: "48 months", at70: "$2,922 (9.7%)", at80: "$0" },
  { term: "60 months", at70: "$4,605 (15.3%)", at80: "$977 (3.3%)" },
  { term: "72 months", at70: "$5,611 (18.7%)", at80: "$2,126 (7.1%)" },
  { term: "84 months", at70: "$6,278 (20.9%)", at80: "$2,890 (9.6%)" },
];

export default function Page() {
  return (
    <GuideLayout slug={SLUG}>
      <p>
        A common guideline says to put 20% down on a car, but nothing makes that a rule. A bigger down payment borrows less,
        lowers the payment and cuts interest. The cost is cash that is no longer available for emergencies.{" "}
        <strong>
          On an assumed $30,000 car at 7% over 60 months, putting 20% ($6,000) down instead of nothing lowers the payment by
          $118.81 a month and saves $1,128.43 of interest.
        </strong>{" "}
        This guide shows the full comparison, the negative equity risk of paying little up front, and how to decide.
      </p>

      <h2>Key takeaways</h2>
      <ul>
        <li>Every extra $3,000 down on the example car lowers the payment by about $59.40 a month and saves about $564 of interest over 60 months.</li>
        <li>With nothing down, the example loan balance after 12 months is $24,807.06. If the car were then worth $21,000, you would owe $3,807.06 more than it is worth.</li>
        <li>With 20% down, the same car would be worth $1,154.35 more than the loan balance at that point.</li>
        <li>There is no universal minimum. On the example car, about 15% down is enough to avoid being underwater after a year on a 60-month loan, if the car keeps 70% of its price.</li>
        <li>US buyers who financed put down an average of $5,554 on new cars and $3,865 on used cars in Q3 2026, according to Edmunds.</li>
        <li>The 20% figure is a guideline many lenders and advisers mention, not a requirement. Your cash reserves matter more than the percentage.</li>
        <li>Do not drain your emergency fund to make a bigger down payment. A smaller down payment with savings intact is often safer.</li>
      </ul>
      <p>
        <small>
          Every figure is illustrative, not a forecast or an offer. Assumptions: a $30,000 car, a fixed 7% APR (an example rate,
          not a current offer), a 60-month loan, equal monthly payments, and no sales tax, fees or trade-in. The $21,000 value
          after 12 months (70% of the price) is an assumed figure, not market data, and real depreciation varies by model and
          market. Figures were calculated with the same maths as the <Link href="/calculators/auto-loan">auto loan calculator</Link>{" "}
          and are rounded to the cent.
        </small>
      </p>

      <h2>How much should you put down on a car?</h2>
      <p>
        A frequently quoted guideline is 20% of the purchase price, which is part of the 20/4/10 rule covered in{" "}
        <Link href="/guides/how-much-car-can-i-afford">how much car can I afford</Link>. The idea is that a larger deposit keeps
        the loan smaller than the car&apos;s value as it loses value. Some lenders ask for a minimum deposit, and some deals
        advertise no deposit at all, so the right amount for you depends on the offer, your credit and your savings. Use 20% as
        a starting point to test, not a target you have failed if you cannot reach it.
      </p>

      <h2>What is the minimum down payment on a car?</h2>
      <p>
        There is no single legal or industry minimum. Each lender sets its own, and it can depend on your credit, the car and the
        loan. Some deals need nothing down. A more useful question is how much you need to avoid being underwater, which means
        owing more than the car is worth. The table shows the smallest down payment that keeps the $30,000 example car worth at
        least as much as the loan after 12 payments at 7%.
      </p>
      <table>
        <thead>
          <tr>
            <th>Loan term</th>
            <th>If the car is worth $21,000 (70%)</th>
            <th>If the car is worth $24,000 (80%)</th>
          </tr>
        </thead>
        <tbody>
          {MIN_DOWN.map((r) => (
            <tr key={r.term}>
              <td>{r.term}</td>
              <td>{r.at70}</td>
              <td>{r.at80}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The longer the loan, the more you need up front, because the balance falls more slowly. These are results for assumed car
        values at one point in time, not a guarantee. A car that loses value faster needs a bigger down payment, and you could
        still be underwater earlier in the first year.
      </p>

      <h2>What is the average down payment on a car?</h2>
      <p>
        In the US, buyers who financed put down an average of <strong>$5,554 on a new car</strong> and{" "}
        <strong>$3,865 on a used car</strong> in the third quarter of 2026, according to{" "}
        <a href="https://finance.yahoo.com/real-estate/articles/car-financing-records-pile-q3-175300865.html" target="_blank" rel="noopener noreferrer">Edmunds data published in October 2026</a>.
        The average amounts financed were $44,664 and $30,703, so the down payment was about 11% of the down payment and loan
        combined in both cases. That is not the same measure as 20% of the price, because it does not separate out trade-in
        value, tax or fees. An average shows what other people did, not what suits your budget.
      </p>

      <h2>What does 0%, 10%, 20% or 30% down look like on the same car?</h2>
      <table>
        <thead>
          <tr>
            <th>Down payment</th>
            <th>Amount financed</th>
            <th>Monthly payment</th>
            <th>Total interest</th>
            <th>Total cost (down + payments)</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((r) => (
            <tr key={r.down}>
              <td>{r.down}</td>
              <td>{r.financed}</td>
              <td>{r.payment}</td>
              <td>{r.interest}</td>
              <td>{r.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Total cost is the down payment plus all 60 payments. The car costs the same $30,000 in every row. The difference of
        $1,692.65 between 0% and 30% down is entirely interest you avoid by borrowing less. You can try your own price, rate and
        term in the <Link href="/calculators/auto-loan">auto loan calculator</Link>.
      </p>

      <h2>What does the worked example look like step by step?</h2>
      <ul>
        <li><strong>No down payment:</strong> borrow $30,000. At 7% over 60 months the payment is $594.04, so payments total $35,642.16 and interest is $5,642.16.</li>
        <li><strong>20% down:</strong> pay $6,000 up front and borrow $24,000. The payment is $475.23, payments total $28,513.73 and interest is $4,513.73. Adding the $6,000 gives a total cost of $34,513.73.</li>
        <li><strong>The difference:</strong> $594.04 minus $475.23 is $118.81 a month lower. Interest falls by $5,642.16 minus $4,513.73, which is $1,128.43.</li>
      </ul>
      <p>
        Put differently, the extra $6,000 you hand over on day one comes back as lower payments and avoided interest. The
        interest saved is spread over the five years of the loan, so it is not directly comparable with a savings rate. The rate
        you avoid paying (7% here) is the number to hold against what your cash would earn.
      </p>

      <h2>Why does a small down payment risk negative equity?</h2>
      <p>
        Negative equity, sometimes called being upside down, means you owe more on the loan than the car is worth. New cars can
        lose a meaningful share of their value in the first year, while a loan with little or nothing down shrinks slowly at the
        start, because early payments are mostly interest. The table assumes the example car is worth $21,000 after 12 months.
        That is an assumed figure for illustration. Check listings for similar cars to see what yours might be worth.
      </p>
      <table>
        <thead>
          <tr>
            <th>Down payment</th>
            <th>Loan balance after 12 payments</th>
            <th>Against an assumed $21,000 value</th>
          </tr>
        </thead>
        <tbody>
          {EQUITY.map((r) => (
            <tr key={r.down}>
              <td>{r.down}</td>
              <td>{r.balance}</td>
              <td>{r.position}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        If the car were worth a milder $24,000 after 12 months (80% of the price), nothing down would still leave you owing
        $807.06 more than it is worth, while 10% down would put the car $1,673.64 ahead. Negative equity matters if the car is
        written off, stolen or you want to sell it, because you must cover the gap yourself. Insurance that pays only the
        market value can leave a shortfall, so ask your insurer how gaps are handled. A longer term makes the problem
        worse, as shown in <Link href="/guides/car-loan-48-vs-72-months">car loan 48 vs 72 months</Link>.
      </p>

      <h2>Is it better to keep cash than make a big down payment?</h2>
      <p>
        Cash you put into the car is hard to get back. You cannot withdraw it if the boiler breaks or your income dips, and you
        usually cannot borrow against the car cheaply. That is the opportunity cost of a large deposit. If the down payment
        would shrink your emergency fund below a few months of essential costs, the safer move can be a smaller deposit.
        See <Link href="/guides/emergency-fund-size">how big your emergency fund should be</Link>.
      </p>
      <p>
        The maths pulls the other way when your cash earns less than your loan rate. At an assumed 7% loan rate, each dollar you
        borrow costs more than most savings accounts pay, so a larger deposit does save money. The question is whether the
        saving is worth the loss of flexibility, and for many people the answer is to put down what leaves a full emergency fund
        in place.
      </p>

      <h2>What about UK and EU deals?</h2>
      <p>
        In the UK, car finance such as hire purchase (HP) and personal contract purchase (PCP) often asks for a deposit, and
        you should check the lender&apos;s terms for the minimum. With PCP, a deposit lowers the amount financed, and the final
        &quot;balloon&quot; payment is set separately, so read the agreement before relying on a percentage rule. Deposit
        rules, lender requirements and consumer protections differ across the UK and EU countries, so treat the US examples here
        as an illustration of the maths and confirm the details with the lender.
      </p>

      <h2>How do you decide how much to put down?</h2>
      <ul>
        <li><strong>Protect your emergency fund first.</strong> Keep your reserve intact, then use spare savings for the deposit.</li>
        <li><strong>Test 20%, then adjust.</strong> Run 10%, 20% and 30% in the calculator and compare payment, interest and total cost.</li>
        <li><strong>Avoid zero down on a long loan.</strong> Nothing down plus a long term is the combination most likely to leave you underwater.</li>
        <li><strong>Check the monthly budget.</strong> The payment must fit comfortably, as covered in <Link href="/guides/how-much-car-can-i-afford">how much car can I afford</Link>.</li>
        <li><strong>Compare loan offers.</strong> A lower rate or a shorter term can matter as much as the deposit. Get a quote from a bank or credit union before visiting the dealer.</li>
        <li><strong>Use a trade-in if you have equity.</strong> Positive equity in your current car can count towards the deposit, but negative equity gets added to the new loan.</li>
      </ul>

      <h2>FAQ</h2>
      <h3>How much should you put down on a car?</h3>
      <p>
        A common guideline is 20% of the price. On the $30,000 example that is $6,000. Lower amounts are possible, but they mean
        a larger loan, more interest and more risk of owing more than the car is worth.
      </p>
      <h3>Is 20% down on a car required?</h3>
      <p>
        No. It is a guideline, not a rule. Some lenders require a minimum deposit and others do not, depending on your credit
        and the car, so ask for the terms.
      </p>
      <h3>Is a 0% down car loan a bad idea?</h3>
      <p>
        It is not automatically bad, but it carries the highest payment and interest and the greatest risk of negative equity.
        In the example, nothing down costs $5,642.16 of interest against $4,513.73 at 20% down.
      </p>
      <h3>Does a bigger down payment lower the interest rate?</h3>
      <p>
        Sometimes, because a smaller loan relative to the car&apos;s value can look safer to a lender. That varies by lender,
        and the examples here use the same 7% rate in every row so you can see the effect of the deposit alone.
      </p>
      <h3>Should I use a bigger down payment or a shorter loan?</h3>
      <p>
        Both reduce interest. A shorter term raises the monthly payment, and a bigger deposit uses cash up front. Compare them
        in the <Link href="/calculators/auto-loan">auto loan calculator</Link>. This guide is general information, not
        financial advice, and real offers may differ from the assumptions above.
      </p>
    </GuideLayout>
  );
}
