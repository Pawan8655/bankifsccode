export interface ToolField {
  key: string;
  label: string;
  type?: 'number' | 'text';
  defaultValue: number | string;
}

export interface ToolDefinition {
  slug: string;
  title: string;
  category: string;
  description: string;
  fields: ToolField[];
}

const field = (key: string, label: string, defaultValue: number): ToolField => ({ key, label, defaultValue });

export const TOOL_CATALOG: ToolDefinition[] = [
  { slug: 'simple-interest-calculator', title: 'Simple Interest Calculator', category: 'Financial Calculators', description: 'Estimate simple interest and total amount using principal, annual rate and tenure.', fields: [field('principal', 'Principal amount (₹)', 100000), field('rate', 'Annual interest rate (%)', 8), field('years', 'Tenure (years)', 3)] },
  { slug: 'compound-interest-calculator', title: 'Compound Interest Calculator', category: 'Financial Calculators', description: 'Estimate compound growth using an annual rate and yearly compounding assumption.', fields: [field('amount', 'Initial amount (₹)', 100000), field('rate', 'Annual rate (%)', 8), field('years', 'Tenure (years)', 5)] },
  { slug: 'fd-calculator', title: 'FD Calculator', category: 'Financial Calculators', description: 'Estimate fixed deposit maturity using quarterly compounding. Actual bank terms may differ.', fields: [field('principal', 'Deposit amount (₹)', 100000), field('rate', 'Annual interest rate (%)', 7), field('years', 'Tenure (years)', 3)] },
  { slug: 'rd-calculator', title: 'RD Calculator', category: 'Financial Calculators', description: 'Estimate recurring deposit maturity for monthly deposits with monthly compounding approximation.', fields: [field('monthly', 'Monthly deposit (₹)', 5000), field('rate', 'Annual interest rate (%)', 6.5), field('years', 'Tenure (years)', 3)] },
  { slug: 'gst-calculator', title: 'GST Calculator', category: 'Indian Business Tools', description: 'Calculate GST amount and total value from a base amount and GST percentage.', fields: [field('amount', 'Base amount (₹)', 10000), field('rate', 'GST rate (%)', 18)] },
  { slug: 'percentage-calculator', title: 'Percentage Calculator', category: 'Everyday Calculators', description: 'Find what percentage one value is of another.', fields: [field('part', 'Part / obtained value', 45), field('whole', 'Total value', 100)] },
  { slug: 'roi-calculator', title: 'ROI Calculator', category: 'Financial Calculators', description: 'Calculate return on investment as a percentage from cost and gain.', fields: [field('gain', 'Net gain (₹)', 15000), field('cost', 'Initial cost (₹)', 100000)] },
  { slug: 'age-calculator', title: 'Age Calculator', category: 'Everyday Calculators', description: 'Estimate age in completed years from the birth year.', fields: [field('birthYear', 'Birth year', 1995)] },
  { slug: 'salary-calculator', title: 'Salary Calculator', category: 'Indian Business Tools', description: 'Estimate monthly take-home before other payroll adjustments using annual CTC and annual deductions.', fields: [field('ctc', 'Annual CTC (₹)', 600000), field('deduction', 'Annual deductions (₹)', 60000)] },
  { slug: 'personal-loan-calculator', title: 'Personal Loan Calculator', category: 'Loan Calculators', description: 'Estimate monthly EMI for a reducing-balance personal loan.', fields: [field('principal', 'Loan amount (₹)', 500000), field('rate', 'Annual interest rate (%)', 12), field('years', 'Tenure (years)', 5)] },
  { slug: 'home-loan-calculator', title: 'Home Loan Calculator', category: 'Loan Calculators', description: 'Estimate monthly home loan EMI using loan amount, annual rate and tenure.', fields: [field('principal', 'Loan amount (₹)', 3000000), field('rate', 'Annual interest rate (%)', 8.5), field('years', 'Tenure (years)', 20)] },
  { slug: 'car-loan-calculator', title: 'Car Loan Calculator', category: 'Loan Calculators', description: 'Estimate monthly car loan EMI using loan amount, annual rate and tenure.', fields: [field('principal', 'Loan amount (₹)', 800000), field('rate', 'Annual interest rate (%)', 9), field('years', 'Tenure (years)', 5)] },
];

export const TOOL_CATEGORY_ORDER = ['Financial Calculators', 'Loan Calculators', 'Indian Business Tools', 'Everyday Calculators'];
export const findToolBySlug = (slug?: string) => TOOL_CATALOG.find((toolItem) => toolItem.slug === slug);
