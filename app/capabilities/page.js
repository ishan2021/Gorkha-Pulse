import { ContactBanner, PageHeading } from '../components/site';
import { CapabilitiesMap, ProcessSection } from '../components/studio-sections';

export const metadata = { title: 'Capabilities', description: 'See how Gorkha Pulse works and the technology behind its websites, software and AI automation.' };

export default function Capabilities() {
  return (
    <>
      <PageHeading label="Capabilities" title="How we work, and what we build with.">A clear process from first conversation to long-term growth, backed by tools chosen for reliability and longevity.</PageHeading>
      <ProcessSection />
      <CapabilitiesMap />
      <ContactBanner />
    </>
  );
}
