import { ContactBanner, PageHeading } from '../components/site';
import { Testimonials, WhoWeAre, WhyGorkhaPulse } from '../components/studio-sections';

export const metadata = { title: 'About', description: 'Meet GorkhaPulse Tech, a digital product studio based in Kathmandu, Nepal.' };

export default function About() {
  return (
    <>
      <PageHeading label="About Gorkha Pulse" title="Digital foundations businesses grow on.">A multidisciplinary studio pairing sharp strategy with serious engineering, from the first business question to a shipped, maintained product.</PageHeading>
      <WhoWeAre />
      <WhyGorkhaPulse />
      <Testimonials />
      <ContactBanner />
    </>
  );
}
