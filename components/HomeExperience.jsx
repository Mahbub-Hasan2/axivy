import { CalendarCheck, Check, MessageCircle, Send } from 'lucide-react';

/**
 * Homepage visuals, styled with Tailwind utilities only.
 * Motion uses the animate-* tokens defined in @theme (globals.css) and is off with reduced motion.
 */

const stamp = 'grid justify-items-center gap-1 rounded-xl border-2 px-1 py-2.5 text-center text-sm font-bold motion-safe:animate-stamp';

export function HeroSlip() {
  return <figure className="relative mx-auto grid w-full max-w-[26rem] gap-4" aria-label="Example: a WhatsApp message from a customer is saved as an enquiry, answered and booked.">
    <span className="absolute -top-3 right-0 z-10 rounded-full bg-ink px-3 py-1 text-[0.8125rem] font-bold text-white">Example</span>

    <div className="max-w-[88%] justify-self-start rounded-[1.25rem] rounded-bl-md bg-white px-4 pt-3.5 pb-2.5 text-base leading-snug shadow-[0_1px_0_var(--line),0_14px_34px_var(--shadow-ink)] motion-safe:animate-arrive">
      <span className="mb-1 flex items-center gap-1.5 text-sm font-bold text-green-dark"><MessageCircle size={16} aria-hidden /> Customer on WhatsApp</span>
      Hi, my car AC is not cold. Can I bring it tomorrow morning?
      <span className="mt-1.5 flex justify-between gap-4 text-[0.8125rem] text-muted"><span>Workshop number</span><span>8:42 pm</span></span>
    </div>

    <div className="rounded-3xl bg-white p-5 ring-1 ring-line shadow-[0_24px_60px_var(--shadow-ink)] motion-safe:animate-print sm:p-6">
      <div className="flex items-baseline justify-between gap-4 border-b-2 border-dashed border-line pb-3">
        <p className="m-0 font-display text-xl font-bold tracking-tight">New enquiry saved</p>
        <span className="text-sm text-muted">from WhatsApp</span>
      </div>
      <dl className="my-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[0.9688rem]">
        <dt className="text-muted">Customer</dt><dd className="m-0 font-bold">Ahmed</dd>
        <dt className="text-muted">Needs</dt><dd className="m-0 font-bold">AC check</dd>
        <dt className="text-muted">Reply by</dt><dd className="m-0 font-bold">Tonight</dd>
      </dl>
      <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0" aria-label="Status">
        <li className={`${stamp} border-green-dark text-green-dark [animation-delay:1.6s]`}><Check size={18} aria-hidden />Saved</li>
        <li className={`${stamp} border-green-dark text-green-dark [animation-delay:2s]`}><Send size={18} aria-hidden />Replied</li>
        <li className={`${stamp} border-lime bg-lime text-ink [animation-delay:2.4s]`}><CalendarCheck size={18} aria-hidden />Booked<small className="text-xs font-semibold">Tomorrow 9:00</small></li>
      </ol>
    </div>
  </figure>;
}

const journeySteps = [
  ['A customer asks', 'On your website, WhatsApp or Instagram.'],
  ['It is saved', 'Name, phone and request go into one list.'],
  ['You get an alert', 'You know about it right away.'],
  ['You reply on WhatsApp', 'Start from a ready-written reply.'],
  ['It is booked', 'With a reminder, so no one forgets.'],
];

/** All five steps of one enquiry, visible at once. */
export function Journey() {
  return <ol className="m-0 grid list-none gap-0 p-0 lg:grid-cols-5 lg:gap-6">
    {journeySteps.map(([title, copy], index) => {
      const last = index === journeySteps.length - 1;
      return <li key={title} className="relative grid grid-cols-[2.75rem_1fr] gap-4 pb-7 last:pb-0 lg:grid-cols-1 lg:gap-4 lg:pb-0">
        {!last && <span aria-hidden className="absolute top-11 bottom-0 left-[1.375rem] w-0.5 -translate-x-1/2 bg-line-strong lg:top-[1.375rem] lg:bottom-auto lg:left-11 lg:h-0.5 lg:w-[calc(100%-1.25rem)] lg:translate-x-0" />}
        <span aria-hidden className={`relative grid size-11 place-items-center rounded-full border-2 font-display text-lg font-bold ${last ? 'border-lime bg-lime text-ink' : 'border-green-dark bg-white text-green-dark'}`}>{index + 1}</span>
        <div>
          <h3 className="m-0 mt-2 font-display text-xl font-bold tracking-tight lg:mt-0"><span className="sr-only">Step {index + 1}: </span>{title}</h3>
          <p className="m-0 mt-1 text-muted">{copy}</p>
        </div>
      </li>;
    })}
  </ol>;
}
