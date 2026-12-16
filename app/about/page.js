import { ContactBanner, PageHeading } from '../components/site';
import { Testimonials, WhoWeAre, WhyGorkhaPulse } from '../components/studio-sections';

import { getSection } from '../cms';

export async function generateMetadata() {
  return (await getSection('about')).seo;
}

export default async function About() {
  const page = await getSection('about');
  return (
    <>
      <PageHeading {...page.heading} />
      <WhoWeAre />
      <WhyGorkhaPulse />
      <Testimonials />
      <ContactBanner />
    </>
  );
}
