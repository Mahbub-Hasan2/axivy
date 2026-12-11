import Link from 'next/link';
import { Car, Lightbulb, MessageCircle, Search, Sparkles, SprayCan } from 'lucide-react';

/* Small, decorative screen mockups for the Work cards. All aria-hidden: the card text says what each project is. */

export function StoreMock() {
  const products = [['Floor mats', Car], ['LED lights', Lightbulb], ['Car care', SprayCan], ['Seat covers', Sparkles]];
  return <div className="mock mock-phone" aria-hidden>
    <div className="mock-bar"><span>Gari Qatar</span><Search size={14} /></div>
    <div className="mock-search">Search accessories</div>
    <div className="mock-products">{products.map(([name, Icon]) => <div key={name} className="mock-product"><div className="mock-product-img"><Icon size={24} strokeWidth={1.6} /></div><b>{name}</b><span className="mock-wa"><MessageCircle size={11} /> Order on WhatsApp</span></div>)}</div>
  </div>;
}

export function SiteMock() {
  return <div className="mock" aria-hidden>
    <div className="mock-bar"><span>Sahara</span><span className="mock-quiet">Contact</span></div>
    <div className="mock-site-hero"><b>Clear services. One easy way to ask.</b><span>Send an enquiry</span></div>
    <div className="mock-site-row"><i /><i /><i /></div>
  </div>;
}

function Board({ title, columns }) {
  return <div className="mock" aria-hidden>
    <div className="mock-bar"><span>{title}</span><span className="mock-quiet">Today</span></div>
    <div className="mock-board">{columns.map(([name, jobs], index) => <div key={name} className="mock-col"><b>{name}</b>{jobs.map(job => <span key={job} className={`mock-job ${index === columns.length - 1 ? 'is-ready' : ''}`}>{job}</span>)}</div>)}</div>
  </div>;
}

export function WorkshopMock() {
  return <Board title="Workshop jobs" columns={[['New', ['Camry: AC check', 'Patrol: brakes']], ['In the bay', ['Prado: service']], ['Ready', ['Accent: tyres']]]} />;
}

export function RestaurantMock() {
  return <Board title="Orders" columns={[['New', ['Table 4: 2 items', 'Pickup: 1 item']], ['Kitchen', ['Delivery: 3 items']], ['Done', ['Table 2: paid']]]} />;
}

export const workVisuals = { 'gari-qatar': StoreMock, sahara: SiteMock, 'auto-workshop-system': WorkshopMock, 'restaurant-management-system': RestaurantMock };

/** Honest label for a case: our own store, or a concept. */
export function caseLabel(slug, status) {
  if (slug === 'gari-qatar') return { text: 'Our own store', own: true };
  return { text: /concept/i.test(status) ? 'Concept' : status, own: false };
}

/** A Work card: the whole card is one link. Used on the homepage and on /case-studies. */
export function WorkCard({ slug, status, title, copy, more, feature = false, headingLevel = 3 }) {
  const Visual = workVisuals[slug];
  const label = caseLabel(slug, status);
  const Heading = `h${headingLevel}`;
  return <Link href={`/case-studies/${slug}`} className={`work-card ${feature ? 'work-feature' : ''}`}>
    <div className="work-visual"><span className={`label ${label.own ? 'label-own' : 'label-concept'}`}>{label.text}</span>{Visual && <Visual />}</div>
    <div className="work-body"><Heading className="t-h3">{title}</Heading><p>{copy}</p><span className="more">{more || (label.own ? 'See how it works' : 'See the concept')}</span></div>
  </Link>;
}
