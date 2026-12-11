import Image from 'next/image';
import Link from 'next/link';
import { Car, Check, ChevronRight, Lightbulb, MessageCircle, Plus, Search, Sparkles, SprayCan } from 'lucide-react';
import JsonLd from '../components/JsonLd';
import { HeroSlip, Journey } from '../components/HomeExperience';
import { PackageCards, packageSteps, PricingNotes } from '../components/Packages';
import { External, Layout } from '../components/SiteShell';
import { businessSituations, cases, solutions } from '../data/content';
import { whatsappUrl } from '../data/contact';
import { packages } from '../data/packages';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../lib/site';

export const metadata = {
  title: { absolute: 'Axivy | Website & WhatsApp Enquiry Systems in Qatar' },
  description: 'Axivy builds websites, WhatsApp enquiry systems and practical workflows for small businesses in Qatar. Packages start from QAR 2,500; request a free audit.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Axivy | Website & WhatsApp Enquiry Systems in Qatar',
    description: 'Axivy builds websites, WhatsApp enquiry systems and practical workflows for small businesses in Qatar. Packages start from QAR 2,500; request a free audit.',
    url: SITE_URL,
    siteName: 'Axivy',
    locale: 'en_QA',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Axivy | Website & WhatsApp Enquiry Systems in Qatar',
    description: 'Axivy builds websites, WhatsApp enquiry systems and practical workflows for small businesses in Qatar. Packages start from QAR 2,500; request a free audit.',
    images: ['/og-image.png'],
  },
};

const price = key => packages.find(pkg => pkg.key === key)?.price.replace(/^from /, '');

const faqs = [
  ['How much does it cost?', `Starter is from ${price('starter')}. Growth is from ${price('growth')}. Monthly Care is from ${price('care')} per month. After the free audit you get a fixed price in writing. You pay 50% to start and 50% when we deliver.`],
  ['What is the free audit?', 'We look at how customers contact you today. Then we send you one page with what to fix first. There is no obligation to buy anything.'],
  ['How long does it take?', 'Most Starter projects take 1 to 2 weeks after we have your content. We agree the timeline with you before you pay.'],
  ['Do I need the WhatsApp Business API?', 'Not for Starter or Growth. We use the free WhatsApp Business app, which is enough for most small businesses. The API only makes sense later, if you send a lot of automated messages.'],
  ['Can you work with the tools we already use?', 'Often, yes. In the audit we look at the tools you use now, then tell you what we can connect and what to keep as it is.'],
  ['Do you only work in Doha?', 'We are based in Doha and work with businesses across Qatar. Most of the work can be done remotely, and we can meet in person when it helps.'],
];

const industries = [['automotive', 'auto workshops and car detailing'], ['restaurants-cafes', 'restaurants and cafés'], ['cleaning-maintenance', 'cleaning and maintenance companies'], ['other-smes', 'other service businesses']]
  .filter(([slug]) => solutions.some(solution => solution.slug === slug));

const defaultMessage = "Hi Axivy, I'd like to discuss a business solution.";

function SectionHead({ id, title, children }) {
  return <div className="mb-8 grid gap-4 md:mb-12 md:grid-cols-[1fr_.8fr] md:items-end md:gap-12">
    <h2 id={id} className="t-h2 m-0 max-w-[16ch]">{title}</h2>
    {children && <div className="t-lead measure m-0">{children}</div>}
  </div>;
}

function StoreMock() {
  const products = [['Floor mats', Car], ['LED lights', Lightbulb], ['Car care', SprayCan], ['Seat covers', Sparkles]];
  return <div className="mock mock-phone" aria-hidden>
    <div className="mock-bar"><span>Gari Qatar</span><Search size={14} /></div>
    <div className="mock-search">Search accessories</div>
    <div className="mock-products">{products.map(([name, Icon]) => <div key={name} className="mock-product"><div className="mock-product-img"><Icon size={24} strokeWidth={1.6} /></div><b>{name}</b><span className="mock-wa"><MessageCircle size={11} /> Order on WhatsApp</span></div>)}</div>
  </div>;
}

