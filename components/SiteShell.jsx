'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AXIVY_LOCATION, AXIVY_PHONE, whatsappUrl } from '../data/contact';

const nav = [['Services', '/services'], ['Solutions', '/solutions'], ['Work', '/case-studies'], ['Process', '/process'], ['About', '/about'], ['Insights', '/insights']];
const defaultMessage = "Hi Axivy, I'd like to discuss a business solution.";

/** Marks a link that leaves the site. Use only on external links. */
export function External() {
  return <span aria-hidden>↗</span>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = event => { if (event.key === 'Escape') setOpen(false); };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const current = href => (pathname === href || pathname?.startsWith(`${href}/`) ? 'page' : undefined);

  return <header className="site-header">
    <div className="shell header-inner">
      <Link href="/" className="brand-logo" aria-label="Axivy home">
        <Image src="/images/axivy-logo-transparent.png" alt="Axivy" width={1774} height={888} sizes="152px" priority />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <Link href={href} key={href} aria-current={current(href)}>{label}</Link>)}</nav>
      <Link href="/services#request-audit" className="btn btn-primary header-cta">Get a free audit</Link>
      <button className="mobile-menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}</button>
    </div>
    {open && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
      {nav.map(([label, href]) => <Link href={href} key={href} aria-current={current(href)}>{label}</Link>)}
      <Link href="/contact">Contact</Link>
      <Link href="/services#request-audit" className="btn btn-primary btn-lg">Get a free audit</Link>
      <a href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" className="btn btn-secondary btn-lg">Chat on WhatsApp <External /></a>
    </nav>}
  </header>;
}

export function Footer() {
  return <footer className="site-footer on-dark"><div className="shell">
    <div className="footer-grid">
      <div>
        <Link href="/" className="footer-brand" aria-label="Axivy home"><Image src="/favicon.png" alt="" width={48} height={48} sizes="48px" /></Link>
        <p className="footer-tagline">Websites and WhatsApp enquiry systems for small businesses in Qatar.</p>
        <p className="footer-detail">{AXIVY_LOCATION}</p>
        <p className="footer-detail">WhatsApp: {AXIVY_PHONE}</p>
        <a className="btn btn-primary footer-action" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer">Chat on WhatsApp <External /></a>
      </div>
      <div><h2 className="footer-heading">Explore</h2><nav className="footer-links" aria-label="Footer navigation">
        {[['Services', '/services'], ['Solutions', '/solutions'], ['Work', '/case-studies'], ['Live demo', '/demo'], ['Process', '/process'], ['About', '/about'], ['Insights', '/insights'], ['Contact', '/contact']].map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
      </nav></div>
      <div><h2 className="footer-heading">Guides</h2><nav className="footer-links" aria-label="Guides">
        {[['Small business websites', '/website-for-small-business-qatar'], ['WhatsApp enquiries', '/whatsapp-enquiry-system-qatar'], ['CRM for small business', '/crm-for-small-business-qatar'], ['Website cost in Qatar', '/website-cost-qatar'], ['Business automation', '/business-automation-qatar']].map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
      </nav></div>
      <div><h2 className="footer-heading">Based in Doha</h2><p className="footer-tagline">We work with businesses across Qatar, in person or remotely.</p><a className="footer-social-link" href="https://www.linkedin.com/company/axivy" target="_blank" rel="noopener noreferrer">Axivy on LinkedIn&nbsp;<External /></a><nav className="footer-legal" aria-label="Legal links"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Axivy. All rights reserved.</span><span>{AXIVY_LOCATION}</span></div>
  </div></footer>;
}

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('[data-hero], .page-hero');
    if (!hero) { setVisible(true); return undefined; }
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return visible ? <a className="whatsapp-float" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" aria-label="Chat with Axivy on WhatsApp (opens WhatsApp)"><MessageCircle size={22} strokeWidth={2} aria-hidden /><span>WhatsApp</span></a> : null;
}

export function MobileStickyBar() {
  return <nav className="mobile-sticky-bar" aria-label="Quick actions">
    <Link href="/services#request-audit" className="btn btn-primary">Free audit</Link>
    <a href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" className="btn btn-secondary">WhatsApp <External /></a>
  </nav>;
}

export function Layout({ children }) {
  return <>
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
    <WhatsAppFloat />
    <MobileStickyBar />
  </>;
}
