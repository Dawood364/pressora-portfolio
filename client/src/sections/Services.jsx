import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { services } from '../data/services';
import { waLink, serviceMessage } from '../lib/whatsapp';

export default function Services() {
  const [open, setOpen] = useState(services[0].id);

  // Open the matching service when arriving via #service-<id> (e.g. from the footer).
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#service-(.+)$/);
      if (m && services.some((s) => s.id === m[1])) setOpen(m[1]);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return (
    <section id="services" className="border-t border-line bg-ink-2 py-24 md:py-32" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title={<>Everything your brand needs to <span className="text-accent">sell online</span>.</>}
          intro="From the store itself to the ads that bring people to it: development, design and marketing under one roof, so nothing gets lost between teams."
        />

        <div className="border-b border-line">
          {services.map((s, i) => {
            const isOpen = open === s.id;
            return (
              <Reveal key={s.id} delay={i * 0.04}>
                <article id={`service-${s.id}`} className="scroll-mt-24 border-t border-line">
                  <h3>
                    <button
                      onClick={() => setOpen(isOpen ? null : s.id)}
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${s.id}`}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 py-7 text-left md:grid-cols-[80px_1fr_1fr_auto] md:gap-8 md:py-9"
                    >
                      <span className="font-sans text-sm text-muted">{s.number}</span>
                      <span className={`font-display text-2xl font-medium transition-colors sm:text-3xl md:text-4xl ${isOpen ? 'text-accent' : 'group-hover:text-accent'}`}>
                        {s.title}
                      </span>
                      <span className="hidden font-sans text-sm leading-relaxed text-muted md:block">{s.description}</span>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? 'rotate-45 border-accent bg-accent text-ink' : 'border-line group-hover:border-cream/40'}`}>
                        <Plus className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`service-panel-${s.id}`}
                        role="region"
                        aria-label={s.title}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 pb-10 md:grid-cols-[80px_1fr_1fr_auto] md:gap-8">
                          <span className="hidden md:block" />
                          <div>
                            <p className="mb-6 text-muted md:hidden">{s.description}</p>
                            <div className="relative flex aspect-[4/3] max-w-sm items-center justify-center overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent-deep/25 via-ink-3 to-ink-3">
                              <span className="absolute -bottom-6 -right-2 font-display text-[9rem] font-semibold leading-none text-white/[0.04]" aria-hidden="true">{s.number}</span>
                              <span className="absolute left-5 top-5 rounded-full border border-line bg-ink/60 px-3 py-1 text-[11px] text-muted">{s.items.length} capabilities</span>
                              <Icon name={s.icon} className="relative h-16 w-16 text-accent" strokeWidth={1.2} />
                            </div>
                          </div>
                          <div className="flex flex-col justify-between gap-8">
                            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                              {s.items.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm text-cream/90">
                                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                            <a href={waLink(serviceMessage(s.title))} target="_blank" rel="noopener noreferrer" className="btn-primary self-start">
                              <WhatsAppIcon className="h-4 w-4" /> Discuss This Service
                            </a>
                          </div>
                          <span className="hidden w-11 md:block" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
