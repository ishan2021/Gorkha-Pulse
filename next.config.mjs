const pages = process.env.GITHUB_PAGES === 'true';
const basePath = pages ? (process.env.GITHUB_PAGES_BASE_PATH ?? '') : '';

export default {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages ? { output: 'export', trailingSlash: true, images: { unoptimized: true } } : {}),
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
};
