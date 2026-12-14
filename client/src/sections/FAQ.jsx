import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import Reveal from '../components/Reveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { faqs } from '../data/content';
import { waLink } from '../lib/whatsapp';

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-24 md:py-32" aria-labelledby="faq-title">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5">FAQ</p>
            <h2 id="faq-title" className="text-4xl font-semibold leading-[1.05] sm:text-5xl">Questions, answered.</h2>
            <p className="mt-6 text-muted">Can&apos;t find what you&apos;re looking for? Ask me directly.</p>
            <a href={waLink('Hello! I have a question about your services.')} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">
              <WhatsAppIcon className="h-4 w-4 text-wa" /> Ask a question
            </a>
          </div>
        </Reveal>

        <div className="border-b border-line lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-t border-line">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-btn-${i}`}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left font-sans text-base font-medium sm:text-lg"
                  >
                    <span className={isOpen ? 'text-accent' : 'group-hover:text-accent'}>{f.q}</span>
                    <Plus className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45 text-accent' : 'text-muted'}`} aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
