'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { whatsappUrl } from '../data/contact';

const defaultEnquiry = 'Hi, I would like to know more about your services.';
const steps = [
  ['Enquiry received', 'Your sample message is ready for the next step.'],
  ['Saved in a sample sheet', 'A sample row is shown below.'],
  ['Team alert', 'A mock notification is ready for the team.'],
  ['Follow-up reminder', 'A sample reminder is scheduled for tomorrow.'],
];

export default function InteractiveDemo() {
  const [enquiry, setEnquiry] = useState(defaultEnquiry);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!running || step >= steps.length) return undefined;
    const timeout = window.setTimeout(() => setStep(current => current + 1), reducedMotion ? 0 : 650);
    return () => window.clearTimeout(timeout);
  }, [running, step, reducedMotion]);

  const sendSample = event => {
    event.preventDefault();
    setStep(0);
    setRunning(true);
  };

  const reset = () => {
    setEnquiry(defaultEnquiry);
    setStep(0);
    setRunning(false);
  };

  return <>
    <section className="inner-hero" data-hero><div className="shell">
      <span className="label label-concept mb-4">Example</span>
      <h1 className="t-h1 m-0 max-w-[16ch]">See how an enquiry system works</h1>
      <p className="t-lead measure mt-5 mb-0">Type a sample enquiry and watch it move through a simple follow-up system.</p>
    </div></section>
    <section className="band band-white"><div className="shell demo-grid">
      <div>
        <p className="status" role="note">This is an example. Nothing you type is sent or stored.</p>
        <form className="form mt-6" onSubmit={sendSample}>
          <label className="span-two" htmlFor="sample-enquiry">Sample enquiry
            <textarea id="sample-enquiry" value={enquiry} onChange={event => setEnquiry(event.target.value)} rows={4} />
          </label>
          <div className="span-two form-actions"><button className="btn btn-primary btn-lg" type="submit" disabled={!enquiry.trim() || running}>Send sample enquiry</button><button className="btn btn-secondary btn-lg" type="button" onClick={reset}>Reset</button></div>
        </form>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="sr-only">{step ? `${steps[Math.min(step, steps.length) - 1][0]}.` : 'Enter a sample enquiry to begin.'}</p>
        <ol className="demo-steps" aria-label="Sample enquiry timeline">
          {steps.map(([title, detail], index) => {
            const visible = step > index;
            return <li key={title} className={visible ? 'is-done' : ''}>
              <span className="journey-dot" aria-hidden>{visible ? <Check size={18} strokeWidth={3} /> : index + 1}</span>
              <div><h2 className="t-h3">{title}</h2><p>{detail}</p>
                {visible && index === 1 && <div className="table-wrap mt-3"><table style={{ minWidth: '18rem' }}><thead><tr><th scope="col">Name</th><th scope="col">Enquiry</th><th scope="col">Status</th></tr></thead><tbody><tr><td style={{ textAlign: 'left' }}>Sample customer</td><td style={{ textAlign: 'left' }}>{enquiry}</td><td>New</td></tr></tbody></table></div>}
                {visible && index === 2 && <p className="demo-note"><strong>New enquiry</strong><br />Sample customer needs a reply.</p>}
                {visible && index === 3 && <p className="demo-note"><strong>Tomorrow</strong><br />Follow up with Sample customer.</p>}
              </div>
            </li>;
          })}
        </ol>
      </div>
    </div></section>
    <section className="band band-sage"><div className="shell final-cta">
      <div><h2 className="t-h2 m-0 max-w-[18ch]">Want this for your business?</h2><p className="t-lead measure mt-5 mb-0">We set up a real version around how you work. Start with a free audit.</p></div>
      <div className="cta-row"><Link className="btn btn-primary btn-lg" href="/services#request-audit">Get a free audit</Link><a className="btn btn-secondary btn-lg" href={whatsappUrl("Hi Axivy, I'd like to discuss a business solution.")} target="_blank" rel="noreferrer">Chat on WhatsApp <span aria-hidden>↗</span></a></div>
    </div></section>
  </>;
}
