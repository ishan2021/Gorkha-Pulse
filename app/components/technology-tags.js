import {
  siBuffer, siCloudflare, siDjango, siFigma, siGoogleads, siGoogleanalytics,
  siGooglesearchconsole, siGraphql, siGsap, siLaravel, siMeta, siMongodb,
  siMysql, siN8n, siNestjs, siNextdotjs, siNodedotjs, siPhp, siPostgresql,
  siPrisma, siPython, siReact, siSanity, siSupabase, siTailwindcss,
  siTiktok, siTypescript, siVercel, siWoocommerce, siWordpress,
} from 'simple-icons';
import Icon from './line-icon';

const brandIcons = {
  Buffer: siBuffer,
  Cloudflare: siCloudflare,
  Django: siDjango,
  Figma: siFigma,
  GA4: siGoogleanalytics,
  'Google Ads': siGoogleads,
  GSAP: siGsap,
  Laravel: siLaravel,
  Meta: siMeta,
  MongoDB: siMongodb,
  MySQL: siMysql,
  n8n: siN8n,
  NestJS: siNestjs,
  'Next.js': siNextdotjs,
  'Node.js': siNodedotjs,
  PHP: siPhp,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  'Python & OCR': siPython,
  Python: siPython,
  React: siReact,
  'REST & GraphQL': siGraphql,
  Sanity: siSanity,
  'Search Console': siGooglesearchconsole,
  Supabase: siSupabase,
  Tailwind: siTailwindcss,
  'Tailwind CSS': siTailwindcss,
  TikTok: siTiktok,
  TypeScript: siTypescript,
  Vercel: siVercel,
  WooCommerce: siWoocommerce,
  WordPress: siWordpress,
};

const topicIcons = {
  AWS: 'cloud',
  'Chatbot integration': 'chat',
  'Core Web Vitals': 'growth',
  'Evaluation harnesses': 'check',
  'Headless CMS': 'document',
  Illustrator: 'design',
  LinkedIn: 'services-industry',
  'LLM APIs': 'automation',
  'Motion & SVG': 'design',
  pgvector: 'database',
  'pgvector / embeddings': 'database',
  Photoshop: 'design',
  Schema: 'software',
  'Workflow automation': 'workflow',
};

export default function TechnologyTags({ tools }) {
  return (
    <ul className="project-tags technology-tags">
      {tools.map(tool => {
        const brand = brandIcons[tool];
        return (
          <li key={tool}>
            {brand ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d={brand.path} /></svg>
            ) : <Icon name={topicIcons[tool] ?? 'code'} size={15} />}
            {tool}
          </li>
        );
      })}
    </ul>
  );
}
