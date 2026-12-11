import Link from 'next/link';
import { Layout } from '../components/SiteShell';

const notFoundDescription = 'The page you were looking for is not available. Explore Axivy services, solutions, case studies and insights.';

export const metadata = {
  title: 'Page not found',
  description: notFoundDescription,
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Page not found | Axivy',
    description: notFoundDescription,
    siteName: 'Axivy',
    locale: 'en_QA',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Page not found | Axivy',
    description: notFoundDescription,
  },
};

export default function NotFound() {
  return <Layout>
    <section className="inner-hero band" data-hero>
      <div className="shell">
        <h1 className="t-h1 m-0 max-w-[14ch]">This page is not here.</h1>
        <p className="t-lead measure mt-5">The link may be old, or the page has moved. These pages are a good place to start:</p>
        <div className="cta-row">
          <Link className="btn btn-primary btn-lg" href="/">Go to the homepage</Link>
          <Link className="btn btn-secondary btn-lg" href="/services">See packages and prices</Link>
          <Link className="btn btn-secondary btn-lg" href="/contact">Contact us</Link>
        </div>
      </div>
    </section>
  </Layout>;
}
