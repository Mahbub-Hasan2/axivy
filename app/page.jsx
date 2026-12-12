import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Car, Check, Lightbulb, MessageCircle, Plus, Search, Sparkles, SprayCan } from 'lucide-react';
import JsonLd from '../components/JsonLd';
import { HeroSlip, Journey } from '../components/HomeExperience';
import { External, Layout } from '../components/SiteShell';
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

/* ---------------------------------------------------------------- styling
   Tailwind utilities only. Shared class strings live here so the page stays consistent. */
const container = 'mx-auto w-full max-w-6xl px-5 sm:px-8';
const section = 'py-20 sm:py-28';
const h2 = 'm-0 font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.02em] [font-variation-settings:"wdth"_90]';
const lead = 'm-0 max-w-[34em] text-lg leading-relaxed text-ink-soft sm:text-xl';
const btn = 'inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-base font-bold transition-colors';
const btnPrimary = `${btn} bg-lime text-ink hover:bg-lime-hover`;
const btnSecondary = `${btn} bg-white text-ink ring-1 ring-line-strong hover:ring-ink`;
const textLink = 'inline-flex min-h-11 items-center gap-1.5 font-bold text-green-dark underline decoration-2 underline-offset-4 decoration-green-dark/30 hover:decoration-green-dark';

/* ------------------------------------------------------------------ content */
const defaultMessage = "Hi Axivy, I'd like to discuss a business solution.";
const byKey = key => packages.find(pkg => pkg.key === key);
const priceOf = key => byKey(key)?.price.replace(/^from /, '');

const faqs = [
  ['How much does it cost?', `Starter is from ${priceOf('starter')}. Growth is from ${priceOf('growth')}. Monthly Care is from ${priceOf('care')} per month. After the free audit you get a fixed price in writing. You pay 50% to start and 50% when we deliver.`],
  ['What is the free audit?', 'We look at how customers contact you today. Then we send you one page with what to fix first. There is no obligation to buy anything.'],
  ['How long does it take?', 'Most Starter projects take 1 to 2 weeks after we have your content. We agree the timeline with you before you pay.'],
  ['Can you work with the tools we already use?', 'Often, yes. In the audit we look at the tools you use now, then tell you what we can connect and what to keep as it is.'],
];

const packageHighlights = {
  starter: ['Mobile-friendly website, 1 to 5 pages', 'WhatsApp button with a ready-written message', 'Every enquiry saved, with an email alert'],
  growth: ['Everything in Starter', 'HubSpot CRM set up for your team', 'Follow-up reminders and a booking form'],
};

/* --------------------------------------------------------------- sections */

function Hero() {
  return <section data-hero aria-labelledby="home-title" className="overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28">
    <div className={`${container} grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14`}>
      <div>
        <h1 id="home-title" className="m-0 max-w-[12ch] font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.025em] [font-variation-settings:'wdth'_88,'opsz'_96]">
          Make sure every customer enquiry gets answered.
        </h1>
        <p className={`${lead} mt-6`}>Simple websites and WhatsApp enquiry systems for small businesses in Qatar. Every message is saved, answered and followed up.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/services#request-audit" className={btnPrimary}>Get a free audit</Link>
          <a href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" className={btnSecondary}>Chat on WhatsApp <External /></a>
        </div>
        <ul className="m-0 mt-7 flex list-none flex-wrap gap-x-5 gap-y-2.5 p-0 sm:mt-8 sm:gap-x-6" aria-label="How we work">
          {['Founder-led', 'Free 1-page audit', 'Fixed price agreed upfront'].map(item => <li key={item} className="flex items-center gap-2.5 font-bold">
            <span className="grid size-6 place-items-center rounded-full bg-lime text-ink"><Check size={14} strokeWidth={3} aria-hidden /></span>{item}
          </li>)}
        </ul>
      </div>
      <HeroSlip />
    </div>
  </section>;
}

