import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check, ChevronRight, Database, Globe2, MessageCircle, Plus, Sparkles, Users, Workflow } from 'lucide-react';
import JsonLd from '../../components/JsonLd';
import DemoVideo from '../../components/DemoVideo';
import { External, Layout } from '../../components/SiteShell';
import ContactForm from '../../components/ContactForm';
import AuditRequestForm from '../../components/AuditRequestForm';
import ServicesInPageNav from '../../components/ServicesInPageNav';
import ServicesChooser from '../../components/ServicesChooser';
import { AddOns, NotSureBlock, PackageCards, PackageComparison, PackageFaq, packageSteps, PricingNotes } from '../../components/Packages';
import { WorkCard, caseLabel } from '../../components/WorkMocks';
import { AXIVY_LOCATION, AXIVY_PHONE, whatsappUrl } from '../../data/contact';
import { articles, businessSituations, caseDetails, cases, demoVideoUrl, serviceDetailExtras, services, solutionDetailExtras, solutions } from '../../data/content';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../../lib/site';
import { packageFaqs, packages } from '../../data/packages';
import { searchPages } from '../../data/searchPages';
import Gallery from '../../components/media/Gallery';

const insightMetaTitles = {
  'website-vs-whatsapp': 'Website and WhatsApp for Business',
  'do-i-need-website-instagram-whatsapp': 'Website, Instagram & WhatsApp',
  'whatsapp-business-app-vs-api': 'WhatsApp Business App vs API',
  'spreadsheet-vs-crm-small-business': 'Spreadsheet vs CRM for Small Business',
};

const staticPageMetadata = {
  services: {
    title: 'Website & WhatsApp Packages Qatar',
    description: 'Website and WhatsApp enquiry packages in Qatar: Starter from QAR 2,500, Growth from QAR 4,500, and Monthly Care from QAR 300 per month.',
    canonical: '/services',
  },
  solutions: {
    title: 'Solutions for any business',
    description: 'Practical ways to manage customer enquiries, bookings, information and repetitive admin for any business in Qatar.',
    canonical: '/solutions',
  },
  'case-studies': {
    title: 'Case Studies & Concepts',
    description: 'Explore Axivy website projects, real business work and clearly labelled system concepts for customer enquiries, bookings and follow-up.',
    canonical: '/case-studies',
  },
  process: {
    title: 'Our Process',
    description: 'See how Axivy moves from discovery and planning to build, launch and ongoing improvement for digital systems in Qatar.',
    canonical: '/process',
  },
  about: {
    title: 'About Axivy',
    absoluteTitle: true,
    description: 'Axivy is a founder-led digital solutions practice in Doha, Qatar, building practical websites, CRM systems and automation for growing businesses.',
    canonical: '/about',
  },
  insights: {
    title: 'Insights',
    description: 'Practical perspectives on lead management, websites, WhatsApp, CRM and automation for Qatar businesses.',
    canonical: '/insights',
  },
  contact: {
    title: 'Contact Axivy',
    absoluteTitle: true,
    description: 'Tell Axivy what you are trying to improve, automate or build. Start a conversation about your website, CRM, WhatsApp or business automation project.',
    canonical: '/contact',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'How Axivy handles the information you share through its website, enquiry forms, WhatsApp links and optional analytics.',
    canonical: '/privacy',
  },
  terms: {
    title: 'Terms of Use',
    description: 'The terms that apply when you use the Axivy website and request information, quotes or project services.',
    canonical: '/terms',
  },
};

function resolvePage(slug) {
  if (!Array.isArray(slug) || slug.length === 0 || slug.length > 2) notFound();
  const [page, id] = slug;

  if (!id) {
    const searchPage = searchPages.find(item => item.slug === page);
    if (searchPage) return { kind: 'search-landing', data: { searchPage }, meta: { title: searchPage.title, description: searchPage.description, canonical: `/${searchPage.slug}` } };
  }

  if (id) {
    if (page === 'services') {
      const service = services.find(item => item.slug === id);
      if (!service) notFound();
      return {
        kind: 'service-detail',
        data: { service, index: services.indexOf(service) },
        meta: {
          title: service.title,
          description: service.description,
          canonical: `/services/${id}`,
        },
      };
    }
    if (page === 'solutions') {
      const solution = solutions.find(item => item.slug === id);
      if (!solution) notFound();
      return {
        kind: 'solution-detail',
        data: { solution },
        meta: {
          title: `${solution.name} Solutions`,
          description: solution.summary,
          canonical: `/solutions/${id}`,
        },
      };
    }
    if (page === 'case-studies') {
      const item = cases.find(entry => entry[0] === id);
      if (!item) notFound();
      return {
        kind: 'case-detail',
        data: { item },
        meta: {
          title: item[1],
          description: item[4],
          canonical: `/case-studies/${id}`,
        },
      };
    }
    if (page === 'insights') {
      const article = articles.find(entry => entry.slug === id);
      if (!article) notFound();
      return {
        kind: 'insight-detail',
        data: { article },
        meta: {
          title: insightMetaTitles[article.slug] || article.metaTitle || article.title,
          description: article.metaDescription,
          canonical: `/insights/${id}`,
          type: 'article',
          date: article.date,
        },
      };
    }
    notFound();
  }

  const meta = staticPageMetadata[page];
  if (!meta) notFound();
  return { kind: page, data: null, meta };
}

