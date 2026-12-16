# Gorkha-Pulse

Website for GorkhaPulse Tech, built with Next.js.

## Local development

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Editing the site

Open [Gorkha Pulse Studio](https://gorkhapulse.sanity.studio/) and sign in with
your Sanity project account. Choose a page or Site settings in the sidebar to
edit its copy or images. Services, Projects, and Insight articles have their
own lists. Use **Order** to control their placement, and **Publish** to make
changes available to the site.

A locally running Next.js development server reads published changes on refresh.
GitHub Pages serves a static snapshot. After the CMS integration is deployed,
run the **Deploy to GitHub Pages** workflow to rebuild the public site after
publishing changes in Studio.

To run Studio locally, use `npm run studio` and open `http://localhost:3333`.
The original copy and images are already imported into the production dataset.
The seed command is available for recovery and creates only missing records.

```sh
npx sanity login
npm run cms:seed
```

## GitHub Pages

The [GitHub Pages site](https://ishan2021.github.io/Gorkha-Pulse/) deploys from `main` using GitHub Actions. The workflow exports the site as static files and uses the repository’s Pages URL to set the asset and route prefix.
