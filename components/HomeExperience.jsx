import { CalendarCheck, Check, MessageCircle, Send } from 'lucide-react';

/**
 * Hero visual: one WhatsApp message becomes a saved enquiry slip.
 * Pure CSS motion (see .bubble / .slip / .stamp in globals.css); static with reduced motion.
 */
export function HeroSlip() {
  return <figure className="slip-stage" aria-label="Example: a WhatsApp message from a customer is saved as an enquiry, answered and booked.">
    <span className="example-tag">Example</span>
    <div className="bubble">
      <span className="bubble-from"><MessageCircle size={16} aria-hidden /> Customer on WhatsApp</span>
      Hi, my car AC is not cold. Can I bring it tomorrow morning?
      <span className="bubble-meta"><span>Workshop number</span><span>8:42 pm</span></span>
    </div>
    <div className="slip">
      <div className="slip-head"><p className="slip-title">New enquiry saved</p><span className="slip-source">from WhatsApp</span></div>
      <dl className="slip-fields">
        <dt>Customer</dt><dd>Ahmed</dd>
        <dt>Needs</dt><dd>AC check</dd>
        <dt>Car</dt><dd>Land Cruiser</dd>
        <dt>Reply by</dt><dd>Tonight</dd>
      </dl>
      <ol className="stamps" aria-label="Status">
        <li className="stamp"><Check aria-hidden />Saved</li>
        <li className="stamp"><Send aria-hidden />Replied</li>
        <li className="stamp stamp-final"><CalendarCheck aria-hidden />Booked<small>Tomorrow 9:00</small></li>
      </ol>
    </div>
  </figure>;
}

const journeySteps = [
  ['A customer asks', 'They message you on your website, WhatsApp or Instagram.', 'Website or WhatsApp'],
  ['It is saved', 'Their name, phone and request go into one list. Nothing is lost in a chat.', 'Google Sheet or CRM'],
  ['You get an alert', 'You or your team know about it right away, even when busy.', 'Email alert'],
  ['You reply on WhatsApp', 'Start with a ready-written reply, then add the details they need.', 'WhatsApp'],
  ['The booking is confirmed', 'The visit is recorded, with a reminder so no one forgets to follow up.', 'CRM and reminders'],
];

/** All five steps of one enquiry, visible at once. */
export function Journey() {
  return <ol className="journey">
    {journeySteps.map(([title, copy, where], index) => <li key={title} className="journey-step">
      <span className="journey-dot" aria-hidden>{index + 1}</span>
      <div>
        <h3 className="t-h3"><span className="sr-only">Step {index + 1}: </span>{title}</h3>
        <p>{copy}</p>
        <span className="journey-where">{where}</span>
      </div>
    </li>)}
  </ol>;
}
