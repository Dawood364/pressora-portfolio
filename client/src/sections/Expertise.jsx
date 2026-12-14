import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { expertise } from '../data/content';
import { siteConfig } from '../data/siteConfig';

export default function Expertise() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="expertise-title">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-5">Expertise</p>
            <h2 id="expertise-title" className="text-4xl font-semibold leading-[1.05] sm:text-5xl">
              I don&apos;t just build websites. I solve <span className="text-accent">business problems</span>.
            </h2>
            <p className="mt-6 max-w-md text-muted">
              Technology, design and digital growth working together, for brands selling in the {siteConfig.markets.slice(0, -1).join(', ')} and {siteConfig.markets.at(-1)}, and beyond.
            </p>
          </Reveal>

          <ul className="lg:col-span-7">
            {expertise.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 0.06} className="group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-line py-7 last:border-b sm:grid-cols-[auto_1fr_1.2fr] sm:gap-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                  <Icon name={e.icon} className="h-5 w-5" />
                </span>
                <h3 className="pt-2 text-xl font-medium sm:text-2xl">{e.title}</h3>
                <p className="col-span-2 text-sm leading-relaxed text-muted sm:col-span-1 sm:pt-2.5">{e.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