function HowItWorks() {
  return <section aria-labelledby="journey-title" className={`${section} bg-white`}>
    <div className={container}>
      <div className="mb-12 grid gap-5 md:grid-cols-2 md:items-end md:gap-12 lg:mb-16">
        <h2 id="journey-title" className={`${h2} max-w-[14ch]`}>One enquiry, five clear steps</h2>
        <p className={lead}>This is the system we set up for you. Nothing is left in a chat.</p>
      </div>
      <Journey />
    </div>
  </section>;
}

function PackageCard({ pkg }) {
  const featured = Boolean(pkg.badge);
  const amount = pkg.price.replace(/^from /, '');
  return <article id={`home-package-${pkg.key}`} className={`relative flex flex-col rounded-[2rem] bg-white p-7 sm:p-9 ${featured ? 'ring-2 ring-lime shadow-[0_24px_60px_var(--shadow-ink)]' : 'ring-1 ring-line'}`}>
    {featured && <span className="absolute -top-3.5 left-7 rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink sm:left-9">{pkg.badge}</span>}
    <p className="m-0 font-bold text-green-dark">{pkg.label}</p>
    <h3 className="m-0 mt-1 font-display text-2xl font-bold tracking-tight">{pkg.name}</h3>
    <p className="m-0 mt-6 font-display text-5xl leading-none font-bold tracking-[-0.03em] [font-variation-settings:'wdth'_88]"><span className="mb-1 block font-sans text-base font-semibold tracking-normal text-muted">from</span>{amount}</p>
    <p className="m-0 mt-2 text-muted">{pkg.cadence}</p>
    <ul className="m-0 mt-7 grid list-none gap-3 p-0">
      {packageHighlights[pkg.key].map(item => <li key={item} className="grid grid-cols-[1.25rem_1fr] gap-3"><Check size={20} className="mt-0.5 text-green-dark" aria-hidden />{item}</li>)}
    </ul>
    <div className="mt-auto pt-9">
      <Link href={`/services${pkg.auditHash}`} className={`${featured ? btnPrimary : btnSecondary} w-full`}>Start with a free audit</Link>
    </div>
  </article>;
}

function Packages() {
  const care = byKey('care');
  return <section aria-labelledby="packages-title" className={section}>
    <div className={container}>
      <div className="mb-12 grid gap-5 md:grid-cols-2 md:items-end md:gap-12 lg:mb-16">
        <h2 id="packages-title" className={`${h2} max-w-[14ch]`}>Simple packages. Fixed prices.</h2>
        <p className={lead}>After the free audit, you get the exact scope and price in writing. You pay 50% to start and 50% on delivery.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">{['starter', 'growth'].map(key => byKey(key) && <PackageCard key={key} pkg={byKey(key)} />)}</div>
      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        {care && <p className="m-0 text-lg"><strong>{care.name}</strong> keeps it all running, from {priceOf('care')} {care.cadence}.</p>}
        <Link href="/services#compare" className={textLink}>Compare packages <ArrowRight size={18} aria-hidden /></Link>
      </div>
    </div>
  </section>;
}

function StorePhone() {
  const products = [['Floor mats', Car], ['LED lights', Lightbulb], ['Car care', SprayCan], ['Seat covers', Sparkles]];
  return <div aria-hidden className="w-full max-w-[16rem] rounded-t-[2rem] border-[6px] border-b-0 border-ink bg-white px-3 pt-3 text-[0.8125rem] shadow-[0_-10px_40px_var(--shadow-ink)]">
    <div className="flex items-center justify-between border-b border-line pb-2.5 font-bold"><span>Gari Qatar</span><Search size={14} /></div>
    <div className="my-2.5 rounded-full bg-paper px-3 py-1.5 text-muted">Search accessories</div>
    <div className="grid grid-cols-2 gap-2 pb-3">{products.map(([name, Icon]) => <div key={name} className="rounded-xl p-1.5 ring-1 ring-line">
      <div className="grid h-16 place-items-center rounded-lg bg-sage text-green-dark"><Icon size={24} strokeWidth={1.6} /></div>
      <b className="mt-1.5 block text-xs">{name}</b>
      <span className="mt-1.5 flex items-center justify-center gap-1 whitespace-nowrap rounded-md bg-green py-1 text-[0.6875rem] font-bold text-ink"><MessageCircle size={11} className="shrink-0" />WhatsApp</span>
    </div>)}</div>
  </div>;
}

