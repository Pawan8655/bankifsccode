import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Card, CardContent } from '@/components/ui/card';
import { SEO } from '@/components/SEO';

export default function AffiliateDisclosure() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO title="Affiliate Disclosure | Bank IFSC Code" description="Learn how affiliate links and referral relationships may support Bank IFSC Code." path="/affiliate-disclosure" />
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-8">
        <Breadcrumbs items={[{ label: 'Affiliate Disclosure' }]} />
        <article className="prose prose-slate mt-8 max-w-none dark:prose-invert">
          <h1>Affiliate Disclosure</h1>
          <p>Bank IFSC Code may include links to third-party websites, financial products, services or platforms. Some of these links may be affiliate or referral links.</p>
          <Card><CardContent className="p-5"><p className="mb-0 font-medium">If you use an affiliate link and complete an eligible action, we may receive a commission or referral fee at no additional cost to you.</p></CardContent></Card>
          <h2>How we present offers</h2>
          <ul>
            <li>We aim to identify sponsored, promotional or affiliate links clearly where they appear.</li>
            <li>Third-party providers set their own eligibility rules, fees, rates, terms and approval decisions.</li>
            <li>We do not guarantee approval, returns, savings, rewards or any financial outcome.</li>
            <li>Compensation does not make a third-party product suitable for every visitor.</li>
          </ul>
          <h2>Your responsibility</h2>
          <p>Read the provider's latest official terms, fee schedule, privacy policy and eligibility conditions before applying, investing or sharing personal information. You should make decisions based on your own needs and circumstances.</p>
          <h2>Questions</h2>
          <p>For questions about a link or commercial relationship, please use our <a href="/contact">Contact Us</a> page.</p>
          <p className="text-sm text-muted-foreground">Last updated: 1 December 2026.</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
