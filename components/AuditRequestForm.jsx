'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { whatsappUrl } from '../data/contact';

const schedulingLink = process.env.NEXT_PUBLIC_SCHEDULING_LINK || null;

const initialFields = {
  name: '',
  business: '',
  whatsapp: '',
  email: '',
  challenge: '',
  website: '',
};

const packageByHash = { '#audit-starter': 'Starter (Enquiry Ready)', '#audit-growth': 'Growth (Enquiry to Booking)', '#audit-care': 'Monthly Care' };

export default function AuditRequestForm({ industry = 'Any other business', packageChoice = false, title }) {
  const [fields, setFields] = useState(initialFields);
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('success');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('Not sure yet');

  useEffect(() => {
    const updatePackage = () => setSelectedPackage(packageByHash[window.location.hash] || 'Not sure yet');
    updatePackage(); window.addEventListener('hashchange', updatePackage);
    return () => window.removeEventListener('hashchange', updatePackage);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, challenge: packageChoice ? `[Package interest: ${selectedPackage}]${fields.challenge ? ` ${fields.challenge}` : ''}` : fields.challenge, industry }),
      });

      let result = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      if (!response.ok) {
        throw new Error(result?.error || 'We could not send your request. Please try again.');
      }

      setStatusType('success');
      setStatus('Your free audit request has been sent. Axivy will review your workflow and get back to you.');
      setIsSubmitted(true);
      // Reset all form inputs
      setFields(initialFields);

      // Return button text back to default after 4 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 4000);
    } catch (error) {
      setStatusType('error');
      setStatus(error.message || 'We could not send your request. Please try again; your details are still here.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(field, value) {
    if (isSubmitted) setIsSubmitted(false);
    setFields(current => ({ ...current, [field]: value }));
  }

  return <section className="band band-white" id="request-audit" aria-labelledby="audit-title">
    <div className="shell audit-layout">
      <div>
        <h2 id="audit-title" className="t-h2">{title || `Get a free audit for your ${industry.toLowerCase()} business`}</h2>
        <p className="t-lead">Share three details. We look at how customers reach you today and send you one page with what to fix first. No obligation, no sales pitch.</p>
        <ul className="check-list">
          <li><Check size={18} aria-hidden />Takes about 2 minutes</li>
          <li><Check size={18} aria-hidden />We reply on WhatsApp</li>
          <li><Check size={18} aria-hidden />Practical advice for your business</li>
        </ul>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label>Your name<input name="name" autoComplete="name" required maxLength={120} value={fields.name} onChange={event => handleChange('name', event.target.value)} /></label>
        <label>Business name<input name="business" autoComplete="organization" required maxLength={160} value={fields.business} onChange={event => handleChange('business', event.target.value)} /></label>
        <label className="span-two">WhatsApp number<input name="whatsapp" type="tel" autoComplete="tel" required maxLength={40} placeholder="So we can send your next steps" value={fields.whatsapp} onChange={event => handleChange('whatsapp', event.target.value)} /></label>
        {packageChoice && <label className="span-two">Which package interests you?<select value={selectedPackage} onChange={event => setSelectedPackage(event.target.value)}><option>Not sure yet</option><option>Starter (Enquiry Ready)</option><option>Growth (Enquiry to Booking)</option><option>Monthly Care</option></select></label>}
        <details className="span-two">
          <summary>Add more details (optional)</summary>
          <div>
            <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} value={fields.email} onChange={event => handleChange('email', event.target.value)} /></label>
            <label>What is slowing you down?<textarea name="challenge" rows={3} maxLength={2000} placeholder="For example: missed follow-ups, bookings or customer messages" value={fields.challenge} onChange={event => handleChange('challenge', event.target.value)} /></label>
          </div>
        </details>
        <input className="hp-field" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={fields.website} onChange={event => handleChange('website', event.target.value)} />
        <button className="btn btn-primary btn-lg span-two" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : isSubmitted ? 'Request sent' : 'Request my free audit'}</button>
        <p className="form-note span-two">We only use your details to reply to this request.</p>
        {status && <p className={`status span-two ${statusType === 'error' ? 'status-error' : ''}`} role="status" aria-live="polite">{status}</p>}
        {isSubmitted && (
          <div className="span-two form-actions">
            {schedulingLink && <a className="btn btn-primary" href={schedulingLink} target="_blank" rel="noreferrer">Book a call <span aria-hidden>↗</span></a>}
            <a className="btn btn-secondary" href={whatsappUrl(`Hi Axivy, I just requested a free audit for my ${industry} business — let's find a time to talk.`)} target="_blank" rel="noreferrer">Message us on WhatsApp <span aria-hidden>↗</span></a>
          </div>
        )}
      </form>
    </div>
  </section>;
}
