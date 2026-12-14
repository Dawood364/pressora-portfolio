import { UserRound } from 'lucide-react';
import Reveal from '../components/Reveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { siteConfig } from '../data/siteConfig';
import { heroLabels } from '../data/content';
import { waLink } from '../lib/whatsapp';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-line bg-ink-2 py-24 md:py-32" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 rounded-[36px] bg-accent-deep/20 blur-2xl" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-ink-3">
              {siteConfig.profileImage ? (
                <img src={siteConfig.profileImage} alt={siteConfig.ownerName || siteConfig.brandName} loading="lazy" className="h-full w-full object-cover" />
              ) : (
                // Placeholder: set siteConfig.profileImage to show your photo.
                <div className="flex h-full flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_20%,rgb(20_163_151/0.25),transparent_60%)] text-muted">
                  <img src={siteConfig.logo} alt={`${siteConfig.brandName} logo`} width="160" height="160" loading="lazy" className="h-40 w-40 rounded-full opacity-90" />
                  <span className="flex items-center gap-2 text-xs"><UserRound className="h-4 w-4" /> Profile photo coming soon</span>
                </div>
              )}
            </div>
            <div className="absolute -bottom-5 left-6 right-6 flex items-center justify-between rounded-2xl border border-line bg-ink/90 px-5 py-4 backdrop-blur">
              <div>
                <p className="text-sm font-medium">{siteConfig.ownerName || siteConfig.brandName}</p>
                <p className="text-xs text-muted">{siteConfig.ownerRole}</p>
              </div>
              <img src={siteConfig.logoSmall} alt="" width="32" height="32" className="h-8 w-8 rounded-full" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <p className="eyebrow mb-5">About</p>
          <h2 id="about-title" className="text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-6xl">
            Your Business Deserves More Than <span className="text-accent">Just a Website.</span>
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/85">
            I work at the intersection of web development, e-commerce, design, and digital marketing. My focus is helping businesses build strong online experiences that look professional, work smoothly, and support real business objectives.
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Under the {siteConfig.brandName} name I take on the whole journey: building the store, shaping how it looks and feels, and creating the ads and creatives that bring customers to it. You get one point of contact who understands both the technology and the business behind it.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {heroLabels.map((l) => (
              <li key={l} className="rounded-full border border-line px-4 py-1.5 text-sm text-cream/80">{l}</li>
            ))}
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa mt-10">
            <WhatsAppIcon className="h-4 w-4" /> Say hello on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
