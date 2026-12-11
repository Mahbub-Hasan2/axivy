'use client';

import { useEffect, useState } from 'react';

const links = [['packages', 'Packages'], ['compare', 'Compare'], ['addons', 'Add-ons'], ['inside', 'Services'], ['how-it-works', 'How it works'], ['faq', 'Questions'], ['request-audit', 'Free audit']];

export default function ServicesInPageNav() {
  const [active, setActive] = useState('packages');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-140px 0px -65% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <nav className="inpage-nav" aria-label="On this page"><div className="shell">
    {links.map(([id, label]) => <a href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'location' : undefined} key={id}>{label}</a>)}
  </div></nav>;
}
