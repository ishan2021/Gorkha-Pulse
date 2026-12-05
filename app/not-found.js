import Link from 'next/link';
import { PageHeading } from './components/site';

export default function NotFound() {
  return <><PageHeading label="404" title="Page not found">This address may have changed.</PageHeading><div className="shell section"><Link href="/" className="button button-dark">Back to the homepage</Link></div></>;
}
