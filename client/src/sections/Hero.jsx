import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppIcon from '../components/WhatsAppIcon';
import BrowserFrame from '../components/BrowserFrame';
import { heroLabels } from '../data/content';
import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { waLink } from '../lib/whatsapp';

const headline = ['Building', 'Digital', 'Experiences', 'That', 'Turn', 'Visitors', 'Into'];
const ease = [0.22, 1, 0.36, 1];

// Three projects shown in the hero stack.
const stack = ['rovelinen', 'minabakes', 'maison-cottonverse'].map((s) => projects.find((p) => p.slug === s));

export default function Hero() {
  return (
    <section id="home" className="grain relative isolate overflow-hidden pb-16 pt-32 md:pt-40 lg:min-h-[100svh] lg:pb-24" aria-labelledby="hero-title">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-accent-deep/25 blur-[140px]" />
        <div className="absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          {siteConfig.availableForWork && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.04] py-1.5 pl-3 pr-4 text-xs font-medium text-cream/90"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for New Projects
            </motion.p>
          )}

          <h1 id="hero-title" className="text-[2.75rem] font-semibold leading-[0.98] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
            <span className="sr-only">Building Digital Experiences That Turn Visitors Into Customers.</span>
            <span aria-hidden="true">
              {headline.map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease }}
                  >
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block text-accent"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + headline.length * 0.06, ease }}
                >
                  Customers.
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          >
            I help ambitious businesses build powerful e-commerce stores, high-performing websites, and digital marketing experiences that drive growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#projects" className="btn-primary group">
              Explore My Work <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <WhatsAppIcon className="h-4 w-4 text-wa" /> Let&apos;s Discuss Your Project
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
            aria-label="Core services"
          >
            {heroLabels.map((l) => (
              <li key={l} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {l}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Project stack */}
        <div className="relative mx-auto h-[340px] w-full max-w-[560px] sm:h-[420px] lg:col-span-5 lg:h-[520px]">
          {stack.map((p, i) => (
            <motion.div
              key={p.slug}
              className="absolute w-[82%]"
              style={{ top: `${i * 16}%`, left: `${i * 9}%`, zIndex: i }}
              initial={{ opacity: 0, y: 60, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: [-4, 2, -1][i] }}
              transition={{ duration: 1.1, delay: 0.4 + i * 0.15, ease }}
            >
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}>
                <Link to={`/projects/${p.slug}`} aria-label={`${p.name} case study`} className="block transition-transform duration-500 hover:-translate-y-2">
                  <BrowserFrame url={p.url}>
                    <img
                      src={p.images.cover}
                      alt={`${p.name} website homepage`}
                      width="1400"
                      height="875"
                      className="aspect-[16/10] w-full object-cover object-top"
                      fetchPriority={i === 0 ? 'high' : 'auto'}
                    />
                  </BrowserFrame>
                </Link>
              </motion.div>
            </motion.div>
          ))}
          <div className="absolute -bottom-2 right-0 z-10 hidden items-center gap-2 rounded-full border border-line bg-ink/90 px-4 py-2 text-xs text-muted backdrop-blur sm:flex">
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" /> {projects.length} live stores in the portfolio
          </div>
        </div>
      </div>
    </section>
  );
}
