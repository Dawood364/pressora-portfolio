import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import SectionLink from './SectionLink';
import WhatsAppIcon from './WhatsAppIcon';
import { navLinks, siteConfig } from '../data/siteConfig';
import { waLink } from '../lib/whatsapp';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== '/') { setActive(''); return; }
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <nav className="container-x flex h-[72px] items-center justify-between" aria-label="Main">
        <Logo onClick={() => setOpen(false)} />

        <ul className="hidden items-center gap-1 rounded-full border border-line bg-white/[0.03] p-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <SectionLink
                id={l.id}
                aria-current={active === l.id ? 'true' : undefined}
                className={`block rounded-full px-4 py-2 text-sm transition-colors ${active === l.id ? 'bg-white/10 text-cream' : 'text-muted hover:text-cream'}`}
              >
                {l.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !py-2.5 sm:inline-flex">
            <WhatsAppIcon className="h-4 w-4" /> Let&apos;s Talk
          </a>
          <button
            className="rounded-full border border-line p-2.5 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap position:fixed. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[72px] z-[55] overflow-y-auto bg-ink lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="container-x flex flex-col pt-6">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <SectionLink
                    id={l.id}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line py-5 font-display text-3xl"
                  >
                    {l.label}
                    <ArrowUpRight className="h-5 w-5 text-muted" />
                  </SectionLink>
                </motion.li>
              ))}
            </ul>
            <div className="container-x py-8">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa w-full">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
              <p className="mt-4 text-center text-sm text-muted">{siteConfig.whatsappDisplay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
