import 'lenis/dist/lenis.css';
import './globals.css';
import './scale.css';
import { Navigation } from './components/navigation';
import { Footer } from './components/site';
import SmoothScroll from './components/smooth-scroll';
import { getEntries, getSection } from './cms';
import { publicPath } from './public-path';

export async function generateMetadata() {
  const settings = await getSection('settings');
  return {
    metadataBase: new URL(process.env.GITHUB_PAGES_SITE_URL || 'https://www.gorkhapulse.com'),
    title: { default: settings.seo.title, template: `%s | ${settings.titleSuffix}` },
    description: settings.seo.description,
    icons: { icon: publicPath(settings.brand.favicon) },
  };
}

export const viewport = { themeColor: '#171617' };

export default async function RootLayout({ children }) {
  const [settings, home, services, projects] = await Promise.all([
    getSection('settings'), getSection('home'), getEntries('service'), getEntries('project'),
  ]);
  // Browser extensions can add attributes to the body before hydration.
  return (
    <html lang="en">
      <body suppressHydrationWarning={process.env.NODE_ENV === 'development'}>
        <SmoothScroll />
        <a className="skip-link" href="#content">{settings.actions.skipLink}</a>
        <Navigation settings={settings} audiences={home.audience.cards} services={services} featuredWork={projects} />
        <main id="content">{children}</main>
        <Footer settings={settings} services={services} projects={projects} audiences={home.audience.cards} />
      </body>
    </html>
  );
}
