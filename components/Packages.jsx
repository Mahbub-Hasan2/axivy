import Link from 'next/link';
import { addOns, packageFaqs, packages } from '../data/packages';
import { whatsappUrl } from '../data/contact';
import { Check, CircleDollarSign, HandCoins, Landmark, Plus } from 'lucide-react';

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

export function PackageComparison() {
  const rows = [['Website (1 to 5 pages)', 1, 1, 0], ['WhatsApp button with a ready-written message', 1, 1, 0], ['Enquiries saved to a Google Sheet', 1, 1, 0], ['Email alert for every enquiry', 1, 1, 0], ['Basic SEO and Search Console setup', 1, 1, 0], ['HubSpot CRM setup', 0, 1, 0], ['Follow-up reminders', 0, 1, 0], ['Booking or appointment form', 0, 1, 0], ['Monthly summary or report', 0, 1, 1], ['Updates, upkeep and support', 0, 0, 1]];
  return <div className="table-wrap"><table>
    <caption className="sr-only">What each package includes</caption>
    <thead><tr><th scope="col">Included</th>{packages.map(pkg => <th scope="col" key={pkg.key}>{pkg.name}<small>{pkg.price}</small></th>)}</tr></thead>
    <tbody>{rows.map(([feature, ...marks]) => <tr key={feature}><th scope="row">{feature}</th>{marks.map((mark, index) => <td key={`${feature}-${index}`}>{mark ? <span className="mark-yes"><Check size={16} strokeWidth={3} aria-hidden /><span className="sr-only">Included</span></span> : <span className="mark-no"><span aria-hidden>–</span><span className="sr-only">Not included</span></span>}</td>)}</tr>)}</tbody>
  </table></div>;
}

export function AddOns() {
  return <div className="card-grid">{addOns.map(item => <article className="card" key={item.name}>
    <h3 className="t-h3">{item.name}</h3>
    <p className="pkg-price" style={{ fontSize: '1.75rem' }}><small>{splitPrice(item.price)[0]}</small>{splitPrice(item.price)[1]}</p>
    <p className="mt-4"><strong>The problem:</strong> {item.problem}</p>
    <p>{item.copy}</p>
  </article>)}</div>;
}

export function PackageFaq() {
  return <div className="faq">{packageFaqs.map(([q, a]) => <details key={q}><summary>{q}<Plus size={22} aria-hidden /></summary><p>{a}</p></details>)}</div>;
}

export function NotSureBlock() {
  return <div className="callout">
    <h2 className="t-h2">Not sure which one fits?</h2>
    <p className="t-lead">Tell us how enquiries reach you today. We will recommend the smallest package that solves your problem, and tell you honestly if you do not need one yet. The audit is free.</p>
    <div className="cta-row"><Link className="btn btn-primary btn-lg" href="/services#request-audit">Get a free audit</Link><a className="btn btn-secondary btn-lg" href={whatsappUrl("Hi Axivy, I'd like to ask which package fits my business.")} target="_blank" rel="noreferrer">Ask on WhatsApp <span aria-hidden>↗</span></a></div>
  </div>;
}

export const packageSteps = [['Free audit', 'We look at how enquiries reach you and tell you what to fix first.'], ['Proposal', 'You get a clear one-page proposal with a fixed price.'], ['Build', 'We build it, typically within 1 to 2 weeks of getting your content.'], ['Handover and support', 'We walk you through it and stay available for questions.']];
