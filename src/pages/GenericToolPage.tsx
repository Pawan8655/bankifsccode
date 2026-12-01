import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SEO } from '@/components/SEO';
import { findToolBySlug } from '@/data/toolCatalog';

function toNumber(value: string | number) {
  const numeric = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function formatINR(value: number, maximumFractionDigits = 0) {
  return `₹${value.toLocaleString('en-IN', { maximumFractionDigits })}`;
}

function formatNumber(value: number, maximumFractionDigits = 2) {
  return value.toLocaleString('en-IN', { maximumFractionDigits });
}

function moneyResult(value: number, maximumFractionDigits = 0) {
  return `Result: ${formatINR(value, maximumFractionDigits)}`;
}

function percentResult(value: number) {
  return `Result: ${value.toFixed(2)}%`;
}

function calculate(slug: string, values: Record<string, string | number>) {
  const safeDivide = (numerator: number, denominator: number) => denominator === 0 ? 0 : numerator / denominator;
  const emiFor = (principal: number, annualRate: number, years: number) => {
    const months = Math.max(0, years * 12);
    if (months === 0) return 0;
    const monthlyRate = annualRate / 1200;
    if (monthlyRate === 0) return principal / months;
    const factor = Math.pow(1 + monthlyRate, months);
    return principal * monthlyRate * factor / (factor - 1);
  };
  const p = toNumber(values.principal);
  const r = toNumber(values.rate) / 100;
  const y = toNumber(values.years);
  const m = toNumber(values.months);

  switch (slug) {
    case 'lumpsum-calculator':
    case 'compound-interest-calculator':
    case 'mutual-fund-calculator':
      return moneyResult(toNumber(values.amount || values.principal) * Math.pow(1 + r, y));
    case 'simple-interest-calculator':
      return `Interest: ${formatINR(p * r * y)} | Total: ${formatINR(p + p * r * y)}`;
    case 'fd-calculator':
      return moneyResult(p * Math.pow(1 + r / 4, y * 4));
    case 'rd-calculator': {
      const monthly = toNumber(values.monthly);
      const months = y * 12;
      const monthlyRate = r / 12;
      const fv = monthlyRate === 0 ? monthly * months : monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      return moneyResult(fv);
    }
    case 'loan-eligibility-calculator': {
      const eligibleEmi = Math.max(0, toNumber(values.income) * 0.5 - toNumber(values.obligations));
      return moneyResult(eligibleEmi * 12 * toNumber(values.years));
    }
    case 'loan-prepayment-calculator':
      return moneyResult(Math.max(0, toNumber(values.outstanding) - toNumber(values.prepay)));
    case 'interest-rate-calculator':
      return percentResult(safeDivide(toNumber(values.interest), toNumber(values.principal) * toNumber(values.years)) * 100);
    case 'gst-calculator': {
      const gst = toNumber(values.amount) * toNumber(values.rate) / 100;
      return `GST: ${formatINR(gst, 2)} | Total including GST: ${formatINR(toNumber(values.amount) + gst, 2)}`;
    }
    case 'currency-converter':
      return moneyResult(toNumber(values.amount) * toNumber(values.rate), 2);
    case 'credit-card-emi-calculator': {
      const mr = r / 12;
      const principal = toNumber(values.amount);
      const months = Math.max(0, m);
      const factor = Math.pow(1 + mr, months);
      const emi = months === 0 ? 0 : mr === 0 ? principal / months : principal * mr * factor / (factor - 1);
      return moneyResult(emi, 2);
    }
    case 'home-loan-calculator':
    case 'personal-loan-calculator':
    case 'car-loan-calculator':
    case 'emi-calculator': {
      return moneyResult(emiFor(p, toNumber(values.rate), y), 2);
    }
    case 'stock-return-calculator': {
      const gain = (toNumber(values.sell) - toNumber(values.buy)) * toNumber(values.qty);
      const pct = safeDivide(toNumber(values.sell) - toNumber(values.buy), toNumber(values.buy)) * 100;
      return `${formatINR(gain)} (${pct.toFixed(2)}%)`;
    }
    case 'cagr-calculator':
      return percentResult(y > 0 && toNumber(values.start) > 0 && toNumber(values.end) >= 0 ? (Math.pow(toNumber(values.end) / toNumber(values.start), 1 / y) - 1) * 100 : 0);
    case 'inflation-calculator':
      return moneyResult(toNumber(values.amount) * Math.pow(1 + toNumber(values.inflation) / 100, y));
    case 'retirement-planner':
      return moneyResult(toNumber(values.monthlyExpense) * 12 * Math.pow(1 + toNumber(values.inflation) / 100, y));
    case 'ppf-calculator':
    case 'sukanya-samriddhi-calculator': {
      const yearly = toNumber(values.yearly);
      const fv = yearly * ((Math.pow(1 + r, y) - 1) / r) * (1 + r);
      return moneyResult(fv);
    }
    case 'nps-calculator': {
      const monthly = toNumber(values.monthly);
      const months = y * 12;
      const mr = r / 12;
      const fv = monthly * ((Math.pow(1 + mr, months) - 1) / mr) * (1 + mr);
      return moneyResult(fv);
    }
    case 'income-tax-calculator-india':
      return moneyResult(Math.max(0, toNumber(values.income) - toNumber(values.deduction)));
    case 'salary-calculator':
      return moneyResult(Math.max(0, toNumber(values.ctc) - toNumber(values.deduction)) / 12);
    case 'hra-calculator': {
      const eligible = Math.min(toNumber(values.hra), toNumber(values.rent) - toNumber(values.basic) * 0.1, toNumber(values.basic) * 0.5);
      return moneyResult(Math.max(0, eligible));
    }
    case 'gratuity-calculator':
      return moneyResult(toNumber(values.salary) * 15 / 26 * toNumber(values.years));
    case 'epf-calculator': {
      const contribution = toNumber(values.salary) * 0.24;
      const fv = contribution * 12 * ((Math.pow(1 + r, y) - 1) / r);
      return moneyResult(fv);
    }
    case 'profit-margin-calculator':
      return percentResult(safeDivide(toNumber(values.revenue) - toNumber(values.cost), toNumber(values.revenue)) * 100);
    case 'break-even-calculator':
      return `Break-even units: ${(toNumber(values.fixed) / Math.max(1, toNumber(values.price) - toNumber(values.variable))).toFixed(0)}`;
    case 'roi-calculator':
      return percentResult(safeDivide(toNumber(values.gain), toNumber(values.cost)) * 100);
    case 'gst-return-calculator':
      return moneyResult(Math.max(0, toNumber(values.output) - toNumber(values.input)));
    case 'net-worth-calculator':
      return moneyResult(toNumber(values.assets) - toNumber(values.liabilities));
    case 'budget-planner':
      return moneyResult(toNumber(values.income) - toNumber(values.expense));
    case 'savings-goal-calculator': {
      const mr = toNumber(values.rate) / 12 / 100;
      const n = toNumber(values.years) * 12;
      const pmt = toNumber(values.goal) * mr / (Math.pow(1 + mr, n) - 1);
      return moneyResult(pmt);
    }
    case 'emergency-fund-calculator':
      return moneyResult(toNumber(values.expense) * toNumber(values.months));
    case 'loan-comparison-tool':
      return `A: ${formatINR(toNumber(values.emiA) * toNumber(values.months))} | B: ${formatINR(toNumber(values.emiB) * toNumber(values.months))}`;
    case 'investment-comparison-tool':
      return moneyResult(toNumber(values.b) - toNumber(values.a));
    case 'age-calculator':
      return `Result: ${Math.max(0, new Date().getFullYear() - toNumber(values.birthYear))} completed years`;
    case 'percentage-calculator':
      return percentResult(safeDivide(toNumber(values.part), toNumber(values.whole)) * 100);
    case 'discount-calculator':
      return moneyResult(toNumber(values.price) * (1 - toNumber(values.discount) / 100), 2);
    case 'time-calculator':
      return `${toNumber(values.hours)} hours = ${toNumber(values.hours) * 60} minutes = ${toNumber(values.hours) * 3600} seconds`;
    case 'unit-converter':
      return `${toNumber(values.km)} km = ${(toNumber(values.km) * 0.621371).toFixed(2)} miles`;
    case 'ifsc-code-finder':
      return 'Use our primary IFSC database search on the homepage for accurate branch-level codes.';
    case 'micr-code-finder':
    case 'swift-code-finder':
      return 'Enter bank and branch details. Verify final code with the official bank source before transactions.';
    case 'bank-holiday-checker':
      return 'Holiday data varies by state and circulars. Always confirm with your bank before branch visits.';
    case 'credit-score-estimator': {
      const score = Math.round(300 + (toNumber(values.onTime) * 4 + (100 - toNumber(values.util)) * 2));
      return `Estimated score band: ${Math.min(900, Math.max(300, score))}`;
    }
    case 'debt-consolidation-calculator':
      return moneyResult((toNumber(values.currentEmi) - toNumber(values.newEmi)) * toNumber(values.months));
    case 'qr-code-generator':
      return `QR generator ready for text: ${String(values.text || '').slice(0, 80)}`;
    default:
      if ('amount' in values && 'rate' in values && 'years' in values) {
        const principalLikeAmount = toNumber(values.amount);
        const rate = toNumber(values.rate) / 100;
        const tenureYears = toNumber(values.years);
        const estimate = principalLikeAmount * Math.pow(1 + rate, tenureYears);
        return moneyResult(estimate);
      }
      if ('value1' in values && 'value2' in values) {
        const value1 = toNumber(values.value1);
        const value2 = toNumber(values.value2);
        return `Result: ${formatNumber(value1 + value2)}`;
      }
      return 'Enter valid inputs to calculate result.';
  }
}

function longFormContent(toolTitle: string) {
  return [
    `${toolTitle} provides an estimate from the values entered above. Check that the amount, rate and tenure match the terms you are evaluating before relying on the result.`,
    'Calculation assumptions matter. Deposit products may use bank-specific compounding and rounding rules; loan lenders may add processing fees, insurance, taxes or other charges. Tax treatment and investment outcomes can also depend on current rules and individual circumstances.',
    'Use the result as a planning aid, not a quote or a promise. Confirm current rates, fees, eligibility and final repayment or maturity values with the bank, lender or product provider. This tool does not provide individualized financial advice.',
  ].join('\n\n');
}

export default function GenericToolPage() {
  const { toolSlug } = useParams();
  const tool = findToolBySlug(toolSlug);

  const [values, setValues] = useState<Record<string, string | number>>(() => {
    if (!tool) return {};
    return Object.fromEntries(tool.fields.map((field) => [field.key, field.defaultValue]));
  });

  const result = useMemo(() => {
    if (!tool) return '';
    return calculate(tool.slug, values);
  }, [tool, values]);

  if (!tool) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-16">
          <h1 className="text-3xl font-bold">Tool not found</h1>
          <p className="mt-3 text-muted-foreground">Please open the <Link className="text-primary" to="/tools">tools directory</Link>.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bankifsccode.biz/' },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.bankifsccode.biz/tools' },
          { '@type': 'ListItem', position: 3, name: tool.title, item: `https://www.bankifsccode.biz/${tool.slug}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: `How to use ${tool.title}?`, acceptedAnswer: { '@type': 'Answer', text: `Enter the required values and review the estimate from ${tool.title}. Always verify with official bank or product documents.` } },
          { '@type': 'Question', name: `Is ${tool.title} result final?`, acceptedAnswer: { '@type': 'Answer', text: `No. The result is an estimate for planning and may vary based on fees, policy, tax, and product-specific rules.` } },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title={`${tool.title} | Bank IFSC Code`}
        description={`${tool.description} Enter your values to view an indicative estimate. Confirm actual terms with the relevant bank or provider.`}
        path={`/${tool.slug}`}
        schema={schema}
      />
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: tool.title }]} />
        <h1 className="text-3xl font-bold mt-4">{tool.title}</h1>
        <p className="mt-3 text-muted-foreground max-w-3xl">{tool.description}</p>

        <section className="grid lg:grid-cols-2 gap-6 mt-8">
          <div className="rounded-xl border bg-card p-5 space-y-4">
            {tool.fields.map((field) => (
              <label key={field.key} className="block">
                <span className="text-sm font-medium">{field.label}</span>
                <input
                  min={field.type === 'text' ? undefined : 0}
                  step={field.type === 'text' ? undefined : 'any'}
                  type={field.type === 'text' ? 'text' : 'number'}
                  className="w-full mt-1 rounded-md border px-3 py-2"
                  value={values[field.key] ?? ''}
                  onChange={(e) => setValues((prev) => ({
                    ...prev,
                    [field.key]: field.type === 'text' ? e.target.value : Number(e.target.value),
                  }))}
                />
              </label>
            ))}
              <button type="button" onClick={() => setValues(Object.fromEntries(tool.fields.map((field) => [field.key, field.defaultValue])))} className="rounded-md border px-4 py-2 text-sm hover:bg-muted">Reset values</button>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h2 className="font-semibold">Result</h2>
            <p className="mt-3 text-lg text-primary font-medium">{result}</p>
            <p className="mt-3 text-xs text-muted-foreground">Indicative estimate only. Actual results depend on provider terms, rounding, charges and applicable rules.</p>
            <p className="text-sm text-muted-foreground mt-4">Need verified branch data for payments? Use the <Link className="text-primary" to="/">IFSC Code Finder</Link> and <Link className="text-primary" to="/banks">bank directory</Link>.</p>
          </div>
        </section>

        <article className="prose prose-slate max-w-none mt-10 whitespace-pre-line">
          {longFormContent(tool.title)}
        </article>
      </main>
      <Footer />
    </div>
  );
}