export async function generateStaticParams() {
  return [
    ...Object.keys(staticPageMetadata).map(page => ({ slug: [page] })),
    ...services.map(({ slug }) => ({ slug: ['services', slug] })),
    ...solutions.map(({ slug }) => ({ slug: ['solutions', slug] })),
    ...cases.map(([slug]) => ({ slug: ['case-studies', slug] })),
    ...articles.map(({ slug }) => ({ slug: ['insights', slug] })),
    ...searchPages.map(({ slug }) => ({ slug: [slug] })),
  ];
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const resolved = resolvePage(slug);
  const { meta } = resolved;
  const isArticle = meta.type === 'article';

  return {
    title: meta.absoluteTitle ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: { canonical: meta.canonical },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${SITE_URL}${meta.canonical}`,
      siteName: 'Axivy',
      locale: 'en_QA',
      type: isArticle ? 'article' : 'website',
      images: [DEFAULT_OG_IMAGE],
      ...(isArticle && meta.date ? { publishedTime: meta.date, modifiedTime: meta.date } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/og-image.png'],
    },
    ...(isArticle
      ? { authors: [{ name: 'Munir Uddin Mahbub', url: `${SITE_URL}/about` }] }
      : {}),
  };
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };
}

/* ------------------------------------------------------------ shared parts */

const defaultMessage = "Hi Axivy, I'd like to discuss a business solution.";
const serviceIcons = { 'website-development': Globe2, 'lead-management': Users, 'crm-systems': Database, 'whatsapp-systems': MessageCircle, 'business-automation': Workflow, 'ai-solutions': Sparkles };

function Crumbs({ items }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><ol>
    {items.map((item, index) => <li key={`${item.label}-${index}`}>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}
  </ol></nav>;
}

function PageHero({ title, copy, breadcrumb, actions, aside, label }) {
  return <section className="inner-hero" data-hero>
    <div className={`shell inner-hero-grid ${aside ? 'has-aside' : ''}`}>
      <div>
        {breadcrumb && <Crumbs items={breadcrumb} />}
        {label}
        <h1 className="t-h1 m-0 max-w-[18ch]">{title}</h1>
        {copy && <p className="t-lead measure mt-5 mb-0">{copy}</p>}
        {actions && <div className="cta-row">{actions}</div>}
      </div>
      {aside}
    </div>
  </section>;
}

function AuditActions({ hash = '/services#request-audit', message = defaultMessage }) {
  return <>
    <Link href={hash} className="btn btn-primary btn-lg">Get a free audit</Link>
    <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">Chat on WhatsApp <External /></a>
  </>;
}

function Section({ id, title, intro, tone = '', children, tight = false }) {
  const headingId = id ? `${id}-title` : undefined;
  return <section id={id} className={`${tight ? 'band-tight' : 'band'} ${tone}`} aria-labelledby={title ? headingId : undefined}>
    <div className="shell">
      {title && <div className="section-intro"><h2 id={headingId} className="t-h2">{title}</h2>{intro && <p>{intro}</p>}</div>}
      {children}
    </div>
  </section>;
}

function Faq({ items }) {
  return <div className="faq">{items.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={22} aria-hidden /></summary><p>{answer}</p></details>)}</div>;
}

function Checks({ items }) {
  return <ul className="check-list">{items.map(item => <li key={item}><Check size={18} aria-hidden />{item}</li>)}</ul>;
}

function CtaBand({ title = 'Tell us how customers reach you today.', copy = 'We will send you a free one-page audit with what to fix first. No obligation.', message = defaultMessage, hash }) {
  return <section className="band band-sage" aria-labelledby="cta-title">
    <div className="shell final-cta">
      <div><h2 id="cta-title" className="t-h2 m-0 max-w-[18ch]">{title}</h2><p className="t-lead measure mt-5 mb-0">{copy}</p></div>
      <div className="cta-row"><AuditActions message={message} hash={hash} /></div>
    </div>
  </section>;
}

function Flow({ steps, label }) {
  return <ol className="flow" aria-label={label}>{steps.map(step => <li key={step}>{step}</li>)}</ol>;
}

function RelatedList({ items }) {
  return <ul className="related-list">{items.map(({ href, title, description }) => <li key={href}><Link href={href}><strong>{title}</strong>{description && <span>{description}</span>}</Link></li>)}</ul>;
}

function readMinutes({ answer, focus, closing, steps, checklist, faqs }) {
  const words = [answer, focus, closing, ...steps.flatMap(([, copy]) => copy.split('\n\n')), ...checklist, ...faqs.flat()].join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 220));
}

/* ------------------------------------------------------ SEO landing pages */

function SearchLandingPage({ searchPage }) {
  const related = searchPage.related.map(slug => articles.find(article => article.slug === slug)).filter(Boolean);
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: searchPage.h1 }];

  return <>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema(breadcrumb),
        { '@type': 'FAQPage', mainEntity: searchPage.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
      ],
    }} />
    <PageHero title={searchPage.h1} copy={searchPage.intro} breadcrumb={breadcrumb} actions={<AuditActions hash={`/services#${searchPage.hash}`} />} />
    <section className="band-tight band-white" aria-label="How an enquiry moves"><div className="shell"><Flow label="How an enquiry moves" steps={['Website or WhatsApp', 'Saved in a sheet or CRM', 'Reminder to follow up', 'Booking']} /></div></section>
    <article className="band"><div className="shell detail-grid">
      <div className="prose">
        <h2>Common problems</h2><ul>{searchPage.problems.map(problem => <li key={problem}>{problem}</li>)}</ul>
        <h2>What a good setup includes</h2><ul>{searchPage.gets.map(item => <li key={item}>{item}</li>)}</ul>
        <h2>What to think about</h2>{searchPage.details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <h2>How it works</h2><ol>{searchPage.howItWorks.map(([heading, copy]) => <li key={heading}><strong>{heading}.</strong> {copy}</li>)}</ol>
        <h2>Questions</h2>{searchPage.faqs.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
      </div>
      <aside className="detail-aside">
        <div className="card"><h2 className="t-h3">A good place to start</h2><p>The {searchPage.package} package often fits this. We confirm the scope and a fixed price after a free audit.</p><p><Link className="text-link" href={`/services#package-${packages.find(pkg => pkg.label === searchPage.package)?.key || 'starter'}`}>See the {searchPage.package} package</Link></p><p><Link className="text-link" href={`/services/${searchPage.serviceSlug}`}>See the related service</Link></p></div>
        {related.length > 0 && <div><h2 className="t-h3 mb-3">Related reading</h2><RelatedList items={related.map(article => ({ href: `/insights/${article.slug}`, title: article.title }))} /></div>}
      </aside>
    </div></article>
    <CtaBand hash={`/services#${searchPage.hash}`} />
  </>;
}

/* ---------------------------------------------------------------- services */

function ServiceTiles() {
  return <div className="card-grid">{services.map(service => {
    const Icon = serviceIcons[service.slug] || Globe2;
    return <Link href={`/services/${service.slug}`} className="card link-card" key={service.slug}>
      <span className="icon-chip"><Icon size={22} aria-hidden /></span>
      <h3 className="t-h3">{service.title}</h3>
      <p>{service.description}</p>
      <p className="fine">{service.inPackages}</p>
      <span className="more">More details</span>
    </Link>;
  })}</div>;
}

function ServicesPackagesPage() {
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Services' }];
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [breadcrumbSchema(breadcrumb), { '@type': 'FAQPage', mainEntity: packageFaqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }, ...packages.map(pkg => ({ '@type': 'Service', name: pkg.name, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: { '@type': 'Country', name: 'Qatar' }, offers: { '@type': 'Offer', priceCurrency: 'QAR', description: pkg.price } }))] }} />
    <PageHero title="Simple packages. Fixed prices." copy="Start with a free audit. We recommend the smallest package that solves your problem, and you get a fixed price in writing before we start." breadcrumb={breadcrumb} actions={<AuditActions hash="#request-audit" />} />
    <ServicesInPageNav />
    <Section id="packages" title="Which one fits you?" intro="Tap the one that sounds like you, or read all three below.">
      <ServicesChooser />
      <div className="mt-10"><PackageCards /></div>
      <PricingNotes />
    </Section>
    <Section id="compare" tone="band-white" title="What each package includes"><PackageComparison /></Section>
    <Section id="addons" title="Add-ons" intro="Extra help, added only where it fits your business."><AddOns /></Section>
    <Section id="inside" tone="band-white" title="What is inside the packages" intro="Each service has its own page with more detail."><ServiceTiles /></Section>
    <Section id="how-it-works" title="How it works">
      <ol className="steps">{packageSteps.map(([title, text], index) => <li key={title}><span className="step-n">Step {index + 1}</span><h3 className="t-h3">{title}</h3><p>{text}</p></li>)}</ol>
      <p className="mt-8 mb-0"><Link href="/process" className="text-link">See the full process</Link></p>
    </Section>
    <Section tight><NotSureBlock /></Section>
    <Section id="faq" tone="band-white" title="Package questions"><PackageFaq /></Section>
    <span id="audit-starter" /><span id="audit-growth" /><span id="audit-care" />
    <AuditRequestForm industry="Any other business" packageChoice title="Get your free audit and a fixed quote" />
  </>;
}

function ServiceDetail({ service }) {
  const extra = serviceDetailExtras[service.slug];
  const whatsappHref = `Hi Axivy, I'd like to discuss a ${service.title.toLowerCase()} project for my business.`;
  const serviceIntro = {
    'website-development': ['Help more visitors contact you.', 'A clear website that explains what you do and makes it easy to send an enquiry.'],
    'lead-management': ['Keep every enquiry in view.', 'Collect customer enquiries in one place, so you can see who needs a reply.'],
    'crm-systems': ['Keep customer details in one place.', 'A CRM is a shared place for customer details, conversations and next steps.'],
    'whatsapp-systems': ['Make WhatsApp enquiries easier to manage.', 'Connect WhatsApp messages with the details and follow-up steps you need.'],
    'business-automation': ['Spend less time on repeat admin.', 'Automation makes repeat steps happen on their own, such as copying enquiry details or sending a reminder.'],
    'ai-solutions': ['Use AI for common questions.', 'AI can answer questions you have approved, or collect basic details before a person takes over.'],
  }[service.slug] || [service.title, service.description];
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: service.title }];
  const relatedGuides = searchPages.filter(page => page.serviceSlug === service.slug);
  const Icon = serviceIcons[service.slug] || Globe2;
  return <>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema(breadcrumb),
        { '@type': 'Service', name: service.title, description: service.description, serviceType: service.title, url: `${SITE_URL}/services/${service.slug}`, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: { '@type': 'Country', name: 'Qatar' } },
        { '@type': 'FAQPage', mainEntity: extra.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
      ],
    }} />
    <PageHero title={serviceIntro[0]} copy={serviceIntro[1]} breadcrumb={breadcrumb} label={<p className="kicker"><Icon size={18} aria-hidden />{service.title}</p>} actions={<AuditActions message={whatsappHref} />} />
    <Section tone="band-white">
      <div className="split">
        <div className="prose"><h2 className="t-h2 mt-0">What it is</h2><p>{service.detail}</p></div>
        <div className="card"><h3 className="t-h3">A good fit if</h3><p>{service.idealFor}</p></div>
      </div>
    </Section>
    <Section id="included" title="What you get" intro="We agree the exact scope with you before work starts. It can include:">
      <div className="card"><Checks items={service.included} /></div>
      <div className="callout mt-6"><h3 className="t-h3">How it fits the packages</h3><p>{service.inPackages}</p><p><Link href="/services#compare" className="text-link">Compare packages</Link></p></div>
    </Section>
    {(service.screenshots?.length > 0 || service.videoUrl) && <Section title="Examples"><Gallery items={service.screenshots} /><DemoVideo url={service.videoUrl} /></Section>}
    <Section tone="band-white">
      <div className="card-grid">
        <div className="card"><h2 className="t-h3">Who this is for</h2><Checks items={extra.whoFor} /></div>
        <div className="card"><h2 className="t-h3">How it works</h2><ol className="num-list mt-4">{extra.howItWorks.map(item => <li key={item}><p className="mt-1">{item}</p></li>)}</ol></div>
        <div className="card"><h2 className="t-h3">What we need from you</h2><Checks items={extra.needs} /></div>
      </div>
    </Section>
    <Section title="Questions">
      <Faq items={extra.faqs} />
      <h3 className="t-h3 mt-10 mb-3">Read more</h3>
      <RelatedList items={[{ href: extra.related, title: extra.relatedLabel }, ...relatedGuides.map(guide => ({ href: `/${guide.slug}`, title: guide.h1, description: guide.description }))]} />
    </Section>
    <CtaBand title="Want this for your business?" copy="Tell us what you want to fix. We will suggest a practical scope and a fixed price." message={whatsappHref} />
  </>;
}

