import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactBanner, PageHeading } from '../../components/site';
import { insights } from '../../content';

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.summary } : {};
}

export default async function Insight({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <PageHeading label={article.category} title={article.title}>{article.summary}</PageHeading>
      <div className="section shell insight-body">
        {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <Link className="text-link" href="/insights">All insights</Link>
      </div>
      <ContactBanner />
    </>
  );
}
