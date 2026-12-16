import {
  audiences, contactEmail, contactPhone, examples, featuredWork, insights, process,
  projectQuestions, services, studioFacts, whatsappUrl,
} from '../app/content.mjs';

const heading = (label, title, description) => ({ label, title, description });
const pageHeading = (label, title, description) => ({ ...heading(label, title, description), image: null });
const seo = (title, description) => ({ title, description });
const card = (title, detail, icon) => ({ title, detail, ...(icon && { icon }) });

const testimonials = [
  { quote: 'They understood the business before they wrote a single line of code. The platform we shipped still holds up two years on.', name: 'Satish Prasad Bhatt', role: 'Chairperson · GEMS Investment' },
  { quote: 'One team from strategy to launch meant nothing got lost in translation. Fast, clear, and genuinely invested in the outcome.', name: 'Dashrath Singh Saud', role: 'CEO · Gantabya Foundation' },
  { quote: 'The automation they built quietly removed hours of manual work every week. It just runs.', name: 'Dilip Singh Karki', role: 'Operations Lead · Client · Services' },
];
const studioImage = '/hero-studio.webp';

export const singletons = {
  settings: {
    seo: seo('Gorkha Pulse | Websites, Software & AI Automation', 'GorkhaPulse Tech builds websites, custom software, and AI automation for businesses from Kathmandu, Nepal.'),
    titleSuffix: 'Gorkha Pulse',
    brand: { name: 'GorkhaPulse', suffix: 'Tech', logo: '/gorkhapulse-mark-160.webp', favicon: '/gorkhapulse-favicon.png' },
    pageImage: studioImage,
    contact: { email: contactEmail, phone: contactPhone, phoneLink: '+9779810185998', whatsappUrl, location: 'Kathmandu, Nepal', instagramUrl: 'https://www.instagram.com/gorkhapulse', linkedinUrl: 'https://www.linkedin.com/company/gorkhapulse' },
    actions: { startProject: 'Start a project', contact: 'Contact us', menu: 'Menu', closeMenu: 'Close', skipLink: 'Skip to content', talkToTeam: 'Talk to our team' },
    navigation: {
      solutions: { label: 'Solutions', title: 'Find the right solution for your team', intro: 'Explore what we build for growing businesses, product teams, and operations teams.', overviewLabel: 'Who we build for' },
      industries: { label: 'Industries', title: 'Explore our sector experience', intro: 'See how we have built websites, software, and automation across different sectors.', overviewLabel: 'View selected work', servicesLabel: 'Service marketplaces' },
      services: { label: 'Services', title: 'Technology, from strategy to launch', intro: 'Find the right team for your website, software, or automation project.', overviewLabel: 'All services' },
      company: { label: 'Company', title: 'Get to know Gorkha Pulse', intro: 'Meet our studio in Kathmandu and explore our work.', overviewLabel: 'About Gorkha Pulse', about: 'Who we are', work: 'Selected work', capabilities: 'Capabilities', estimate: 'Project estimate', faq: 'Project questions', contact: 'Contact' },
      insights: 'Insights',
    },
    banner: { title: 'Let’s build what’s next.', description: 'Bring one idea or one stubborn workflow to a 45-minute conversation about scope, cost and where AI fits.' },
    footer: {
      tagline: 'Building intelligent digital systems for ambitious businesses.',
      conversationPrompt: 'Tell us what you’re building.',
      conversationLink: 'Start a conversation',
      pagesTitle: 'Pages',
      contactTitle: 'Get in touch',
      copyright: '© 2026 GorkhaPulse Tech. All rights reserved.',
      locationLine: 'Based in Nepal. Building globally.',
      links: { home: 'Home', about: 'About us', services: 'Services', work: 'Selected work', capabilities: 'Capabilities', insights: 'Insights', contact: 'Contact us', estimate: 'Project estimate' },
    },
    notFound: { heading: pageHeading('404', 'Page not found', 'This address may have changed.'), back: 'Back to the homepage' },
  },
  home: {
    hero: {
      ...heading('Kathmandu, Nepal · Building globally', 'Built for Growth', 'GorkhaPulse Tech builds high-performance websites, custom software and AI automation for ambitious businesses, from strategy through deployment.'),
      image: studioImage,
      facts: studioFacts.map((fact, index) => ({ ...fact, shortLabel: ['Disciplines', 'AI Services', 'Projects'][index] })),
    },
    problem: {
      label: 'The problem',
      title: 'Good ideas get stuck between strategy and delivery. We build the digital foundations businesses grow on.',
      points: [
        card('Connected from the start', 'We plan, design, and build as one team so decisions carry through to the finished product.'),
        card('Built for everyday work', 'We connect the systems your team relies on and use automation where it removes real work.'),
      ],
    },
    trusted: { title: 'TRUSTED BY MANY,', emphasis: 'AND YOU', names: ['GEMS Investment', 'Gantabya Foundation', 'Client · Services', 'GorkhaPulse Tech'] },
    audience: {
      heading: heading('Who we build for', 'Built around the work you do.', 'From reaching new customers to improving internal operations, we build around what your business needs next.'),
      cards: audiences.map((item, index) => ({
        ...item,
        label: ['Growing businesses', 'Product teams', 'Operations teams'][index],
        action: ['Website solutions', 'Software solutions', 'AI & automation'][index],
      })),
    },
    delivery: {
      heading: heading('How we deliver', 'One team. From idea to impact.', 'Strategy, design, engineering, AI and growth. Connected from the first business question to a shipped, maintained product.'),
      stages: [
        card('Strategy', 'Define the audience, constraints and business outcome first.', 'target'),
        card('Design', 'Build the interface, structure and visual system around how people use it.', 'design'),
        card('Engineering', 'Write reliable, documented code using tools chosen for longevity.', 'code'),
        card('Launch', 'Ship a working product, with the documentation and support your team needs.', 'send'),
        card('Growth', 'Improve search, campaigns and the product once it is live and measurable.', 'growth'),
      ],
    },
    why: {
      heading: heading('Why GorkhaPulse', 'Why teams build with us and stay.', 'Business-focused technology. Strategy and execution, one team. Custom systems built around the people who use them.'),
      topics: ['Getting started', 'Seniority', 'Design, code & AI', 'Pricing', 'Communication', 'Flexibility', 'Built to scale', 'Long-term ownership'],
    },
    work: { label: 'Our work', action: 'View full project', fallbackImage: studioImage },
    results: {
      heading: heading('Our studio', 'Eight disciplines. One team.', 'A multidisciplinary studio pairing sharp strategy with serious engineering, rooted in Nepal and building globally.'),
      facts: [studioFacts[2], studioFacts[0], studioFacts[1], { amount: '1', label: 'Connected team' }],
    },
    services: { heading: heading('What we do', 'Capabilities, end to end.', 'Eight disciplines, one team. Explore what each service delivers and where AI helps your business.'), action: 'Explore all services', cardAction: 'Learn More', cardChip: 'Built for your business' },
    testimonials: heading('Testimonial', 'Built on trust. Made to last.', 'Partnerships built around real challenges, clear communication, and digital systems that work in everyday business.'),
    insights: { heading: pageHeading('Insights', 'Perspectives for building better.', 'Practical ideas on websites, software, automation and the work behind a successful digital project.'), action: 'Read Article' },
    faq: { heading: heading('FAQ', 'Questions? We have answers.', 'What clients ask on the first call. If yours is not here, ask us directly before you commit.'), questions: projectQuestions },
  },
  about: {
    seo: seo('About', 'Meet GorkhaPulse Tech, a digital product studio based in Kathmandu, Nepal.'),
    heading: pageHeading('About Gorkha Pulse', 'Digital foundations businesses grow on.', 'A multidisciplinary studio pairing sharp strategy with serious engineering, from the first business question to a shipped, maintained product.'),
    studio: {
      heading: heading('Who we are', 'We do more than build websites. We build the digital foundations businesses grow on.', 'GorkhaPulse Tech is a multidisciplinary studio pairing sharp strategy with serious engineering. We work end to end, from the first business question to a shipped, maintained product. We use AI where it takes repetitive work off your team’s plate.'),
      principles: [
        card('End-to-end delivery', 'Strategy, design, build and AI under one roof.', 'workflow'),
        card('Multidisciplinary', 'Web, software, AI, marketing and brand.', 'software'),
        card('Built to scale', 'Maintainable systems your team can grow with.', 'growth'),
        card('Long-term support', 'A partner for launch, maintenance and improvements.', 'support'),
      ],
      action: 'See what we do',
      modelTitle: 'Operating model',
      model: [
        card('Strategy', 'Define the audience, constraints and business outcome first.', 'target'),
        card('Design', 'Build the interface, structure and visual system around how people use it.', 'design'),
        card('Engineering', 'Write reliable, documented code using tools chosen for longevity.', 'code'),
        card('AI', 'Use models where they remove repetitive work, with a human checkpoint.', 'automation'),
        card('Growth', 'Improve search, campaigns and the product once it is live and measurable.', 'growth'),
      ],
    },
    why: {
      heading: heading('Why Gorkha Pulse', 'Why teams build with us and stay.'),
      reasons: [
        card('Business-focused technology', 'Every technical decision maps to a business outcome.'),
        card('Strategy and execution, one team', 'The people who plan the project are the people who build it.'),
        card('Custom systems', 'We design around your workflow and the people who use it.'),
        card('Transparent communication', 'Clear scope, honest timelines and visible progress at every stage.'),
        card('AI where it pays back', 'We look for the simplest tool that produces the result you need.'),
        card('Local insight, global standards', 'Rooted in Nepal and building to the standards international products are held to.'),
      ],
    },
    testimonialsTitle: 'In their words.',
    testimonials,
  },
  servicesPage: {
    seo: seo('Services', 'Explore all eight Gorkha Pulse disciplines across web, software, AI, transformation, marketing, search and design.'),
    heading: pageHeading('Services', 'What we build, and how.', 'Eight disciplines, one team, with strategy, design and engineering under one roof.'),
    catalog: { title: 'Capabilities, end to end.', description: 'Explore each service’s deliverables and technologies, and where AI helps.', cardLink: 'Explore service', detailLink: 'Explore' },
    detail: { title: 'What we can build', deliverables: 'Deliverables', technologies: 'Technologies', core: 'Core discipline', ai: 'AI inside', exploreAi: 'Explore the six AI-powered services', allServices: 'All services' },
  },
  workPage: {
    seo: seo('Work and use cases', 'Explore projects and practical use cases from Gorkha Pulse.'),
    heading: pageHeading('Selected work', 'Work that ships and performs.', 'Explore the platforms, products and systems we’ve built end to end, from the first strategy call to live release.'),
    projectsTitle: 'Selected projects',
    examplesTitle: 'Illustrative use cases',
    examples,
  },
  capabilities: {
    seo: seo('Capabilities', 'See how Gorkha Pulse works and the technology behind its websites, software and AI automation.'),
    heading: pageHeading('Capabilities', 'How we work, and what we build with.', 'A clear process from first conversation to long-term growth, backed by tools chosen for reliability and longevity.'),
    process: { heading: heading('How we work', 'A process with a measurable pulse.', 'Six stages, each with work you can review and sign off, from kickoff through launch and ongoing support.'), stages: process },
    stack: {
      heading: heading('Capabilities map', 'The stack behind the work.', 'We pick tools for reliability and longevity, based on what each project needs.'),
      groups: [
        { name: 'Frontend', tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Motion & SVG'], icon: 'web' },
        { name: 'Backend', tools: ['Node.js', 'NestJS', 'PHP', 'Laravel', 'Django', 'REST & GraphQL'], icon: 'server' },
        { name: 'CMS & Commerce', tools: ['WordPress', 'WooCommerce', 'Sanity', 'Headless CMS'], icon: 'services-industry' },
        { name: 'Data & Infrastructure', tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Prisma', 'Vercel', 'Cloudflare', 'AWS'], icon: 'database' },
        { name: 'Automation & AI', tools: ['n8n', 'LLM APIs', 'pgvector / embeddings', 'Workflow automation', 'Chatbot integration', 'Python & OCR', 'Evaluation harnesses'], icon: 'automation' },
      ],
    },
  },
  insightsPage: {
    seo: seo('Insights', 'Practical guides from Gorkha Pulse on websites, software, automation, and launch.'),
    heading: pageHeading('Insights', 'Plan your next digital project.', 'Short guides for businesses planning a website, software project, or AI workflow.'),
    guidesTitle: 'Project guides',
    allInsights: 'All insights',
  },
  contactPage: {
    seo: seo('Contact', 'Talk to Gorkha Pulse about a website, software, or AI automation project.'),
    heading: pageHeading('Get in touch', 'Have an idea worth building?', 'Tell us about your project and we’ll get back to you within one business day.'),
    form: { heading: 'Tell us about your project', title: 'Project title', name: 'Full name', email: 'Email address', phone: 'Phone (optional)', budget: 'Budget range (optional)', message: 'Tell us about the project', submit: 'Open email draft', draftExplanation: 'Review and send the message in your email app.', draftLink: 'Open the draft again' },
    details: { heading: 'Contact details', email: 'Email', phone: 'Phone', location: 'Location', whatsapp: 'Message us on WhatsApp' },
    estimate: {
      label: 'Project estimate',
      title: 'An indicative scope in thirty seconds.',
      description: 'Final quotes follow a discovery conversation.',
      calculator: {
        project: { name: 'What you need', heading: 'What are you building?', hint: 'Pick the closest match.', options: { website: 'Website', portal: 'Web app / portal', automation: 'AI automation', product: 'AI product' } },
        scale: { name: 'Project scale', heading: 'How big is the scope?', hint: 'Consider how much of the business it touches.', options: { small: 'Small', medium: 'Medium', large: 'Large / multi-system' } },
        features: { name: 'Features', heading: 'Anything extra?', hint: 'Select all that apply.', options: { design: 'Brand & design system', integrations: 'Integrations', support: 'Ongoing support', content: 'Content & SEO' } },
        timeline: { name: 'Timeline', heading: 'When do you need it live?', hint: 'A tighter timeline may need a larger team.', options: { flexible: 'Flexible', fixed: 'Fixed date', urgent: 'As soon as possible' } },
        result: {
          label: 'Your indicative estimate',
          title: 'Indicative investment',
          weeks: 'Weeks',
          people: 'People on it',
          range: 'Indicative range',
          description: 'Final scope, timeline and price come from a discovery call. Nepali clients can be quoted in NPR for the same scope.',
        },
        buttons: { back: 'Back', next: 'Continue', submit: 'See estimate', reset: 'Start over' },
      },
    },
  },
};

const serviceImages = ['/audience-businesses.webp', '/audience-product-teams.webp', '/audience-operations.webp', studioImage];

export const collections = {
  service: services.map((entry, index) => ({
    ...entry,
    image: serviceImages[index % serviceImages.length],
    core: entry.core ?? false,
    order: (index + 1) * 10,
  })),
  project: featuredWork.map((entry, index) => ({ ...entry, image: entry.image ?? null, order: (index + 1) * 10 })),
  insight: insights.map((entry, index) => ({ ...entry, order: (index + 1) * 10 })),
};

export const singletonId = (type) => `gp-${type}`;
export const entryId = (type, entry) => `gp-${type}-${entry.slug || entry.id}`;