/* ---------------------------------------------------------------- solutions */

const solutionTitles = {
  automotive: 'auto workshops and car businesses',
  'restaurants-cafes': 'restaurants and cafés',
  'cleaning-maintenance': 'cleaning and maintenance companies',
  'other-smes': 'any service business',
};

function SolutionsPage() {
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Solutions' }];
  return <>
    <PageHero title="Solutions for any business" copy="Start with the problem you want to fix. Each one links to the service that helps." breadcrumb={breadcrumb} actions={<AuditActions />} />
    <Section tone="band-white" title="Does this sound like you?">
      <ul className="row-list">{businessSituations.map(({ situation, fix, href }) => <li key={situation}><Link href={href} className="row-link"><div><strong>{situation}</strong><span>{fix}</span></div><ChevronRight size={22} aria-hidden /></Link></li>)}</ul>
    </Section>
    <Section title="By type of business" intro="The same tools, set up for how your kind of business works.">
      <div className="card-grid">{solutions.map(solution => <Link className="card link-card" href={`/solutions/${solution.slug}`} key={solution.slug}>
        <h3 className="t-h3">{solution.name}</h3><p>{solution.summary}</p><span className="more">See how it works</span>
      </Link>)}</div>
    </Section>
    <CtaBand />
  </>;
}

