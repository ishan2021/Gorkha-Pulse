import { ContactBanner, InsightGrid, PageHeading } from '../components/site';

export const metadata = { title: 'Insights', description: 'Practical guides from Gorkha Pulse on websites, software, automation, and launch.' };

export default function Insights() {
  return (
    <>
      <PageHeading label="Insights" title="Plan your next digital project.">Short guides for businesses planning a website, software project, or AI workflow.</PageHeading>
      <section className="section"><div className="shell"><h2 className="sr-only">Project guides</h2><InsightGrid /></div></section>
      <ContactBanner />
    </>
  );
}
