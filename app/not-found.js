import Link from 'next/link';
import { PageHeading } from './components/site';

import { getSection } from './cms';

export default async function NotFound() {
  const { notFound } = await getSection('settings');
  return <><PageHeading {...notFound.heading} /><div className="shell section"><Link href="/" className="button button-dark">{notFound.back}</Link></div></>;
}
