import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { projectId, dataset } from './sanity/project.mjs';
import { collections, singletonId, singletons } from './sanity/content.mjs';
import { schemaTypes, titles } from './sanity/schema.mjs';

export default defineConfig({
  name: 'gorkhaPulse',
  title: 'Gorkha Pulse',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) => S.list().title('Website content').items([
        ...Object.keys(singletons).map(type => S.listItem().id(type).title(titles[type])
          .child(S.document().schemaType(type).documentId(singletonId(type)))),
        S.divider(),
        ...Object.keys(collections).map(type => S.documentTypeListItem(type).title(`${titles[type]}s`)
          .child(S.documentTypeList(type).title(`${titles[type]}s`).defaultOrdering([{ field: 'order', direction: 'asc' }]))),
      ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: templates => templates.filter(template => !Object.hasOwn(singletons, template.schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) => Object.hasOwn(singletons, schemaType)
      ? actions.filter(({ action }) => action === 'publish' || action === 'discardChanges' || action === 'restore')
      : actions,
  },
});
