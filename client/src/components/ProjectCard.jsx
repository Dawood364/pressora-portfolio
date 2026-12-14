import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import BrowserFrame from './BrowserFrame';
import Lightbox from './Lightbox';

export function projectImages(p) {
  return [
    { src: p.images.cover, alt: `${p.name}: homepage hero` },
    ...p.images.gallery.map((src, i) => ({ src, alt: `${p.name}: homepage section ${i + 1}` })),
    { src: p.images.full, alt: `${p.name}: full homepage`, tall: true },
  ];
}

/** Static project card for the projects grid (no hover animation). */
export default function ProjectCard({ project: p, index, className = '' }) {
  const [lightbox, setLightbox] = useState(null);
  const images = projectImages(p);

  return (
    <Reveal delay={(index % 3) * 0.06} className={className}>
      <article className="card flex h-full flex-col overflow-hidden p-4 sm:p-5" aria-labelledby={`project-${p.slug}`}>
        <button onClick={() => setLightbox(0)} className="block w-full text-left" aria-label={`View ${p.name} screenshots`}>
          <BrowserFrame url={p.url} className="!shadow-none">
            <img
              src={p.images.cover}
              alt={`${p.name} homepage screenshot`}
              loading="lazy"
              decoding="async"
              width="1400"
              height="875"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </BrowserFrame>
        </button>

        <div className="flex flex-1 flex-col px-1 pt-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 id={`project-${p.slug}`} className="text-2xl font-semibold">{p.name}</h3>
            <span className="font-display text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>

          <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
            <Link to={`/projects/${p.slug}`} className="btn-primary !px-3 !py-3 text-xs hover:!translate-y-0">
              Case Study <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-3 !py-3 text-xs">
              Live Website <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </article>

      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </Reveal>
  );
}
