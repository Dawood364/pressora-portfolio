import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { process } from '../data/content';

export default function Process() {
  return (
    <section id="process" className="border-t border-line bg-ink-2 py-24 md:py-32" aria-labelledby="process-title">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          eyebrow="How I Work"
          title={<>A clear process, <span className="text-accent">from idea to launch</span>.</>}
          intro="Every project follows the same four steps, so you always know what's happening, what's next and what I need from you."
        />
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 0.08} className="group relative bg-ink-2 p-8 transition-colors duration-500 hover:bg-ink-3 md:p-10">
              <span className="font-display text-6xl font-semibold text-white/[0.07] transition-colors duration-500 group-hover:text-accent/80 md:text-7xl">
                {step.number}
              </span>
              <h3 className="mt-10 text-2xl font-medium">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