function Work() {
  return <section aria-labelledby="work-title" className={`${section} bg-white`}>
    <div className={container}>
      <h2 id="work-title" className={`${h2} mb-12 lg:mb-16`}>What we have built</h2>
      <Link href="/case-studies/gari-qatar" className="group grid overflow-hidden rounded-[2rem] bg-sage ring-1 ring-line transition-shadow hover:ring-green-dark md:grid-cols-2">
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <span className="w-fit rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink">Our own store</span>
          <h3 className="m-0 mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">Gari Qatar</h3>
          <p className="m-0 mt-4 max-w-[30em] text-lg text-ink-soft">Our car accessories store, where we test our systems first. Customers browse products and order on WhatsApp.</p>
          <span className="mt-7 inline-flex items-center gap-1.5 font-bold text-green-dark">See how it works <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
        </div>
        <div className="flex max-h-72 items-start justify-center overflow-hidden px-8 pt-8 md:max-h-none md:items-end md:pt-14"><StorePhone /></div>
      </Link>
      <p className="m-0 mt-8 text-lg text-ink-soft">Two more projects are concepts, and they are labelled that way. <Link href="/case-studies" className={textLink}>See all work</Link></p>
    </div>
  </section>;
}

function FounderAndFaq() {
  return <section aria-label="Founder and questions" className={section}>
    <div className={`${container} grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
      <div>
        <h2 id="founder-title" className={h2}>Who&apos;s behind Axivy</h2>
        <div className="mt-8 flex items-center gap-5">
          <Image src="/images/munir-uddin-mahbub.jpeg" alt="Munir Uddin Mahbub, founder of Axivy" width={1101} height={1448} sizes="96px" className="size-24 rounded-full bg-white object-cover object-top ring-4 ring-lime" />
          <div><p className="m-0 text-lg font-bold">Munir Uddin Mahbub</p><p className="m-0 text-muted">Founder, based in Doha</p></div>
        </div>
        <p className="m-0 mt-6 max-w-[30em] text-lg leading-relaxed text-ink-soft">I&apos;m a full-stack developer. I also run Gari Qatar, a car accessories store, so I know the WhatsApp order and follow-up problems first-hand.</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={whatsappUrl("Hi Munir, I'd like to talk about my business.")} target="_blank" rel="noreferrer" className={textLink}>Message Munir on WhatsApp <External /></a>
          <Link href="/about" className={textLink}>About Axivy</Link>
        </div>
      </div>
      <div>
        <h2 id="faq-title" className={h2}>Questions</h2>
        <div className="mt-8 border-t border-line">
          {faqs.map(([question, answer]) => <details key={question} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">{question}<Plus size={22} className="shrink-0 text-green-dark transition-transform group-open:rotate-45" aria-hidden /></summary>
            <p className="m-0 mb-5 max-w-[40em] text-ink-soft">{answer}</p>
          </details>)}
        </div>
      </div>
    </div>
  </section>;
}

function FinalCta() {
  return <section aria-labelledby="contact-title" className="pb-20 sm:pb-28">
    <div className={container}>
      <div className="grid gap-8 rounded-[2rem] bg-lime px-7 py-12 text-ink sm:px-12 sm:py-16 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 id="contact-title" className={`${h2} max-w-[16ch]`}>Tell us how customers reach you today.</h2>
          <p className="m-0 mt-5 max-w-[32em] text-lg text-ink">We will send you a free one-page audit with what to fix first. No obligation.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Link href="/services#request-audit" className={`${btn} bg-ink text-white hover:bg-ink-soft focus-visible:outline-ink`}>Get a free audit</Link>
          <a href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" className={`${btn} bg-white text-ink ring-1 ring-ink/15 hover:ring-ink focus-visible:outline-ink`}>Chat on WhatsApp <External /></a>
        </div>
      </div>
    </div>
  </section>;
}

export default function Home() {
  return <Layout>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }} />
    <Hero />
    <HowItWorks />
    <Packages />
    <Work />
    <FounderAndFaq />
    <FinalCta />
  </Layout>;
}
