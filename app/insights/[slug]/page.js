import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactBanner, PageHeading } from '../../components/site';
import { getEntries, getSection } from '../../cms';

export async function generateStaticParams() {
  const entries = await getEntries('insight');
  return entries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = (await getEntries('insight')).find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.summary } : {};
}

export default async function Insight({ params }) {
  const { slug } = await params;
  const article = (await getEntries('insight')).find((item) => item.slug === slug);
  if (!article) notFound();
  const { allInsights } = await getSection('insightsPage');

  return (
    <>
      <PageHeading label={article.category} title={article.title}>{article.summary}</PageHeading>
      <div className="section shell insight-body">
        {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <Link className="text-link" href="/insights">{allInsights}</Link>
      </div>
      <ContactBanner />
    </>
  );
}
