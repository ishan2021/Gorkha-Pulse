import { defineArrayMember, defineField, defineType } from 'sanity';
import { collections, singletons } from './content.mjs';
import { isImageField, labelFor } from './model.mjs';

export const titles = {
  settings: 'Site settings',
  home: 'Home page',
  about: 'About page',
  servicesPage: 'Services page',
  workPage: 'Work page',
  capabilities: 'Capabilities page',
  insightsPage: 'Insights page',
  contactPage: 'Contact page',
  service: 'Service',
  project: 'Project',
  insight: 'Insight article',
};

function fieldsFor(values) {
  return Object.entries(values).filter(([, value]) => value !== undefined).map(([name, value]) => {
    const field = { name, title: labelFor(name) };
    if (isImageField(name)) return defineField({ ...field, type: 'image' });
    if (name === 'slug' || name === 'id') {
      return defineField({
        ...field,
        type: 'string',
        title: name === 'id' ? 'Section link ID' : 'URL slug',
        description: 'Used in website links. Changing it also changes the URL.',
        validation: rule => rule.required().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).custom(async (slug, context) => {
          if (!slug || !context.document?._id) return true;
          const id = context.document._id.replace(/^drafts\./, '');
          const count = await context.getClient({ apiVersion: '2025-02-19' }).withConfig({ perspective: 'raw' }).fetch(
            `count(*[_type == $type && ${name} == $slug && !(_id in [$id, $draft])])`,
            { type: context.document._type, slug, id, draft: `drafts.${id}` },
          );
          return count === 0 || 'This URL is already in use.';
        }),
      });
    }
    if (Array.isArray(value)) {
      const first = value[0];
      const fields = typeof first === 'object' ? fieldsFor(first) : null;
      const member = fields
        ? defineArrayMember({
          type: 'object',
          fields,
          preview: { select: { title: ['title', 'name', 'question', 'label'].find(key => key in first) || fields[0].name } },
        })
        : defineArrayMember({ type: 'string' });
      return defineField({ ...field, type: 'array', of: [member] });
    }
    if (value && typeof value === 'object') {
      return defineField({ ...field, type: 'object', fields: fieldsFor(value) });
    }
    if (typeof value === 'boolean') return defineField({ ...field, type: 'boolean' });
    if (typeof value === 'number') return defineField({ ...field, type: 'number', validation: rule => rule.required().integer() });

    const multiline = value.length > 100 || ['description', 'detail', 'summary', 'answer', 'quote'].includes(name);
    return defineField({
      ...field,
      type: multiline ? 'text' : 'string',
      ...(multiline && { rows: 3 }),
      ...(name.endsWith('Url') && { validation: rule => rule.regex(/^https:\/\//, { name: 'HTTPS URL' }) }),
      ...(['name', 'title'].includes(name) && { validation: rule => rule.required() }),
    });
  });
}

export const schemaTypes = [
  ...Object.entries(singletons).map(([name, content]) => defineType({
    name,
    title: titles[name],
    type: 'document',
    fields: fieldsFor(content),
    preview: { prepare: () => ({ title: titles[name] }) },
  })),
  ...Object.entries(collections).map(([name, [sample]]) => defineType({
    name,
    title: titles[name],
    type: 'document',
    fields: fieldsFor(sample),
    orderings: [{ title: 'Website order', name: 'websiteOrder', by: [{ field: 'order', direction: 'asc' }] }],
    initialValue: { order: 100 },
    preview: { select: { title: name === 'insight' ? 'title' : 'name', subtitle: 'category', media: 'image' } },
  })),
];
