import { ContactBanner, InsightGrid, PageHeading } from '../components/site';

import { getSection } from '../cms';

export async function generateMetadata() {
  return (await getSection('insightsPage')).seo;
}

export default async function Insights() {
  const page = await getSection('insightsPage');
  return (
    <>
      <PageHeading {...page.heading} />
      <section className="section"><div className="shell"><h2 className="sr-only">{page.guidesTitle}</h2><InsightGrid /></div></section>
      <ContactBanner />
    </>
  );
}
