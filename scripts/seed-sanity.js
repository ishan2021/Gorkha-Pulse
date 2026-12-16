import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';
import { collections, entryId, singletonId, singletons } from '../sanity/content.mjs';
import { isImageField } from '../sanity/model.mjs';
import { apiVersion } from '../sanity/project.mjs';

const client = getCliClient({ apiVersion }).withConfig({ useCdn: false, perspective: 'raw' });
const pendingAssets = new Map();

function uploadImage(path) {
  if (!pendingAssets.has(path)) {
    const filename = path.slice(1);
    const file = resolve('public', filename);
    pendingAssets.set(path, client.assets.upload('image', createReadStream(file), { filename })
      .then(asset => ({ _type: 'image', asset: { _type: 'reference', _ref: asset._id } })));
  }
  return pendingAssets.get(path);
}

async function toSanity(value, key = '') {
  if (isImageField(key) && value) return uploadImage(value);
  if (Array.isArray(value)) {
    return Promise.all(value.map(async (item, index) => (
      typeof item === 'object' ? { ...await toSanity(item), _key: `item-${index + 1}` } : item
    )));
  }
  if (value && typeof value === 'object') {
    const entries = await Promise.all(Object.entries(value)
      .filter(([, child]) => child != null)
      .map(async ([name, child]) => [name, await toSanity(child, name)]));
    return Object.fromEntries(entries);
  }
  return value;
}

const sources = [
  ...Object.entries(singletons).map(([type, value]) => ({ type, value, id: singletonId(type) })),
  ...Object.entries(collections).flatMap(([type, entries]) => entries.map(value => ({ type, value, id: entryId(type, value) }))),
];

async function seed() {
  const ids = sources.flatMap(({ id }) => [id, `drafts.${id}`]);
  const existing = new Set(await client.fetch('*[_id in $ids]._id', { ids }));
  const pending = sources.filter(({ id }) => !existing.has(id) && !existing.has(`drafts.${id}`));
  if (!pending.length) {
    console.log('Website content is already in Sanity.');
    return;
  }

  const documents = await Promise.all(pending.map(async ({ id, type, value }) => (
    { ...await toSanity(value), _id: id, _type: type }
  )));
  const transaction = client.transaction();
  for (const document of documents) transaction.createIfNotExists(document);
  await transaction.commit({ visibility: 'sync' });
  console.log(`Imported ${documents.length} content documents using ${pendingAssets.size} original images.`);
}

await seed();