function SolutionDetail({ solution }) {
  const extra = solutionDetailExtras[solution.slug];
  const message = `Hi Axivy, I'd like to discuss a solution for my ${solution.name.toLowerCase()} business.`;
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Solutions', href: '/solutions' }, { label: solution.name }];
  const audience = solutionTitles[solution.slug] || solution.name.toLowerCase();
  return <>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema(breadcrumb),
        { '@type': 'Service', name: `${solution.name} solutions`, description: solution.summary, serviceType: `${solution.name} digital systems`, url: `${SITE_URL}/solutions/${solution.slug}`, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: { '@type': 'Country', name: 'Qatar' } },
        { '@type': 'FAQPage', mainEntity: extra.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
      ],
    }} />
    <PageHero title={`Enquiry systems for ${audience}`} copy={solution.summary} breadcrumb={breadcrumb} actions={<AuditActions hash="#request-audit" message={message} />} />
    <Section tone="band-white">
      <div className="split">
        <h2 className="t-h2 m-0 max-w-[14ch]">The problem</h2>
        <div className="t-lead measure stack"><p>{solution.problem}</p></div>
      </div>
    </Section>
    <Section title="What we build" intro="Only the parts you need, set up around how you already work.">
      <div className="card"><Checks items={solution.whatWeBuild} /></div>
    </Section>
    <Section tone="band-white">
      <div className="card-grid">
        <div className="card"><h2 className="t-h3">What this gives you</h2><Checks items={solution.benefits} /></div>
        <div className="card"><h2 className="t-h3">Where things go wrong</h2><Checks items={extra.commonSituations} /></div>
        <div className="card"><h2 className="t-h3">Why Axivy</h2><p>{solution.whyAxivy}</p><p>{extra.help}</p></div>
      </div>
    </Section>
    <Section title="Questions"><Faq items={extra.faqs} /></Section>
    <AuditRequestForm industry={solution.name} />
  </>;
}