function SiteMock() {
  return <div className="mock" aria-hidden>
    <div className="mock-bar"><span>Sahara</span><span style={{ fontWeight: 600 }}>Contact</span></div>
    <div className="mock-site-hero" style={{ marginTop: '.6rem' }}><b>Clear services. One easy way to ask.</b><span>Send an enquiry</span></div>
    <div className="mock-site-row"><i /><i /><i /></div>
  </div>;
}

function BoardMock() {
  const columns = [['New', ['Camry: AC check', 'Patrol: brakes']], ['In the bay', ['Prado: service']], ['Ready', ['Accent: tyres']]];
  return <div className="mock" aria-hidden>
    <div className="mock-bar"><span>Workshop jobs</span><span style={{ fontWeight: 600 }}>Today</span></div>
    <div className="mock-board">{columns.map(([name, jobs]) => <div key={name} className="mock-col"><b>{name}</b>{jobs.map(job => <span key={job} className={`mock-job ${name === 'Ready' ? 'is-ready' : ''}`}>{job}</span>)}</div>)}</div>
  </div>;
}

function WorkCard({ slug, feature = false, label, own = false, title, copy, visual, more }) {
  return <Link href={`/case-studies/${slug}`} className={`work-card ${feature ? 'work-feature' : ''}`}>
    <div className="work-visual"><span className={`label ${own ? 'label-own' : 'label-concept'}`}>{label}</span>{visual}</div>
    <div className="work-body"><h3 className="t-h3">{title}</h3><p>{copy}</p><span className="more">{more}</span></div>
  </Link>;
}

