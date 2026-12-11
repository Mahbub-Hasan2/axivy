'use client';

import { useState } from 'react';

const choices = [
  ['starter', 'I have no website yet, or only Instagram', 'Starter'],
  ['growth', 'Enquiries and follow-ups get missed', 'Growth'],
  ['care', 'I am set up and want it looked after', 'Monthly Care'],
];

/** Buttons that jump to a package and pre-select it in the audit form (via the #audit-* hash). */
export default function ServicesChooser() {
  const [active, setActive] = useState(null);
  const select = key => {
    setActive(key);
    document.getElementById(`package-${key}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    window.history.replaceState(null, '', `#audit-${key}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };
  return <div role="group" aria-label="Choose a starting point" className="chooser">
    {choices.map(([key, problem, label]) => <button type="button" key={key} aria-pressed={active === key} onClick={() => select(key)}><span>{problem}</span><strong>{label}</strong></button>)}
  </div>;
}
