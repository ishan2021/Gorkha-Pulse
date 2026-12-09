import 'lenis/dist/lenis.css';
import './globals.css';
import './scale.css';
import { Navigation } from './components/navigation';
import { Footer } from './components/site';
import SmoothScroll from './components/smooth-scroll';

export const metadata = {
  metadataBase: new URL(process.env.GITHUB_PAGES_SITE_URL || 'https://www.gorkhapulse.com'),
  title: { default: 'Gorkha Pulse | Websites, Software & AI Automation', template: '%s | Gorkha Pulse' },
  description: 'GorkhaPulse Tech builds websites, custom software, and AI automation for businesses from Kathmandu, Nepal.',
};

export const viewport = { themeColor: '#171617' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <a className="skip-link" href="#content">Skip to content</a>
        <Navigation />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
