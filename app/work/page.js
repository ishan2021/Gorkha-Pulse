import { ContactBanner, PageHeading, ProjectGrid } from '../components/site';
import { examples } from '../content';

export const metadata = { title: 'Work and use cases', description: 'Explore projects and practical use cases from Gorkha Pulse.' };

export default function Work() {
  return (
    <>
      <PageHeading label="Selected work" title="Work that ships and performs.">Explore the platforms, products and systems we’ve built end to end, from the first strategy call to live release.</PageHeading>
      <section className="section inner-section"><div className="shell"><div className="section-heading"><h2>Selected projects</h2></div><ProjectGrid /></div></section>
      <section className="section process-section"><div className="shell">
        <div className="section-heading"><h2>Illustrative use cases</h2></div>
        <div className="grid gap-3 md:grid-cols-3">
          {examples.map((example) => <article className="example-card" key={example.title}><p className="eyebrow">{example.category}</p><h3>{example.title}</h3><p>{example.detail}</p></article>)}
        </div>
      </div></section>
      <ContactBanner />
    </>
  );
}
