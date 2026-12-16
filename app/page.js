import ScaleHome from './components/scale-home';

import { getEntries, getSection } from './cms';

export default async function Home() {
  const [home, about, settings, services, featuredWork, insights] = await Promise.all([
    getSection('home'), getSection('about'), getSection('settings'),
    getEntries('service'), getEntries('project'), getEntries('insight'),
  ]);
  return <ScaleHome home={home} settings={settings} services={services} featuredWork={featuredWork} insights={insights} testimonials={about.testimonials} />;
}
