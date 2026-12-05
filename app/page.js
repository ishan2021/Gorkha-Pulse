import Link from 'next/link';
import Image from 'next/image';
import Motion from './components/motion';
import { ContactBanner, InsightGrid, ProjectGrid } from './components/site';
import ServiceCarousel from './components/service-carousel';
import { AiServices, CapabilitiesMap, ProcessSection, ServiceCatalog, Testimonials, WhoWeAre, WhyGorkhaPulse } from './components/studio-sections';
import ProjectEstimator from './components/project-estimator';
import InquiryForm from './components/inquiry-form';
import { audiences, contactPhone, projectQuestions, services, studioFacts, whatsappUrl } from './content';
import { publicPath } from './public-path';

const credibility = ['Based in Nepal, building globally', 'Strategy to deployment', 'Modern engineering stack', 'Long-term digital partnership', 'AI-powered automation'];
const heroTopics = ['Web', 'Software', 'AI & automation', 'Transformation', 'Marketing', 'Social', 'SEO', 'Design'];

export default function Home() {
  return (
    <Motion>
      <div className="opening shell">
        <section className="hero hero-layout" aria-labelledby="hero-title">
          <div className="hero-media" aria-hidden="true">
            <Image src={publicPath('/hero-studio.webp')} alt="" fill preload sizes="100vw" />
          </div>
          <div className="hero-copy">
            <div>
                <p className="eyebrow hero-label"><span /> Kathmandu, Nepal · Building globally</p>
              <h1 id="hero-title">Technology built to move business <em>forward.</em></h1>
              <dl className="hero-facts">
                {studioFacts.map(({ amount, label }) => <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>)}
              </dl>
            </div>
            <div className="hero-action">
              <p className="lead">GorkhaPulse Tech builds high-performance websites, custom software and AI automation for ambitious businesses, from strategy through deployment.</p>
              <div className="hero-links">
                <Link className="nav-action" href="/contact">Start a project<span aria-hidden="true">↗</span></Link>
                <a className="text-link" href="#featured-work">Explore our work</a>
              </div>
              <p className="hero-disciplines">Strategy · Design · Engineering · AI · Growth</p>
              <ul className="hero-topics">{heroTopics.map((label, index) => <li key={label}><Link href={index === 2 ? '#ai' : `/services/${services[index].slug}`}>{label}</Link></li>)}</ul>
            </div>
          </div>
        </section>
        <div className="credibility" id="credibility">
          <div className="credibility-track">
            {[false, true].map(copy => <ul key={String(copy)} aria-hidden={copy || undefined}>{credibility.map(text => <li key={text}>{text}</li>)}</ul>)}
          </div>
        </div>
        <section className="problem-panel" aria-labelledby="problem-title" data-problem-panel>
          <div className="problem-main">
            <p className="eyebrow">The problem</p>
            <h2 id="problem-title">Good ideas get stuck between strategy and delivery.</h2>
          </div>
          <ul className="problem-points">
            <li><h3>Connected from the start</h3><p>We plan, design, and build as one team so decisions carry through to the finished product.</p></li>
            <li><h3>Built for everyday work</h3><p>We connect the systems your team relies on and use automation where it removes real work.</p></li>
          </ul>
        </section>
      </div>

      <section id="who-we-build-for" className="section audience-section" aria-labelledby="audience-title">
        <div className="shell audience-layout">
          <div className="audience-heading">
            <p className="eyebrow">Who we build for</p>
            <h2 id="audience-title">Built around the work you do.</h2>
            <p>From reaching new customers to improving internal operations, we build around what your business needs next.</p>
          </div>
          <div className="audience-list" data-audience-list>
            {audiences.map(({ id, name, summary, href, action, visual, image }) => (
              <article className="audience-card" data-audience={visual} key={id} id={id}>
                <div className="audience-image" aria-hidden="true">
                  <div className="audience-art" data-audience-art>
                    <Image src={publicPath(image)} alt="" fill sizes="(max-width: 767px) 88vw, 33vw" />
                  </div>
                </div>
                <div className="audience-copy" data-audience-copy>
                  <h3>{name}</h3>
                  <p>{summary}</p>
                  <Link href={href} className="nav-action">{action}<span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhoWeAre home />
      <section id="services" className="section what-we-do" aria-labelledby="services-title" data-reveal>
        <div className="shell">
          <div className="section-heading what-we-do-heading" data-item>
            <div><p className="eyebrow">What we do</p><h2 id="services-title">Capabilities, end to end.</h2></div>
            <Link className="text-link" href="/services">View all services</Link>
          </div>
          <p className="service-intro">Eight disciplines, one team. Explore what each service delivers, the tools behind it and where AI helps.</p>
          <ServiceCarousel />
          <details className="service-directory">
            <summary>Compare deliverables and technologies<span aria-hidden="true" /></summary>
            <ServiceCatalog />
          </details>
        </div>
      </section>
      <AiServices />

      <section id="featured-work" className="section use-cases">
        <div className="shell" id="work">
          <div className="section-heading featured-heading">
            <div><p className="eyebrow">Selected work</p><h2>Work that ships and performs.</h2></div>
            <Link className="text-link" href="/work">View projects and use cases</Link>
          </div>
          <ProjectGrid linked />
        </div>
      </section>

      <section className="section results-section" aria-labelledby="results-title">
        <div className="shell">
          <header className="reference-heading"><p className="eyebrow">Results</p><h2 id="results-title">From capabilities to projects shipped.</h2></header>
          <dl className="result-facts" data-results>
            {studioFacts.map(({ amount, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><span className="sr-only">{amount}</span><span aria-hidden="true" data-result-amount>{amount}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProcessSection />
      <CapabilitiesMap />
      <WhyGorkhaPulse />
      <Testimonials />

      <section className="section insights-section" data-reveal aria-labelledby="insights-title">
        <div className="shell">
          <header className="reference-heading"><p className="eyebrow">Insights</p><h2 id="insights-title">Plan your next digital project.</h2><p>Short guides based on how Gorkha Pulse scopes websites, software, automation, and launch.</p></header>
          <InsightGrid />
        </div>
      </section>

      <section id="estimate" className="section estimate-section" aria-labelledby="estimate-title" data-reveal>
        <div className="shell">
          <header className="section-heading" data-item>
            <div><p className="eyebrow">Project estimate</p><h2 id="estimate-title">Get an indicative scope in thirty seconds.</h2></div>
            <p>Tell us what you need to get the rough sizing we would give on a first call. Final quotes follow a discovery conversation.</p>
          </header>
          <div className="estimate-layout">
            <ProjectEstimator />
            <div className="estimate-contact" id="contact">
              <h3>Have an idea worth building?</h3>
              <p>Tell us what you want to achieve. We’ll help turn it into a practical digital system and reply within one working day.</p>
              <InquiryForm />
              <p className="inquiry-alternative">Prefer WhatsApp? <a className="text-link" href={whatsappUrl}>{contactPhone}</a></p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section questions-section" aria-labelledby="questions-title">
        <div className="shell questions-layout">
          <div className="questions-heading">
            <p className="eyebrow">FAQ</p>
            <h2 id="questions-title">What clients ask on the first call.</h2>
            <p>If yours is not here, ask us directly before you commit.</p>
            <a className="text-link" href="#contact">Ask us a question</a>
          </div>
          <div className="questions-list">
            {projectQuestions.map(({ question, answer }, index) => (
              <details name="project-questions" key={question} open={index === 0}>
                <summary>{question}<span aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ContactBanner booking />
    </Motion>
  );
}
