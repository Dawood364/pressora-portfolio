import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ArrowRight, Expand } from 'lucide-react';
import Reveal from '../components/Reveal';
import BrowserFrame from '../components/BrowserFrame';
import Lightbox from '../components/Lightbox';
import WhatsAppIcon from '../components/WhatsAppIcon';
import SectionLink from '../components/SectionLink';
import { projectImages } from '../components/ProjectCard';
import NotFound from './NotFound';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { projects, getProject } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { waLink, projectMessage } from '../lib/whatsapp';

const ease = [0.22, 1, 0.36, 1];

export default function CaseStudy() {
  const { slug } = useParams();
  const p = getProject(slug);
  const [lightbox, setLightbox] = useState(null);

  useDocumentMeta({
    title: p ? `${p.name}: ${p.category} Case Study | ${siteConfig.brandName}` : undefined,
    description: p?.summary,
    path: `/projects/${slug}`,
    image: p?.images.cover,
    enabled: !!p,
  });

  if (!p) return <NotFound />;

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const images = projectImages(p);

  const meta = [
    { label: 'Industry', value: p.category },
    { label: 'Markets', value: p.markets?.join(', ') },
    { label: 'Platform', value: p.platform?.join(', ') },
    { label: 'Live site', value: p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), href: p.url },
  ].filter((m) => m.value);

  const story = [
    { n: '01', label: 'Project Overview', text: p.overview },
    { n: '02', label: 'Business Challenge', text: p.challenge },
    { n: '03', label: 'Our Approach', text: p.approach },
    { n: '04', label: 'Solution Delivered', text: p.solution },
  ];

  return (
    <article className="pb-10" aria-labelledby="cs-title">
      {/* Header */}
      <header className="relative isolate overflow-hidden pt-32 md:pt-40">
        <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-[140px]" style={{ background: p.color }} />
        <div className="container-x">
          <div>
            <SectionLink id="projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-cream">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> All projects
            </SectionLink>
          </div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="eyebrow mt-10 !flex">
            Case Study · {String(idx + 1).padStart(2, '0')}
          </motion.p>
          <motion.h1
            id="cs-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease }}
            className="mt-5 text-5xl font-semibold leading-[0.95] sm:text-7xl lg:text-[7.5rem]"
          >
            {p.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease }} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            {p.summary}
          </motion.p>

          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-xs uppercase tracking-[0.18em] text-muted">{m.label}</dt>
                <dd className="mt-2 text-sm text-cream">
                  {m.href ? (
                    <a href={m.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all hover:text-accent">
                      {m.value} <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : m.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.35, ease }} className="container-x mt-16">
          <button onClick={() => setLightbox(0)} className="group relative block w-full" aria-label={`Enlarge ${p.name} homepage screenshot`}>
            <BrowserFrame url={p.url}>
              <img src={p.images.cover} alt={`${p.name} homepage hero`} width="1400" height="875" className="w-full" fetchPriority="high" />
            </BrowserFrame>
            <span className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" /> Enlarge
            </span>
          </button>
        </motion.div>
      </header>

      {/* Story */}
      <section className="container-x py-24 md:py-32" aria-label="Project story">
        <div className="space-y-16 md:space-y-24">
          {story.map((s) => (
            <Reveal key={s.n} className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-display text-accent">{s.n}</span>
                <h2 className="text-2xl font-medium sm:text-3xl">{s.label}</h2>
              </div>
              <p className="text-lg leading-relaxed text-cream/85 md:text-2xl md:leading-relaxed lg:col-span-8">{s.text}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 text-xs text-muted/70">
          Challenge and approach are project summaries written for this portfolio, not direct client quotes.
        </p>
      </section>

      {/* Features + tech */}
      <section className="border-y border-line bg-ink-2 py-24 md:py-32" aria-labelledby="features-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-5">05 · Key Features</p>
            <h2 id="features-title" className="text-4xl font-semibold leading-[1.05] sm:text-5xl">What&apos;s on the site.</h2>
            {p.platform?.length > 0 && (
              <div className="mt-10">
                <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-muted">06 · Technologies Used</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.platform.map((t) => (
                    <li key={t} className="rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
          <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {p.features.map((f, i) => (
              <Reveal as="li" key={f} delay={(i % 2) * 0.05} className={`flex gap-4 bg-ink-2 p-6 ${p.features.length % 2 === 1 && i === p.features.length - 1 ? 'sm:col-span-2' : ''}`}>
                <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm leading-relaxed text-cream/90">{f}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-x py-24 md:py-32" aria-labelledby="gallery-title">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">07 · Gallery</p>
            <h2 id="gallery-title" className="text-4xl font-semibold sm:text-5xl">Inside the experience.</h2>
          </div>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            View Live Website <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {p.images.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.05} className={i === 0 ? 'md:col-span-2' : ''}>
              <button onClick={() => setLightbox(i + 1)} className="group block w-full overflow-hidden rounded-2xl border border-line" aria-label={`Enlarge ${p.name} section ${i + 1}`}>
                <img src={src} alt={`${p.name}: homepage section ${i + 1}`} loading="lazy" decoding="async" width="1400" height="875" className="w-full transition-transform duration-700 group-hover:scale-[1.02]" />
              </button>
            </Reveal>
          ))}
        </div>

        {/* Full-page scroll viewer */}
        <Reveal className="mt-16">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="font-sans text-sm font-medium">Full homepage</h3>
            <span className="text-xs text-muted">Scroll inside the frame</span>
          </div>
          <BrowserFrame url={p.url}>
            <div className="h-[70vh] overflow-y-auto overscroll-contain" tabIndex={0} aria-label={`${p.name} full homepage screenshot, scrollable`}>
              <img src={p.images.full} alt={`${p.name}: full homepage`} loading="lazy" decoding="async" className="w-full" />
            </div>
          </BrowserFrame>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="container-x" aria-labelledby="cta-title">
        <Reveal className="grain relative isolate overflow-hidden rounded-[32px] border border-line bg-ink-2 px-6 py-16 text-center sm:px-16 md:py-24">
          <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-80 w-[700px] -translate-x-1/2 rounded-full bg-accent-deep/30 blur-[120px]" />
          <p className="eyebrow justify-center">Your project next?</p>
          <h2 id="cta-title" className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] sm:text-6xl">
            Want a store like <span className="text-accent">{p.name}</span>?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted">Tell me about your business and goals, and I&apos;ll suggest the right approach for your store or website.</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={waLink(projectMessage(p.name))} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <WhatsAppIcon className="h-4 w-4" /> Discuss a Similar Project
            </a>
            <SectionLink id="contact" className="btn-ghost">Send an inquiry</SectionLink>
          </div>
        </Reveal>
      </section>

      {/* Next project */}
      <nav className="container-x mt-20" aria-label="Next project">
        <Link to={`/projects/${next.slug}`} className="group grid items-center gap-8 border-t border-line pt-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted">Next project</p>
            <p className="mt-3 flex items-center gap-4 font-display text-4xl font-semibold transition-colors group-hover:text-accent sm:text-6xl">
              {next.name} <ArrowRight className="h-8 w-8 transition-transform group-hover:translate-x-2" />
            </p>
            <p className="mt-2 text-sm text-muted">{next.category}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line">
            <img src={next.images.cover} alt={`${next.name} homepage`} loading="lazy" width="1400" height="875" className="aspect-[16/8] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
          </div>
        </Link>
      </nav>

      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </article>
  );
}
