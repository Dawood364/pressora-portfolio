import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import Logo from './Logo';
import SectionLink from './SectionLink';
import WhatsAppIcon from './WhatsAppIcon';
import { navLinks, siteConfig } from '../data/siteConfig';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { waLink } from '../lib/whatsapp';

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = Object.entries(siteConfig.socials).filter(([, url]) => url);

  return (
    <footer className="relative border-t border-line bg-ink-2">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa mt-7">
              <WhatsAppIcon className="h-4 w-4" /> {siteConfig.whatsappDisplay}
            </a>
            {siteConfig.email && (
              <a href={`mailto:${siteConfig.email}`} className="mt-4 flex items-center gap-2 text-sm text-muted hover:text-cream">
                <Mail className="h-4 w-4" /> {siteConfig.email}
              </a>
            )}
            {socials.length > 0 && (
              <ul className="mt-5 flex gap-4 text-sm text-muted">
                {socials.map(([name, url]) => (
                  <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-cream">{name}</a></li>
                ))}
              </ul>
            )}
          </div>

          <FooterCol title="Navigate" className="lg:col-span-2">
            {navLinks.map((l) => (
              <li key={l.id}><SectionLink id={l.id} className="hover:text-cream">{l.label}</SectionLink></li>
            ))}
          </FooterCol>

          <FooterCol title="Services" className="lg:col-span-3">
            {services.map((s) => (
              <li key={s.id}><SectionLink id={`service-${s.id}`} className="hover:text-cream">{s.title}</SectionLink></li>
            ))}
          </FooterCol>

          <FooterCol title="Projects" className="lg:col-span-3">
            {projects.map((p) => (
              <li key={p.slug}><Link to={`/projects/${p.slug}`} className="hover:text-cream">{p.name}</Link></li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">© {year} {siteConfig.brandName}. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted hover:text-cream"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }) {
  return (
    <div className={className}>
      <h3 className="mb-5 flex items-center gap-1 font-sans text-xs font-medium uppercase tracking-[0.2em] text-cream">
        {title} <ArrowUpRight className="h-3 w-3 text-accent" />
      </h3>
      <ul className="space-y-3 text-sm text-muted">{children}</ul>
    </div>
  );
}
