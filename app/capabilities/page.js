import { ContactBanner, PageHeading } from '../components/site';
import { CapabilitiesMap, ProcessSection } from '../components/studio-sections';

import { getSection } from '../cms';

export async function generateMetadata() {
  return (await getSection('capabilities')).seo;
}

export default async function Capabilities() {
  const page = await getSection('capabilities');
  return (
    <>
      <PageHeading {...page.heading} />
      <ProcessSection />
      <CapabilitiesMap />
      <ContactBanner />
    </>
  );
}
