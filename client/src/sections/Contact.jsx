import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Loader2, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import Reveal from '../components/Reveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { serviceOptions } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { waLink } from '../lib/whatsapp';
import { submitInquiry } from '../lib/api';

const empty = { name: '', email: '', service: '', message: '', website: '' }; // `website` = honeypot
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.service) e.service = 'Please choose a service.';
  if (v.message.trim().length < 20) e.message = 'Please describe your project in at least 20 characters.';
  if (v.message.length > 2000) e.message = 'Please keep the description under 2000 characters.';
  return e;
}

const formToWhatsApp = (v) =>
  [
    'Hello! I visited your portfolio and would like to discuss a project.',
    v.name && `Name: ${v.name}`,
    v.email && `Email: ${v.email}`,
    v.service && `Service: ${v.service}`,
    v.message && `Project: ${v.message}`,
  ].filter(Boolean).join('\n');

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverMsg, setServerMsg] = useState('');

  const update = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus('submitting');
    const res = await submitInquiry(values);
    if (res.ok) {
      setStatus('success');
    } else {
      setStatus('error');
      setServerMsg(res.message);
    }
  }

  return (
    <section id="contact" className="grain relative isolate overflow-hidden border-t border-line py-24 md:py-32" aria-labelledby="contact-title">
      <div aria-hidden="true" className="absolute -bottom-60 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent-deep/20 blur-[160px]" />
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow mb-5">Contact</p>
          <h2 id="contact-title" className="text-4xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
            Have a Project in Mind? <span className="text-accent">Let&apos;s Build Something Great.</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">
            Tell me about your business, your challenges, and your goals. Let&apos;s find the right digital solution.
          </p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa mt-10 !px-8 !py-4 text-base">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <ul className="mt-10 space-y-3 text-sm text-muted">
            <li className="flex items-center gap-3"><WhatsAppIcon className="h-4 w-4 text-wa" /> {siteConfig.whatsappDisplay}</li>
            {siteConfig.email && (
              <li><a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 hover:text-cream"><Mail className="h-4 w-4 text-accent" /> {siteConfig.email}</a></li>
            )}
            <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Working with clients in the UK, USA, Germany, Pakistan &amp; worldwide</li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="card relative p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                  <CheckCircle2 className="h-14 w-14 text-accent" />
                  <h3 className="mt-6 text-3xl font-semibold">Thank you, {values.name.split(' ')[0]}!</h3>
                  <p className="mt-3 max-w-sm text-muted">Your inquiry has been received. I&apos;ll get back to you soon. For a faster reply, message me on WhatsApp.</p>
                  <a href={waLink(formToWhatsApp(values))} target="_blank" rel="noopener noreferrer" className="btn-wa mt-8">
                    <WhatsAppIcon className="h-4 w-4" /> Continue on WhatsApp
                  </a>
                  <button onClick={() => { setValues(empty); setStatus('idle'); }} className="mt-4 text-sm text-muted underline-offset-4 hover:text-cream hover:underline">
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-labelledby="form-title">
                  <h3 id="form-title" className="mb-8 font-sans text-lg font-medium">Project inquiry</h3>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Name" error={errors.name}>
                      <input id="f-name" type="text" autoComplete="name" value={values.name} onChange={update('name')} className={inputCls(errors.name)} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <input id="f-email" type="email" autoComplete="email" value={values.email} onChange={update('email')} className={inputCls(errors.email)} placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
                    </Field>
                  </div>
                  <Field id="service" label="Service required" error={errors.service} className="mt-5">
                    <select id="f-service" value={values.service} onChange={update('service')} className={`${inputCls(errors.service)} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a19e96%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10`} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'e-service' : undefined}>
                      <option value="" disabled>Select a service</option>
                      {serviceOptions.map((s) => <option key={s} value={s} className="bg-ink">{s}</option>)}
                    </select>
                  </Field>
                  <Field id="message" label="Project description" error={errors.message} className="mt-5">
                    <textarea id="f-message" rows={5} value={values.message} onChange={update('message')} className={`${inputCls(errors.message)} resize-none`} placeholder="Tell me about your business, your goals and what you need…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} />
                  </Field>
                  {/* Honeypot: hidden from people, bots tend to fill it in */}
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label>Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={update('website')} /></label>
                  </div>

                  {status === 'error' && (
                    <div className="mt-6 flex gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm" role="alert">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <div>
                        <p className="text-cream">{serverMsg} No problem: send the same details on WhatsApp instead.</p>
                        <a href={waLink(formToWhatsApp(values))} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 font-medium text-wa hover:underline">
                          <WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button type="submit" disabled={status === 'submitting'} className="btn-primary flex-1 disabled:opacity-60">
                      {status === 'submitting' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <><Send className="h-4 w-4" /> Send Inquiry</>}
                    </button>
                    <a href={waLink(formToWhatsApp(values))} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                      <WhatsAppIcon className="h-4 w-4 text-wa" /> Send via WhatsApp
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const inputCls = (err) =>
  `w-full rounded-xl border bg-white/[0.03] px-4 py-3.5 text-sm text-cream placeholder:text-muted/60 transition-colors focus:bg-white/[0.06] focus:outline-none ${err ? 'border-red-400/70' : 'border-line focus:border-accent'}`;

function Field({ id, label, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</label>
      {children}
      {error && <p id={`e-${id}`} className="mt-1.5 text-xs text-red-300">{error}</p>}
    </div>
  );
}
