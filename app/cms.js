import { randomUUID } from 'node:crypto';
import { cache } from 'react';
import { apiVersion, dataset, projectId } from '../sanity/project.mjs';
import { collections, entryId, singletonId, singletons } from '../sanity/content.mjs';
import { isImageField } from '../sanity/model.mjs';

const exportTag = process.env.GITHUB_PAGES === 'true' ? `gorkha-pulse.export.${randomUUID()}` : null;
const collectionTypes = Object.keys(collections);
const singletonIds = Object.keys(singletons).map(singletonId);
const query = '*[_id in $ids || _type in $types] | order(order asc, _id asc)';

const readDocuments = cache(async () => {
  const url = new URL(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`);
  url.searchParams.set('query', query);
  url.searchParams.set('perspective', 'published');
  // Next.js persists its Data Cache between builds. Every export needs a fresh snapshot.
  if (exportTag) url.searchParams.set('tag', exportTag);
  url.searchParams.set('$ids', JSON.stringify(singletonIds));
  url.searchParams.set('$types', JSON.stringify(collectionTypes));

  try {
    const response = await fetch(url, {
      ...(exportTag ? { cache: 'force-cache' } : process.env.NODE_ENV === 'development'
        ? { cache: 'no-store' }
        : { next: { revalidate: 60 } }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { result } = await response.json();
    return result;
  } catch (error) {
    if (exportTag) throw error;
    console.warn('Unable to load published Sanity content:', error.message);
    return [];
  }
});

function imageUrl(image) {
  if (typeof image === 'string') return image;
  const match = /^image-([a-f0-9]+)-(\d+x\d+)-([a-z0-9]+)$/i.exec(image?.asset?._ref);
  return match ? `https://cdn.sanity.io/images/${projectId}/${dataset}/${match[1]}-${match[2]}.${match[3]}` : null;
}

function resolveContent(value, fallback, name) {
  if (isImageField(name)) return imageUrl(value) ?? fallback;
  if (Array.isArray(value)) {
    return value.map(item => resolveContent(item, undefined, ''));
  }
  if (value && typeof value === 'object') {
    const source = Object.fromEntries(Object.entries(value).filter(([key]) => !key.startsWith('_')));
    return Object.fromEntries([...new Set([...Object.keys(fallback ?? {}), ...Object.keys(source)])]
      .map(key => [key, resolveContent(source[key], fallback?.[key], key)]));
  }
  return value ?? fallback;
}

export const getSection = cache(async (type) => {
  const documents = await readDocuments();
  const document = documents.find(item => item._id === singletonId(type));
  return resolveContent(document, singletons[type], '');
});

const newEntryDefaults = {
  service: { examples: [], technologies: [], image: singletons.home.hero.image },
  project: { tags: [], image: null },
  insight: { body: [], image: singletons.settings.pageImage },
};

export const getEntries = cache(async (type) => {
  const documents = await readDocuments();
  const entries = documents.filter(item => item._type === type);
  if (!documents.some(document => document._id === singletonId('settings'))) return collections[type];

  return entries.map(document => {
    const original = collections[type].find(entry => entryId(type, entry) === document._id);
    // An optional project image can be removed in Studio.
    const fallback = { ...original, ...newEntryDefaults[type] };
    return resolveContent(document, fallback, '');
  });
});