export default function Home() {
  const caseBySlug = slug => cases.find(item => item[0] === slug);
  const hasCase = slug => Boolean(caseBySlug(slug));

  return <Layout>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }} />

    {/* Hero */}
    <section className="hero" aria-labelledby="home-title" data-hero>
      <div className="shell hero-grid">
        <div>
          <h1 id="home-title" className="t-hero m-0 max-w-[12ch]">Make sure every customer enquiry gets answered.</h1>
          <p className="t-lead measure mt-6 mb-0">Axivy builds simple websites and WhatsApp enquiry systems for small businesses in Qatar. Every message is saved, answered and followed up.</p>
          <div className="cta-row">
            <Link href="/services#request-audit" className="btn btn-primary btn-lg">Get a free audit</Link>
            <a href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">Chat on WhatsApp <External /></a>
          </div>
          <ul className="trust-list" aria-label="How we work">
            {['Founder-led', 'Free 1-page audit', 'Fixed price agreed upfront'].map(item => <li key={item}><Check aria-hidden strokeWidth={3} />{item}</li>)}
          </ul>
        </div>
        <HeroSlip />
      </div>
    </section>

    {/* Situations */}
    <section className="band band-white" aria-labelledby="situations-title">
      <div className="shell split">
        <div className="split-sticky">
          <h2 id="situations-title" className="t-h2 m-0 max-w-[14ch]">Does this sound like your business?</h2>
          <p className="mt-5 mb-0 measure text-ink-soft">We work with {industries.map(([slug, name], index) => <span key={slug}>{index > 0 && (index === industries.length - 1 ? ' and ' : ', ')}<Link className="text-link" href={`/solutions/${slug}`}>{name}</Link></span>)}.</p>
        </div>
        <ul className="row-list">
          {businessSituations.map(({ situation, fix, href }) => <li key={situation}><Link href={href} className="row-link"><div><strong>{situation}</strong><span>{fix}</span></div><ChevronRight size={22} aria-hidden /></Link></li>)}
        </ul>
      </div>
    </section>

    {/* Journey */}
    <section className="band" aria-labelledby="journey-title">
      <div className="shell">
        <SectionHead id="journey-title" title="What happens to one enquiry">
          <p className="m-0">This is the system we set up for you. One customer message, five clear steps, nothing left in a chat.</p>
        </SectionHead>
        <Journey />
      </div>
    </section>

    {/* Packages */}
    <section className="band band-white" aria-labelledby="packages-title">
      <div className="shell">
        <SectionHead id="packages-title" title="Simple packages. Fixed prices.">
          <p className="m-0">Pick a starting point. After the free audit, you get the exact scope and price in writing.</p>
        </SectionHead>
        <PackageCards compact />
        <PricingNotes />
        <p className="mt-8 mb-0"><Link href="/services#compare" className="text-link">Compare packages and add-ons</Link></p>
      </div>
    </section>

    {/* Work */}
    <section className="band" aria-labelledby="work-title">
      <div className="shell">
        <SectionHead id="work-title" title="What we have built">
          <p className="m-0">One store we run ourselves, and two concepts that show what we can build for you.</p>
        </SectionHead>
        <div className="work-grid">
          {hasCase('gari-qatar') && <WorkCard feature own slug="gari-qatar" label="Our own store" title="Gari Qatar" copy="Our car accessories store, where we test our systems first. Customers browse products and order on WhatsApp." visual={<StoreMock />} more="See how it works" />}
          {hasCase('sahara') && <WorkCard slug="sahara" label="Concept" title="Sahara" copy="A website concept: clear services and one easy way to send an enquiry." visual={<SiteMock />} more="See the concept" />}
          {hasCase('auto-workshop-system') && <WorkCard slug="auto-workshop-system" label="Concept" title="Auto Workshop System" copy="A concept for tracking bookings, cars and follow-ups in a workshop." visual={<BoardMock />} more="See the concept" />}
        </div>
        <p className="mt-8 mb-0 flex flex-wrap gap-x-8 gap-y-2"><Link href="/case-studies" className="text-link">See all work</Link><Link href="/demo" className="text-link">Try the live demo</Link></p>
      </div>
    </section>

    {/* Founder */}
    <section className="band band-sage" aria-labelledby="founder-title">
      <div className="shell founder">
        <div className="founder-photo"><Image src="/images/munir-uddin-mahbub.jpeg" alt="Munir Uddin Mahbub, founder of Axivy" width={1101} height={1448} sizes="(max-width: 860px) 90vw, 320px" /></div>
        <div>
          <h2 id="founder-title" className="t-h2 m-0">Who&apos;s behind Axivy</h2>
          <div className="t-lead measure flow mt-6">
            <p>I&apos;m Munir Uddin Mahbub, a full-stack developer based in Doha.</p>
            <p>I also run Gari Qatar, a car accessories store. So I deal with the same WhatsApp enquiries you do, and I test every system there first.</p>
            <p>You talk to me directly, from the free audit to the handover.</p>
          </div>
          <p className="founder-name">Munir Uddin Mahbub</p>
          <p className="founder-role">Founder, Axivy</p>
          <p className="mt-6 mb-0 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a className="btn btn-secondary" href={whatsappUrl("Hi Munir, I'd like to talk about my business.")} target="_blank" rel="noreferrer">Message Munir on WhatsApp <External /></a>
            <Link href="/about" className="text-link">More about Axivy</Link>
          </p>
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="band" aria-labelledby="process-title">
      <div className="shell">
        <SectionHead id="process-title" title="How we work">
          <p className="m-0">Four steps. You always know the price and the next step.</p>
        </SectionHead>
        <ol className="steps">
          {packageSteps.map(([title, description], index) => <li key={title}><span className="step-n">Step {index + 1}</span><h3 className="t-h3">{title}</h3><p>{description}</p></li>)}
        </ol>
        <p className="mt-8 mb-0"><Link href="/process" className="text-link">See the full process</Link></p>
      </div>
    </section>

    {/* FAQ */}
    <section className="band band-white" aria-labelledby="faq-title">
      <div className="shell split">
        <div className="split-sticky"><h2 id="faq-title" className="t-h2 m-0 max-w-[12ch]">Questions owners ask</h2></div>
        <div className="faq">
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={22} aria-hidden /></summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="band band-sage" aria-labelledby="contact-title">
      <div className="shell final-cta">
        <div>
          <h2 id="contact-title" className="t-h2 m-0 max-w-[18ch]">Tell us how customers reach you today.</h2>
          <p className="t-lead measure mt-5 mb-0">We will send you a free one-page audit with what to fix first. No obligation.</p>
        </div>
        <div className="cta-row">
          <Link href="/services#request-audit" className="btn btn-primary btn-lg">Get a free audit</Link>
          <a href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">Chat on WhatsApp <External /></a>
        </div>
      </div>
    </section>
  </Layout>;
}
