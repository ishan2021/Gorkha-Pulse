import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset } from './sanity/project.mjs';

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: { appId: 'uqrajrqyqe9yn5vdlc16jaqd' },
});