/* --------------------------------------------------------------------- work */

function WorkPage() {
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Work' }];
  return <>
    <PageHero title="Our work" copy="One store we run ourselves, and concepts that show what we can build for you. Each one is clearly labelled." breadcrumb={breadcrumb} />
    <DemoVideo url={demoVideoUrl} />
    <Section tight>
      <div className="work-grid work-grid-all">{cases.map(([slug, name, , status, description], index) => <WorkCard key={slug} feature={index === 0} slug={slug} status={status} title={name} copy={description} headingLevel={2} />)}</div>
      <div className="callout mt-10"><h2 className="t-h3">Try the live demo</h2><p>Type a sample enquiry and watch it move through a simple follow-up system. Nothing you type is sent.</p><div className="cta-row"><Link href="/demo" className="btn btn-dark">Open the demo</Link></div></div>
    </Section>
    <CtaBand />
  </>;
}

function CaseDetail({ item }) {
  const [slug, name, category, status, description, journey = []] = item;
  const details = caseDetails[slug] || {};
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Work', href: '/case-studies' }, { label: name }];
  const related = cases.filter(entry => entry[0] !== slug).slice(0, 2);
  const label = caseLabel(slug, status);
  const statusText = label.own ? 'Our own store, where we test our systems first' : 'Concept, not a client project';

  return <>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema(breadcrumb),
        { '@type': 'CreativeWork', name, description, url: `${SITE_URL}/case-studies/${slug}`, creator: { '@id': `${SITE_URL}/#organization` }, about: category, genre: status },
      ],
    }} />
    <PageHero title={name} copy={description} breadcrumb={breadcrumb} label={<span className={`label ${label.own ? 'label-own' : 'label-concept'}`}>{label.text}</span>} />
    {journey.length > 0 && <section className="band-tight band-white" aria-label="Customer journey"><div className="shell"><Flow label={`${name} customer journey`} steps={journey} /></div></section>}
    <section className="band"><div className="shell detail-grid">
      <div className="prose">
        <h2 className="mt-0">{details.heading || 'A clear path from first interest to the next step.'}</h2>
        <p>{details.challenge || 'This page describes the scope and approach. It makes no claims about results.'}</p>
        {details.approach?.length > 0 && <><h2>How we approached it</h2><ol>{details.approach.map(point => <li key={point}>{point}</li>)}</ol></>}
        {details.built?.length > 0 && <><h2>What it covers</h2><ul>{details.built.map(point => <li key={point}>{point}</li>)}</ul></>}
        {details.screenshots?.length > 0 && <><h2>Screenshots</h2>
          {/* Add files under public/images/cases/ and list them as { path, alt } in data/content.js. */}
          <div className="media-gallery">{details.screenshots.map(({ path, alt }) => <div className="browser-frame" key={path}><Image src={path} alt={alt} width={1200} height={675} className="media-figure-image" sizes="(max-width: 960px) 100vw, 640px" /></div>)}</div>
        </>}
        {details.focus && <blockquote>{details.focus}</blockquote>}
      </div>
      <aside className="detail-aside">
        <div className="card">
          <dl className="facts">
            <div><dt>Type</dt><dd>{category}</dd></div>
            <div><dt>Status</dt><dd>{statusText}</dd></div>
            {details.timeframe && <div><dt>Timeframe</dt><dd>{details.timeframe}</dd></div>}
            {details.role && <div><dt>Focus</dt><dd>{details.role}</dd></div>}
          </dl>
          <p className="fine mt-4">{details.note || 'This page describes scope and approach. It does not claim results we cannot show.'}</p>
        </div>
        <Link className="btn btn-primary" href="/services#request-audit">Get a free audit</Link>
      </aside>
    </div></section>
    <Section tone="band-white" title="More work">
      <div className="work-grid work-grid-pair">{related.map(([relatedSlug, relatedName, , relatedStatus, relatedDescription]) => <WorkCard key={relatedSlug} slug={relatedSlug} status={relatedStatus} title={relatedName} copy={relatedDescription} />)}</div>
      <p className="mt-8 mb-0"><Link className="text-link" href="/case-studies">See all work</Link></p>
    </Section>
  </>;
}

