import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32" aria-labelledby="projects-title">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          align="center"
          eyebrow="Selected Work"
          title={<>Our <span className="text-accent">Projects</span></>}
          intro={`${projects.length} live e-commerce projects on Shopify and WordPress, across fashion, jewellery, food, wellness, home and sustainable products, serving customers in the UK, USA, Germany, Pakistan and the UAE.`}
        />
        {/* Centered wrap: 3 per row on desktop, 2 on tablet, 1 on mobile; the last row is centered. */}
        <div className="flex flex-wrap justify-center gap-6">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
