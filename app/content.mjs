export const contactEmail = 'info@gorkhapulse.com';
export const contactPhone = '981-0185998';
export const whatsappUrl = 'https://wa.me/9779810185998';

export const studioFacts = [
  { amount: '8', label: 'Disciplines' },
  { amount: '6', label: 'AI services' },
  { amount: '50+', label: 'Projects shipped' },
];

export const services = [
  {
    slug: 'websites', name: 'Web development', icon: 'web',
    summary: 'High-performance, responsive websites built for usability, speed and business growth.',
    detail: 'We plan the pages, design the experience, and build a responsive website around the information your visitors need.',
    examples: ['Design systems', 'CMS builds', 'E-commerce', 'Performance tuning'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    ai: 'Site search that answers in full sentences, an assistant trained on your own pages, alt text and meta descriptions generated as you publish, and landing content that adapts to where the visitor came from.',
  },
  {
    slug: 'custom-software', name: 'Software development', icon: 'software',
    summary: 'Custom digital products, platforms, portals, dashboards and internal business systems.',
    detail: 'We turn day-to-day requirements into software that fits your workflows and connects to the systems you already use.',
    examples: ['Web apps', 'Portals', 'Dashboards', 'APIs'],
    technologies: ['Node.js', 'NestJS', 'Laravel', 'PostgreSQL'],
    ai: 'Ask your dashboard a question in plain language and get the chart back. Use anomaly alerts, document-based form autofill and an in-app assistant for staff.',
  },
  {
    slug: 'ai-automation', name: 'AI & automation', icon: 'automation',
    summary: 'Intelligent workflows, assistants, document processing and AI integrations that cut operational load.',
    detail: 'We look for workflows with a clear bottleneck, then design automation with checkpoints where people can review and intervene.',
    examples: ['Workflow automation', 'Chatbots & assistants', 'Knowledge search', 'Predictive models'],
    technologies: ['n8n', 'Python', 'LLM APIs', 'pgvector'],
    ai: 'Agents, retrieval, extraction and forecasting, each shipped with a human checkpoint and a predictable monthly run cost.', core: true,
  },
  {
    slug: 'digital-transformation', name: 'Digital transformation', icon: 'transformation',
    summary: 'Modernising traditional processes and connecting fragmented systems into one infrastructure.',
    detail: 'We map your current tools, identify the gaps, and plan manageable changes that make information easier to use across teams.',
    examples: ['Systems audit', 'Migration', 'Integration', 'Roadmap'],
    technologies: ['Supabase', 'AWS', 'Cloudflare', 'Prisma'],
    ai: 'Read and structure historical paper and PDFs during migration, match duplicate customer records and use logs to identify time-consuming process steps.',
  },
  {
    slug: 'digital-marketing', name: 'Digital marketing', icon: 'megaphone',
    summary: 'Campaign strategy, performance marketing, content planning and measurable audience growth.',
    detail: 'Plan campaigns around the customers you want to reach and measure the response across channels.',
    examples: ['Strategy', 'Paid media', 'Analytics', 'Content'],
    technologies: ['GA4', 'Meta', 'Google Ads'],
    ai: 'Build audience segments from your CRM, forecast spend, test creative variants and score leads for follow-up.',
  },
  {
    slug: 'social-media-marketing', name: 'Social media marketing', icon: 'chat',
    summary: 'Content systems, creative campaigns, platform management and consistent brand presence.',
    detail: 'Build a content and campaign workflow your team can review and sustain across platforms.',
    examples: ['Content systems', 'Campaigns', 'Community', 'Reporting'],
    technologies: ['Meta', 'TikTok', 'LinkedIn', 'Buffer'],
    ai: 'Draft captions in your brand voice for approval, triage comments and messages, and pick posting times from engagement history.',
  },
  {
    slug: 'seo', name: 'SEO', icon: 'search',
    summary: 'Technical SEO, content optimisation, on-page structure and durable search visibility.',
    detail: 'Improve how search engines discover your site and how customers find useful answers on it.',
    examples: ['Technical SEO', 'On-page', 'Content', 'Audits'],
    technologies: ['Search Console', 'Schema', 'Core Web Vitals'],
    ai: 'Use search results to draft content briefs, generate schema at scale, suggest internal links and improve visibility in answer engines.',
  },
  {
    slug: 'graphic-design', name: 'Graphic design', icon: 'design',
    summary: 'Brand identity, marketing creatives, digital graphics and clear visual communication.',
    detail: 'Create a visual system and reusable assets for the channels your business uses.',
    examples: ['Brand identity', 'Creatives', 'Social assets', 'Print'],
    technologies: ['Figma', 'Illustrator', 'Photoshop'],
    ai: 'Explore concepts quickly, remove backgrounds, resize assets across formats and check campaign batches against your brand system.',
  },
];

export const process = [
  { name: 'Discover', detail: 'Understand your business, where work gets stuck, and what success should look like.' },
  { name: 'Strategise', detail: 'Agree on the scope, technical approach, and what to build first.' },
  { name: 'Design', detail: 'Map the experience and create the visual system and interactions.' },
  { name: 'Build', detail: 'Develop in stages so you can review working software and give feedback.' },
  { name: 'Integrate AI', detail: 'Automate work where it helps and keep a person in the loop when decisions need review.' },
  { name: 'Launch & grow', detail: 'Test, deploy, and monitor the platform, then improve it as your team uses it.' },
];

export const featuredWork = [
  { id: 'finance', name: 'GEMS Investment', category: 'Finance', year: 2025, title: 'Corporate website and shareholder management platform.', summary: 'A single portal replacing scattered spreadsheets and email threads.', tags: ['Software', 'Web', 'UX'], image: '/gems-investment.webp' },
  { id: 'education', name: 'Gantabya Foundation', category: 'Education', year: 2024, title: 'Education consultancy website and content platform.', summary: 'Structured content system that scaled from 12 to 200+ articles.', tags: ['Web', 'CMS', 'SEO'], image: '/gantabya-foundation.webp' },
  { id: 'services-industry', name: 'SewaSanjaal', category: 'Services', year: 2026, title: 'AI-powered service ecosystem.', summary: 'Automated matching and support across a multi-vendor network.', tags: ['AI', 'Software', 'UX'] },
];

export const projectQuestions = [
  { question: 'How long does a project take?', answer: 'Gorkha Pulse typically estimates four to eight weeks for a marketing website, three to five months for a custom platform, and two to six weeks for a focused AI automation. Timing is agreed during scoping.' },
  { question: 'Is AI actually worth it for a business our size?', answer: 'Look for a repetitive task someone spends several hours on each week, with data you already have in a system. Automation often pays back within a year for that kind of work. Tasks that only happen once a month rarely justify it.' },
  { question: 'Where does our data go?', answer: 'Into your own cloud account or a tenant we set up for you. We use zero-retention model providers, so your content is kept out of training. We agree on retention and redaction rules before systems are connected.' },
  { question: 'Do you work with Nepali language content?', answer: 'Yes. Chatbots, content systems, and document extraction can handle Nepali and Devanagari. We test the specific task on your documents during scoping.' },
  { question: 'What does an AI system cost to run monthly?', answer: 'For most small and midsize deployments, model and hosting costs range from a few thousand to a few tens of thousands of rupees a month, depending on volume. We calculate the per-run cost during scoping.' },
  { question: 'What happens after launch?', answer: 'We provide support, monitoring, and improvements. Documentation and runbooks give your team what it needs to take over.' },
];

export const insights = [
  {
    slug: 'choose-workflows-to-automate', category: 'AI automation', title: 'Which workflows are worth automating?', image: '/audience-operations.webp',
    summary: 'Start with repetitive work that takes real time and already uses data your team can access.',
    body: ['Write down how often the task runs, how long it takes, and which decisions need a person. That gives you a baseline for judging whether automation helps.', 'Start with one workflow. Agree on how to handle uncertain results, who reviews them, and which outcomes you will measure before expanding it.'],
  },
  {
    slug: 'plan-a-company-website', category: 'Website development', title: 'What to prepare before a website rebuild', image: '/audience-businesses.webp',
    summary: 'Make a short list of the questions customers ask and the actions they need to take.',
    body: ['Start by identifying which visitors the site serves and what they should be able to find. Review the existing pages and record important URLs so they can be preserved or redirected.', 'Bring your logo, content, contact details, and any approved examples of work. That helps the team design around real information and build a clear route to an inquiry.'],
  },
  {
    slug: 'scope-an-internal-tool', category: 'Custom software', title: 'How to scope an internal tool', image: '/audience-product-teams.webp',
    summary: 'Map the handoffs before deciding what the new tool should do.',
    body: ['Follow a single request from start to finish. Identify the people, spreadsheets, and applications involved and where information tends to go missing.', 'Pick the smallest workflow the team can test with real work. Review what improves and what remains manual before you commit to additional features.'],
  },
  {
    slug: 'prepare-for-launch', category: 'Delivery', title: 'What to check before launching a digital project', image: '/hero-studio.webp',
    summary: 'Agree on the launch checks, ownership, and support before the handover.',
    body: ['Test the tasks that matter on the devices people use. Confirm who can access the system, which links or integrations must work, and how the team will report problems.', 'Keep documentation and runbooks where the team can find them. Agree on who will monitor the product and how feedback will be turned into post-launch improvements.'],
  },
];

export const audiences = [
  {
    id: 'businesses', name: 'Businesses ready to grow', visual: 'growth', image: '/audience-businesses.webp',
    summary: 'Make it easier for customers to find you, understand what you offer, and take the next step.',
    href: '/services/websites', action: 'Explore website development',
  },
  {
    id: 'product-teams', name: 'Teams building digital products', visual: 'product', image: '/audience-product-teams.webp',
    summary: 'Turn a product idea or an awkward workflow into software built around the people who use it.',
    href: '/services/custom-software', action: 'Explore custom software',
  },
  {
    id: 'operations-teams', name: 'Teams improving operations', visual: 'operations', image: '/audience-operations.webp',
    summary: 'Connect the systems you already use and automate manual work where it makes a measurable difference.',
    href: '/services/ai-automation', action: 'Explore AI and automation',
  },
];

export const examples = [
  { title: 'A clearer path to an inquiry', category: 'Website development', detail: 'A service business could make its offerings easier to compare and give every visitor a clear way to contact the right team.' },
  { title: 'One view of daily operations', category: 'Custom software', detail: 'An internal dashboard could bring orders, statuses, and handoffs together so teams spend less time chasing updates.' },
  { title: 'Less manual document intake', category: 'AI & automation', detail: 'An intake tool could gather details from incoming documents and send uncertain items to a person for review.' },
];
