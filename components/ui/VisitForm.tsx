'use client';
import { AnimatePresence, m } from 'framer-motion';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { liveProjects } from '@/data/projects';
import { site, whatsappLink } from '@/data/site';
import { asset } from '@/lib/asset';
import { track } from '@/lib/track';
import { scrollTo } from '../motion/SmoothScroll';

type Errors = Partial<Record<'name' | 'phone' | 'date' | 'consent', string>>;
const localDate = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Books a free site visit. If the form cannot be delivered, the same details open in WhatsApp. */
export default function VisitForm({ project = '' }: { project?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [pick, setPick] = useState(project), [today, setToday] = useState('');
  const [chat, setChat] = useState('');
  const form = useRef<HTMLFormElement>(null);
  // What was typed comes back if the visitor returns to the form.
  const kept = useRef<Record<string, string>>({});
  // The answer is shorter than the form, so it is brought to the middle of the screen as soon as it appears.
  const note = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    requestAnimationFrame(() => scrollTo(el.getBoundingClientRect().top + scrollY - Math.max(90, (innerHeight - el.offsetHeight) / 2)));
  }, []);

  useEffect(() => {
    setToday(localDate());
    const asked = new URLSearchParams(location.search).get('project');
    if (asked && liveProjects.some((p) => p.slug === asked)) setPick(asked);
    const on = (e: Event) => setPick((e as CustomEvent<string>).detail);
    window.addEventListener('visit-project', on);
    return () => window.removeEventListener('visit-project', on);
  }, []);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const f = new FormData(form.current!);
    const v = { name: String(f.get('name') ?? '').trim(), phone: String(f.get('phone') ?? '').trim(), project: String(f.get('project') ?? ''), date: String(f.get('date') ?? ''), message: String(f.get('message') ?? '').trim(), website: String(f.get('website') ?? ''), consent: f.get('consent') === 'on' };
    const digits = v.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    const bad: Errors = {};
    if (v.name.length < 2) bad.name = 'Enter your name.';
    if (!/^[6-9]\d{9}$/.test(digits)) bad.phone = 'Enter a 10-digit mobile number.';
    if (v.date && v.date < localDate()) bad.date = 'Choose today or a later date.';
    if (!v.consent) bad.consent = 'Tick this box so that we can call you.';
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) { form.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }

    const chosen = liveProjects.find((p) => p.slug === v.project);
    const name = chosen ? `${chosen.name}, ${chosen.area}` : 'Not decided yet';
    setChat(whatsappLink([`Hello Bhumesh Realtors, I would like to book a free site visit.`, `Name: ${v.name}`, `Phone: ${digits}`, `Project: ${name}`, v.date && `Preferred date: ${v.date}`, v.message && `Message: ${v.message}`].filter(Boolean).join('\n')));
    kept.current = { name: v.name, phone: v.phone, date: v.date, message: v.message };
    setState('sending');
    try {
      const res = await fetch(asset('/api/visit'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, phone: digits, projectName: name }) });
      const body = res.ok ? await res.json().catch(() => null) : null;
      if (!body?.ok) throw new Error();
      track('form', v.project || 'no project');
      setState('done');
    } catch { setState('failed'); }
  };
  const err = (k: keyof Errors) => errors[k] && <em id={`visit-${k}-e`}>{errors[k]}</em>;
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `visit-${k}-e` : undefined });

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state === 'done' ? (
        <m.div key="done" ref={note} tabIndex={-1} role="status" className="border-y border-navy/20 py-10 outline-none" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <svg viewBox="0 0 48 48" aria-hidden="true" className="mb-4 h-12 w-12 fill-none stroke-terracotta-deep stroke-[2.5]"><path d="M9 25l10 10L39 13" /></svg>
          <p className="font-display text-h3 text-navy">Thank you. Our team will call you to confirm the time.</p>
        </m.div>
      ) : state === 'failed' ? (
        <m.div key="failed" ref={note} tabIndex={-1} role="alert" className="border-y border-navy/20 py-10 outline-none" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <p><b>The form could not be sent from here.</b> Send the same details on WhatsApp, or call {site.phones[0].label}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn btn-main" href={chat} target="_blank" rel="noopener" onClick={() => track('whatsapp', 'form')}>Send on WhatsApp</a>
            <button type="button" className="btn btn-line" onClick={() => setState('idle')}>Back to the form</button>
          </div>
        </m.div>
      ) : (
        <m.form key="form" ref={form} noValidate onSubmit={send} className="grid gap-x-6 gap-y-5 sm:grid-cols-2" exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <label htmlFor="visit-name" className="field"><span>Name</span><input id="visit-name" className="control" name="name" autoComplete="name" defaultValue={kept.current.name} required {...aria('name')} />{err('name')}</label>
          <label htmlFor="visit-phone" className="field"><span>Phone</span><input id="visit-phone" className="control" name="phone" type="tel" inputMode="tel" autoComplete="tel" defaultValue={kept.current.phone} required {...aria('phone')} />{err('phone')}</label>
          <label htmlFor="visit-project" className="field"><span>Project</span>
            <select id="visit-project" className="control" name="project" value={pick} onChange={(e) => setPick(e.target.value)}><option value="">Not decided yet</option>{liveProjects.map((p) => <option key={p.slug} value={p.slug}>{p.name}, {p.area}</option>)}</select>
          </label>
          <label htmlFor="visit-date" className="field"><span>Preferred date</span><input id="visit-date" className="control" name="date" type="date" defaultValue={kept.current.date} min={today || undefined} {...aria('date')} />{err('date')}</label>
          <label htmlFor="visit-message" className="field sm:col-span-2"><span>Message</span><textarea id="visit-message" className="control" name="message" rows={3} defaultValue={kept.current.message} /></label>
          <input className="absolute -left-[9999px] h-px w-px opacity-0" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="field sm:col-span-2"><label htmlFor="visit-consent" className="tick"><input id="visit-consent" name="consent" type="checkbox" required {...aria('consent')} /><span>I agree that Bhumesh Realtors may contact me about my visit. <Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link></span></label>{err('consent')}</div>
          <button type="submit" className="btn btn-main sm:col-span-2 sm:justify-self-start disabled:opacity-70" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Book my free visit'}</button>
        </m.form>
      )}
    </AnimatePresence>
  );
}