/* ------------------------------------------------------------------ process */

const processSteps = [
  ['Free audit', 'We look at how customers reach you today, where enquiries arrive and what your team does by hand.', 'A one-page note with what to fix first.', 'Tell us how you work now and which tools you use.'],
  ['Proposal', 'We turn the audit into a short plan with a fixed price.', 'A one-page proposal with the scope, timeline and price.', 'Read it and say yes before any work starts.'],
  ['Build', 'We build the website and connect the parts that help: enquiry form, sheet or CRM, WhatsApp and reminders. This typically takes 1 to 2 weeks after we have your content.', 'Progress checks, so you can give feedback early.', 'Send your logo, photos and list of services, and give feedback.'],
  ['Handover and support', 'We test every customer path, walk you through the setup and stay available for questions. After launch, we look at what customers do and improve it.', 'A walkthrough of the finished setup.', 'Bring new needs or ideas when they come up.'],
];

function ProcessPage() {
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Process' }];
  return <>
    <PageHero title="How we work, step by step" copy="Four steps from the first chat to support after launch. You always know the price and what happens next." breadcrumb={breadcrumb} actions={<AuditActions />} />
    <Section tone="band-white">
      <ol className="num-list process-list">{processSteps.map(([title, copy, get, part]) => <li key={title}>
        <div><h2 className="t-h3">{title}</h2><p>{copy}</p>
          <dl className="process-facts"><div><dt>You get</dt><dd>{get}</dd></div><div><dt>Your part</dt><dd>{part}</dd></div></dl>
        </div>
      </li>)}</ol>
    </Section>
    <Section>
      <div className="card-grid">
        <div className="card"><h2 className="t-h3">What we need from you</h2><Checks items={['Your logo and photos', 'A list of your services', 'Access to your existing accounts, if you have them']} /></div>
        <div className="card"><h2 className="t-h3">How payment works</h2><Checks items={['A fixed price, agreed first', '50% to start, 50% when we deliver', 'Domain, hosting and paid software are paid by you, directly to those providers']} /></div>
        <div className="card"><h2 className="t-h3">What to expect</h2><Checks items={['Plain language, no jargon', 'Feedback at the moments that matter', 'A setup your team can actually use']} /></div>
      </div>
    </Section>
    <CtaBand />
  </>;
}

/* -------------------------------------------------------------------- about */

function AboutPage() {
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'About' }];
  return <>
    <PageHero title="Founder-led, based in Doha" copy="Axivy is run by Munir Uddin Mahbub. We build websites and enquiry systems that small businesses can actually use." breadcrumb={breadcrumb}
      aside={<div className="about-photo justify-self-center"><Image src="/images/munir-uddin-mahbub.jpeg" alt="Munir Uddin Mahbub, founder of Axivy" width={1101} height={1448} sizes="(max-width: 960px) 80vw, 352px" priority /></div>} />
    <Section tone="band-white">
      <div className="split">
        <h2 className="t-h2 m-0 max-w-[14ch]">The person behind Axivy</h2>
        <div className="t-lead measure stack">
          <p>Munir Uddin Mahbub is a full-stack developer based in Doha. He helps businesses make their websites and customer enquiries easier to manage.</p>
          <p>He also runs Gari Qatar, a car accessories store, where new systems are tested first.</p>
          <p>Every project starts the same way: where do customers contact you, which tasks take up time, and where do details get missed?</p>
          <p className="founder-name">Munir Uddin Mahbub<span className="founder-role block">Founder and full-stack developer</span></p>
        </div>
      </div>
    </Section>
    <Section title="How we think">
      <div className="card-grid">
        <div className="card"><h3 className="t-h3">Start with what happens now</h3><p>We look at the path from the first enquiry to the next follow-up before we suggest any tool.</p></div>
        <div className="card"><h3 className="t-h3">Build what helps</h3><p>A website, automation or connection should save time or make the next step clearer.</p></div>
        <div className="card"><h3 className="t-h3">Keep track of the next step</h3><p>You should always see who needs a reply, what has happened and what comes next.</p></div>
      </div>
    </Section>
    <Section tone="band-white"><p className="quote">The goal is not more technology. It is a better way to serve customers and run the business.</p></Section>
    <CtaBand title="Tell us where your work feels hard." message="Hi Munir, I'd like to talk about my business." />
  </>;
}

