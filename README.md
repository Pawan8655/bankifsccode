# Bank IFSC Code Finder & Financial Tools

A React, Vite and TypeScript website for searching Indian bank IFSC and branch information, with educational banking content and selected financial calculators.

## Current features

- IFSC search using the existing bank dataset and dependent bank/state/city/branch filters.
- Quick lookup by IFSC and branch detail pages.
- Bank directory, blog pages and existing financial tools.
- Dedicated EMI and SIP calculator pages.
- Selected general calculators with defined inputs and formulas.
- Responsive React UI, Tailwind CSS, Radix UI and Lucide icons.
- Contact form integration through EmailJS environment variables.
- About, contact, privacy, terms and disclaimer pages.
- Affiliate disclosure and editorial policy pages.
- Canonical metadata, Open Graph/Twitter metadata, robots.txt and XML sitemap.

## Technology

- React 18, Vite 7 and TypeScript
- Tailwind CSS, Radix UI and Shadcn UI components
- React Router DOM and TanStack Query
- PapaParse and Web Workers for IFSC data processing
- Recharts and Lucide React
- EmailJS for the contact form

## Local development

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/Pawan8655/bankifsccode.git
cd bankifsccode
npm install
cp .env.example .env.local
npm run dev
```

Set the EmailJS values in `.env.local`:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The EmailJS browser public key is designed for client-side use, but configure allowed domains and abuse protections in the EmailJS dashboard. Never put private server credentials in a `VITE_*` variable.

Useful checks:

```bash
npm run lint
npm test
npm run build
```

## Vercel deployment

1. Import this GitHub repository into Vercel.
2. Select the Vite framework preset (or use the detected settings).
3. Set the build command to `npm run build` and output directory to `dist`.
4. Add the three EmailJS environment variables in Vercel Project Settings → Environment Variables.
5. Deploy and test the contact form, direct branch URLs and calculator routes.
6. Add the production domain to EmailJS allowed origins and verify the canonical domain in Search Console.

The project includes `vercel.json` for SPA routing. The current SEO canonical host is `https://www.bankifsccode.biz`; change it consistently in the SEO component, index metadata, robots.txt and sitemap only when the production domain is confirmed.

## IFSC dataset maintenance

The IFSC records and parsing/indexing logic are maintained in the existing `src/data`, `src/lib` and `src/worker` areas. Preserve the dataset schema expected by `csvParser` and `useIFSCData` when importing updates. Validate the source file, column names, IFSC format and duplicate records before publishing. Record the source and the date of the dataset update, and do not label records RBI-verified unless they have actually been checked against an authoritative RBI source.

## Calculator scope and limitations

The tools directory intentionally lists only a smaller set of calculators with explicit inputs and formulas. Results are estimates and can differ from actual bank or provider calculations due to compounding conventions, fees, rounding, taxes and product terms. Dedicated EMI and SIP pages remain separate routes.

This repository does **not** currently include a secure admin backend, authenticated product management, affiliate offer database, or a full CMS/editor. Do not treat the homepage's illustrative financial categories as live verified offers. Those capabilities require a server-side data store, authentication, authorization and protected APIs; a client-only React page is not a secure admin system.

## Data and financial information notice

Branch records may not reflect every recent change. Confirm IFSC details with the relevant bank before transferring funds. Product terms, rates, fees, availability and eligibility must be checked on the provider's official website. This site is an independent information resource and is not a bank or RBI service.

## Contributing

Open an issue describing the problem or proposed improvement, then submit a pull request with relevant test results.
