import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SEO } from '@/components/SEO';

export default function EditorialPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO title="Editorial Policy | Bank IFSC Code" description="Read the editorial standards used for banking information, financial tools and educational content on Bank IFSC Code." path="/editorial-policy" />
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-8">
        <Breadcrumbs items={[{ label: 'Editorial Policy' }]} />
        <article className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          <h1>Editorial Policy</h1>
          <p>Our goal is to make Indian banking information and basic financial concepts easier to understand. We aim to publish clear, useful and responsible information for general educational purposes.</p>
          <h2>Research and sources</h2>
          <ul>
            <li>Bank branch information is presented from the dataset maintained with this website. Visitors should confirm an IFSC with the relevant bank before a transaction.</li>
            <li>Product terms, rates, charges and eligibility can change. Where a product is discussed, consult the provider's official website and current documents.</li>
            <li>We do not describe a record as RBI-verified unless a specific verification process and source support that statement.</li>
          </ul>
          <h2>Financial tools and education</h2>
          <p>Calculator outputs are estimates based on the values and assumptions entered by a visitor. Actual bank, lender, tax, investment or product outcomes may differ. Examples and educational articles are not individualized financial, tax or legal advice.</p>
          <h2>Updates and corrections</h2>
          <p>We may revise content when information changes or an error is identified. If you find an incorrect branch detail, calculation issue or factual error, send the page URL and relevant details through our <a href="/contact">Contact Us</a> page.</p>
          <h2>Independence and commercial relationships</h2>
          <p>Some pages may contain sponsored placements or affiliate links. These relationships should be disclosed and do not constitute a guarantee or endorsement of a provider. Read our <a href="/affiliate-disclosure">Affiliate Disclosure</a>.</p>
          <h2>Corrections and accountability</h2>
          <p>We review correction requests and make changes when appropriate. We cannot promise that every item is continuously updated or error-free, so users should independently confirm time-sensitive information with the relevant institution.</p>
          <p className="text-sm text-muted-foreground">Last updated: 1 December 2026.</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