/* ----------------------------------------------------------------- insights */

function formatDate(date, month = 'long') {
  return date ? new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric' }) : null;
}

function InsightsPage() {
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Insights' }];
  return <>
    <PageHero title="Practical guides" copy="Plain answers about websites, WhatsApp, CRM and automation for small businesses." breadcrumb={breadcrumb} />
    <Section tight>
      <div className="card-grid">{articles.map(article => <Link key={article.slug} href={`/insights/${article.slug}`} className="card link-card">
        <p className="meta m-0">{article.date && <time dateTime={article.date}>{formatDate(article.date, 'short')}</time>}<span>{readMinutes(article)} min read</span></p>
        <h2 className="t-h3">{article.title}</h2><p>{article.description}</p><span className="more">Read the guide</span>
      </Link>)}</div>
      <h2 className="t-h3 mt-12 mb-3">Guides for Qatar</h2>
      <RelatedList items={searchPages.map(page => ({ href: `/${page.slug}`, title: page.h1, description: page.description }))} />
    </Section>
    <CtaBand />
  </>;
}

function InsightDetail({ article }) {
  const { slug, title, description, answer, focus, steps, checklist, faqs: articleFaqs, closing, date, landing, related: relatedSlugs } = article;
  const related = relatedSlugs.map(relatedSlug => articles.find(entry => entry.slug === relatedSlug)).filter(Boolean);
  const relatedGuides = searchPages.filter(page => page.related.includes(slug));
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights' }, { label: title }];

  return <>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema(breadcrumb),
        { '@type': 'Article', headline: title, description, datePublished: date, dateModified: date, articleSection: 'Business systems', author: { '@type': 'Person', name: 'Munir Uddin Mahbub', url: `${SITE_URL}/about` }, publisher: { '@id': `${SITE_URL}/#organization` }, image: [`${SITE_URL}/og-image.png`], mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/insights/${slug}` } },
        { '@type': 'FAQPage', mainEntity: articleFaqs.map(([question, acceptedAnswer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: acceptedAnswer } })) },
      ],
    }} />
    <PageHero title={title} copy={description} breadcrumb={breadcrumb} />
    <article className="band band-white"><div className="shell detail-grid">
      <div>
        <p className="meta"><span>By Munir Uddin Mahbub</span>{date && <time dateTime={date}>{formatDate(date)}</time>}<span>{readMinutes(article)} min read</span></p>
        <div className="prose">
          <p className="answer"><strong>Short answer:</strong> {answer}</p>
          <p>{focus}</p>
          {steps.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2>{copy.split('\n\n').map(paragraph => <p key={paragraph} className="mt-4">{paragraph}</p>)}</section>)}
          <h2>Quick checklist</h2><ul>{checklist.map(item => <li key={item}>{item}</li>)}</ul>
          <h2>Questions</h2>{articleFaqs.map(([question, response]) => <div key={question}><h3>{question}</h3><p className="mt-2">{response}</p></div>)}
          <h2>Put it into practice</h2>{closing.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <aside className="detail-aside">
        <div className="card"><h2 className="t-h3">Want a second opinion?</h2><p>We look at how enquiries reach you today and send one page with what to fix first. Free, with no obligation.</p><div className="mt-4 grid gap-2"><Link className="btn btn-primary" href="/services#request-audit">Get a free audit</Link><Link className="text-link" href={landing[0]}>About {landing[1]}</Link></div></div>
        {related.length > 0 && <div><h2 className="t-h3 mb-3">Related reading</h2><RelatedList items={related.map(entry => ({ href: `/insights/${entry.slug}`, title: entry.title }))} /></div>}
        {relatedGuides.length > 0 && <div><h2 className="t-h3 mb-3">Guides for Qatar</h2><RelatedList items={relatedGuides.map(guide => ({ href: `/${guide.slug}`, title: guide.h1 }))} /></div>}
      </aside>
    </div></article>
  </>;
}

/* ------------------------------------------------------------ contact, legal */

function ContactPage() {
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: 'Contact' }];
  return <>
    <PageHero title="Talk to us about your business" copy="Tell us what you want to fix. We reply with a practical next step, with no obligation." breadcrumb={breadcrumb} />
    <section className="band band-white"><div className="shell audit-layout">
      <div>
        <h2 className="t-h2">The fastest way is WhatsApp</h2>
        <p className="t-lead">Message us on {AXIVY_PHONE}. Or send the form and we will get back to you.</p>
        <div className="cta-row"><a className="btn btn-primary btn-lg" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer">Chat on WhatsApp <External /></a></div>
        <dl className="facts mt-10"><div><dt>Location</dt><dd>{AXIVY_LOCATION}</dd></div><div><dt>WhatsApp</dt><dd>{AXIVY_PHONE}</dd></div></dl>
        <h3 className="t-h3 mt-10 mb-4">What happens next</h3>
        <ol className="num-list">{['We read what you send.', 'We ask any useful questions about how you work.', 'We suggest a practical next step, with no obligation.'].map(step => <li key={step}><p className="mt-1">{step}</p></li>)}</ol>
      </div>
      <ContactForm />
    </div></section>
  </>;
}

function LegalPage({ type }) {
  const privacy = type === 'privacy';
  const content = privacy ? {
    intro: 'This policy explains what information Axivy collects when you use this website, contact us or request a quote. It is written to be practical and easy to understand.',
    sections: [
      ['Information you share', 'When you submit a contact, quote or audit request, we receive the name, email address, business name, phone or WhatsApp number, message and service or industry details you provide. These details are used to respond to your request and manage the resulting conversation.'],
      ['How enquiries are delivered', 'Form submissions may be sent to a configured email inbox and, where enabled, a private Google Sheet used to organise enquiries. Access is limited to people who need it to respond.'],
      ['WhatsApp conversations', 'Some buttons open WhatsApp with a prepared message. You choose whether to send it. WhatsApp processes messages under its own privacy terms, and Axivy receives the message only after you send it.'],
      ['Analytics and cookies', 'If Google Analytics is configured, the site may record page views and actions such as WhatsApp clicks or successful form submissions. This helps us understand which pages are useful. The site does not use advertising profiles. Essential cookies may be used by the hosting platform for security and performance.'],
      ['Retention and your choices', 'We keep enquiry information only as long as needed to respond, maintain business records or meet legal obligations. You can ask us to correct or delete information you have shared by contacting Axivy on WhatsApp.'],
      ['Third-party services', 'The site may link to WhatsApp, LinkedIn and other services. Their privacy policies apply when you use them. Axivy does not sell personal information.'],
    ],
  } : {
    intro: 'These terms apply when you use the Axivy website or request information, a quote or project services. By using the site, you agree to use it responsibly.',
    sections: [
      ['Website information', 'The website provides general information about Axivy and its services. Content is provided in good faith and may change as services, pricing and availability evolve.'],
      ['Quotes and project scope', 'Prices shown on the website are indicative ranges, not fixed quotations. A project begins only after the scope, deliverables, timeline and commercial terms are confirmed in writing.'],
      ['Pricing and payment', 'Prices on this site are from prices. A fixed quote is agreed before work starts. Payment is 50% to start and 50% on delivery.'],
      // TODO(owner): replace with final ownership terms
      ['Ownership and data', 'Ownership of the domain, content and customer data is agreed in writing before work starts.'],
      ['Intellectual property', 'The Axivy name, logo, website content and original materials belong to Axivy unless stated otherwise. You may not copy or republish them for commercial use without permission.'],
      ['Third-party links and tools', 'The website may link to third-party services. Axivy is not responsible for their content, availability or terms. Projects may rely on third-party platforms and subscriptions, which are subject to those providers’ terms.'],
      ['Limitations', 'We aim to keep the website accurate and available, but we do not guarantee uninterrupted access or that every page is free from errors. To the extent permitted by law, Axivy is not liable for losses arising from reliance on general website information.'],
      ['Changes and governing law', 'We may update these terms as the website or services change. These terms are governed by the laws of Qatar. Questions about them can be sent to Axivy through WhatsApp.'],
    ],
  };
  const breadcrumb = [{ label: 'Home', href: '/' }, { label: privacy ? 'Privacy' : 'Terms' }];

  return <>
    <PageHero title={privacy ? 'Privacy Policy' : 'Terms of Use'} copy="Last updated: 31 October 2026" breadcrumb={breadcrumb} />
    <section className="band band-white"><div className="shell"><article className="prose">
      <p className="t-lead">{content.intro}</p>
      {content.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p className="mt-3">{body}</p></section>)}
      <h2>Contact</h2><p>For questions about this policy or these terms, contact Axivy in Doha, Qatar on WhatsApp at <a href={whatsappUrl('Hi Axivy, I have a question about your privacy policy or terms.')} target="_blank" rel="noreferrer">{AXIVY_PHONE}&nbsp;<External /></a>.</p>
    </article></div></section>
  </>;
}

/* ---------------------------------------------------------------- the route */

export default async function Page({ params }) {
  const { slug = [] } = await params;
  const resolved = resolvePage(slug);
  const views = {
    'service-detail': () => <ServiceDetail service={resolved.data?.service} />,
    'solution-detail': () => <SolutionDetail solution={resolved.data?.solution} />,
    'case-detail': () => <CaseDetail item={resolved.data?.item} />,
    'insight-detail': () => <InsightDetail article={resolved.data?.article} />,
    'search-landing': () => <SearchLandingPage searchPage={resolved.data?.searchPage} />,
    services: () => <ServicesPackagesPage />,
    solutions: () => <SolutionsPage />,
    'case-studies': () => <WorkPage />,
    process: () => <ProcessPage />,
    about: () => <AboutPage />,
    insights: () => <InsightsPage />,
    contact: () => <ContactPage />,
    privacy: () => <LegalPage type="privacy" />,
    terms: () => <LegalPage type="terms" />,
  };
  const view = views[resolved.kind];
  if (!view) notFound();
  return <Layout>{view()}</Layout>;
}
