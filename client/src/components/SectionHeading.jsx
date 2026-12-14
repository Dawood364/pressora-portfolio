import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, intro, align = 'left', id }) {
  const center = align === 'center';
  return (
    <div className={`mb-14 md:mb-20 ${center ? 'mx-auto max-w-3xl text-center' : 'grid gap-6 lg:grid-cols-12 lg:items-end'}`}>
      <Reveal className={center ? '' : 'lg:col-span-7'}>
        {eyebrow && <p className={`eyebrow mb-5 ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
        <h2 id={id} className="text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1} className={center ? 'mt-6' : 'lg:col-span-5 lg:pb-2'}>
          <p className="text-base leading-relaxed text-muted md:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
