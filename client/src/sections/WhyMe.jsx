import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { whyMe } from '../data/content';

export default function WhyMe() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          eyebrow="Why Work With Me"
          title={<>A partner who cares about <span className="text-accent">the outcome</span>, not just the output.</>}
        />
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {whyMe.map((w, i) => (
            <Reveal as="li" key={w.title} delay={(i % 4) * 0.06} className="border-t border-line pt-6">
              <Icon name={w.icon} className="h-6 w-6 text-accent" strokeWidth={1.5} />
              <h3 className="mt-5 text-lg font-medium">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
