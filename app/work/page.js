import { ContactBanner, PageHeading, ProjectGrid } from '../components/site';

import { getSection } from '../cms';

export async function generateMetadata() {
  return (await getSection('workPage')).seo;
}

export default async function Work() {
  const page = await getSection('workPage');
  return (
    <>
      <PageHeading {...page.heading} />
      <section className="section inner-section"><div className="shell"><div className="section-heading"><h2>{page.projectsTitle}</h2></div><ProjectGrid /></div></section>
      <section className="section process-section"><div className="shell">
        <div className="section-heading"><h2>{page.examplesTitle}</h2></div>
        <div className="grid gap-3 md:grid-cols-3">
          {page.examples.map((example) => <article className="example-card" key={example.title}><p className="eyebrow">{example.category}</p><h3>{example.title}</h3><p>{example.detail}</p></article>)}
        </div>
      </div></section>
      <ContactBanner />
    </>
  );
}
