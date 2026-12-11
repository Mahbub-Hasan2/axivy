import Link from 'next/link';
import { addOns, packageFaqs, packages } from '../data/packages';
import { whatsappUrl } from '../data/contact';
import { Check, CircleDollarSign, HandCoins, Landmark } from 'lucide-react';

/** "from QAR 2,500" -> ['from', 'QAR 2,500']. Presentation only; the number comes straight from data/packages.js. */
function splitPrice(price) {
  const match = /^(from)\s+(.*)$/i.exec(price);
  return match ? [match[1], match[2]] : ['', price];
}

function PackageCard({ pkg, compact }) {
  const [prefix, amount] = splitPrice(pkg.price);
  const shown = pkg.includes.slice(0, compact ? 3 : 6);
  const rest = pkg.includes.slice(shown.length);
  return <article id={`package-${pkg.key}`} className={`pkg ${pkg.badge ? 'pkg-featured' : ''}`}>
    {pkg.badge && <span className="pkg-badge">{pkg.badge}</span>}
    <p className="pkg-level">{pkg.label}</p>
    <h3 className="pkg-name t-h3">{pkg.name}</h3>
    <p className="pkg-price"><small>{prefix}</small>{amount}</p>
    <p className="pkg-cadence">{pkg.cadence}</p>
    <p className="pkg-tagline">{pkg.tagline}</p>
    {!compact && <p className="pkg-best"><strong>Best for:</strong> {pkg.bestFor}</p>}
    <ul className="check-list">{shown.map(item => <li key={item}><Check size={18} aria-hidden />{item}</li>)}</ul>
    {rest.length > 0 && <details><summary>See everything included ({pkg.includes.length})</summary><ul className="check-list">{rest.map(item => <li key={item}><Check size={18} aria-hidden />{item}</li>)}</ul></details>}
    <div className="pkg-actions">
      <Link className={`btn ${pkg.badge ? 'btn-primary' : 'btn-secondary'}`} href={`/services${pkg.auditHash}`}>{pkg.button}</Link>
      <a className="text-link" href={whatsappUrl(pkg.whatsappMessage)} target="_blank" rel="noreferrer">Ask about it on WhatsApp <span aria-hidden>↗</span></a>
    </div>
  </article>;
}

function CareStrip({ pkg }) {
  const [prefix, amount] = splitPrice(pkg.price);
  return <article id={`package-${pkg.key}`} className="care-strip">
    <div><p className="pkg-level">After launch</p><h3 className="t-h3" style={{ margin: '.2rem 0 0' }}>{pkg.name}</h3></div>
    <div><p className="care-price">{prefix} {amount} <small>{pkg.cadence}</small></p><p style={{ margin: '.5rem 0 0' }}>{pkg.tagline}</p></div>
    <Link className="btn btn-secondary" href={`/services${pkg.auditHash}`}>{pkg.button}</Link>
  </article>;
}

export function PackageCards({ compact = false }) {
  const care = packages.find(pkg => pkg.key === 'care');
  return <div>
    <div className="pkg-grid">{packages.filter(pkg => pkg.key !== 'care').map(pkg => <PackageCard key={pkg.key} pkg={pkg} compact={compact} />)}</div>
    {care && <CareStrip pkg={care} />}
  </div>;
}

export function PricingNotes() {
  const notes = [[CircleDollarSign, 'You get a fixed price in writing before we start.'], [HandCoins, 'You pay 50% to start and 50% when we deliver.'], [Landmark, 'Domain, hosting and any paid software are paid by you, directly to those providers.']];
  return <ul className="notes">{notes.map(([Icon, text]) => <li key={text}><Icon size={20} aria-hidden /><span>{text}</span></li>)}</ul>;
}

export function PackageComparison() { const rows = [['Website (1 to 5 pages)', '✓','✓','–'], ['WhatsApp button with ready-written message','✓','✓','–'], ['Enquiries saved to Google Sheet','✓','✓','–'], ['Email alert for every enquiry','✓','✓','–'], ['Basic SEO and Search Console setup','✓','✓','–'], ['HubSpot CRM setup','–','✓','–'], ['Follow-up reminders','–','✓','–'], ['Booking or appointment form','–','✓','–'], ['Monthly summary or report','–','✓','✓'], ['Updates, upkeep and support','–','–','✓']]; return <div className="package-comparison overflow-x-auto"><table className="w-full min-w-[640px] border-collapse text-left text-sm"><caption className="sr-only">Package comparison</caption><thead><tr className="border-b border-[var(--line)]"><th scope="col" className="p-3">Included</th>{packages.map(pkg => <th scope="col" className="p-3" key={pkg.key}>{pkg.name}<span className="block font-normal text-[var(--muted)]">{pkg.price}</span></th>)}</tr></thead><tbody>{rows.map(([feature, ...marks]) => <tr className="border-b border-[var(--line)]" key={feature}><th scope="row" className="p-3 font-medium">{feature}</th>{marks.map((mark, index) => <td key={`${feature}-${index}`} className="p-3 text-center" aria-label={mark === '✓' ? 'Included' : 'Not included'}>{mark}</td>)}</tr>)}</tbody></table></div>; }

export function AddOns() { return <div className="grid gap-4 md:grid-cols-2">{addOns.map(item => <article className="rounded-2xl border border-[var(--line)] bg-white p-6" key={item.name}><p className="text-sm font-bold text-[var(--brand-green-dark)]">{item.price}</p><h3 className="mt-2 text-xl font-semibold">{item.name}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]"><strong className="text-[var(--ink)]">Problem:</strong> {item.problem}</p><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{item.copy}</p></article>)}</div>; }

export function PackageFaq() { return <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">{packageFaqs.map(([q, a]) => <details className="group py-5" key={q}><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden"><span>{q}</span><span aria-hidden className="text-xl text-[var(--brand-green-dark)] group-open:rotate-45">+</span></summary><p className="pt-3 text-sm leading-7 text-[var(--muted)]">{a}</p></details>)}</div>; }

export function NotSureBlock() { return <section className="rounded-2xl bg-[var(--dark)] p-7 text-white"><h2 className="text-2xl font-semibold">Not sure which one fits?</h2><p className="mt-3 max-w-3xl leading-7 text-white/80">Tell us how enquiries reach you today. We will recommend the smallest package that solves your problem, and tell you honestly if you do not need one yet. The audit is free, with no obligation.</p><div className="mt-5 flex flex-wrap gap-3"><Link className="btn btn-primary" href="/services#request-audit">Get my free audit</Link><a className="btn btn-secondary" href={whatsappUrl("Hi Axivy, I'd like to ask which package fits my business.")} target="_blank" rel="noreferrer">Ask on WhatsApp</a></div></section>; }

export const packageSteps = [['Free audit', 'We review how enquiries reach you and suggest what to fix first.'], ['Proposal', 'You get a clear one-page proposal with a fixed price.'], ['Build', 'We build it, typically within 1 to 2 weeks of receiving your content.'], ['Handover and support', 'We walk you through it and stay available for questions.']];
