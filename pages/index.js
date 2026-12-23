import Head from 'next/head';
import Link from 'next/link';

const featuredProjects = [
  {
    number: '01',
    category: 'AI systems · Workflow orchestration',
    title: 'Relay — AI Workflow Orchestrator',
    description:
      'A durable workflow engine with immutable run snapshots, crash recovery, approval gates, idempotent side effects, and AI-assisted workflow creation.',
    stack: 'Python / FastAPI / MongoDB / OpenRouter',
    href: 'https://github.com/mohankumar-markuli/Relay-AI-Workflow-Orchestrator',
  },
  {
    number: '02',
    category: 'Backend · Financial systems',
    title: 'Grade Wallet Ledger',
    description:
      'A wallet and transfer service built around double-entry accounting, idempotent writes, transactional consistency, risk review, and reconciliation.',
    stack: 'Node.js / Express / PostgreSQL',
    href: 'https://github.com/mohankumar-markuli/Grade-Wallet-Ledger',
  },
  {
    number: '03',
    category: 'AI systems · Retrieval',
    title: 'AI Resume Matching Agent',
    description:
      'A stateful recruiting assistant that combines semantic and BM25 retrieval with deterministic candidate ranking and explainable recommendations.',
    stack: 'Python / LangGraph / Chroma / Streamlit',
    href: 'https://github.com/mohankumar-markuli/AI-Resume-Matching-Agent',
  },
];

const milestones = [
  {
    period: 'Sep 2026 — Present',
    role: 'Associate · Learning and Development',
    organization: 'Infosys Limited · Mysore, India',
    note: 'Delivering GenAI, Agentic AI, prompt engineering, and Claude Code training; developing agentic ETA and evaluation tools for the internal GenAI certification track.',
  },
  {
    period: 'Dec 2020 — Jul 2022',
    role: 'Systems Engineer',
    organization: 'Infosys · Bengaluru, India',
    note: 'Worked across responsive learning products, analytics-led candidate screening, chatbot infrastructure, and technical enablement.',
  },
  {
    period: 'Feb 2020 — Mar 2020',
    role: 'Software Engineering Intern · Spring Boot',
    organization: 'Infosys · Mysore, India',
    note: 'Built ecommerce REST APIs with a controller-service-repository architecture and MySQL.',
  },
  {
    period: 'Jul 2019 — Aug 2019',
    role: 'Web Technologies & IoT Intern',
    organization: 'Adamos Technologies · Mysore, India',
    note: 'Prototyped an adaptive traffic-management system using Raspberry Pi, IR sensors, Python, and Firebase.',
  },
];

const featuredEmployers = [
  { name: 'Infosys Limited', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg', href: 'https://www.infosys.com/' },
  { name: 'Adamos Technologies', wordmark: 'ADAMOS' },
  { name: 'University of Liverpool', domain: 'liverpool.ac.uk', href: 'https://www.liverpool.ac.uk/' },
];

const ukEmployers = [
  { name: 'We Are ARC', href: 'https://www.wearearc.co.uk/', domain: 'wearearc.co.uk' },
  { name: 'The Jockey Club', href: 'https://www.thejockeyclub.co.uk/', domain: 'thejockeyclub.co.uk' },
  { name: 'The Torridon', href: 'https://www.thetorridon.com/', domain: 'thetorridon.com' },
  { name: 'Home Bargains', href: 'https://corporate.homebargains.co.uk/index.html', domain: 'homebargains.co.uk' },
  { name: 'B&M', href: 'https://www.bmstores.co.uk/', domain: 'bmstores.co.uk' },
  { name: 'The Open', href: 'https://www.theopen.com/venues', domain: 'theopen.com' },
  { name: 'Liverpool FC', href: 'https://www.liverpoolfc.com/', domain: 'liverpoolfc.com' },
  { name: 'Everton FC', href: 'https://www.evertonfc.com/', domain: 'evertonfc.com' },
  { name: 'Parkers Packaging', href: 'https://parkerspackaging.com/food-packaging-manufacturer/', domain: 'parkerspackaging.com' },
  { name: 'Land Rover Experience', href: 'https://www.landrover.co.uk/experiences/driving-experiences/uk/liverpool.html', domain: 'landrover.co.uk' },
  { name: 'Clark Events', href: 'https://www.clarkevents.co.uk/', domain: 'clarkevents.co.uk' },
];

function CompanyMarqueeRow({ employers, reverse = false }) {
  const repeatedEmployers = employers.concat(employers, employers);

  return (
    <div className="company-marquee-window">
      <div
        className="company-marquee-track"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[0, 1].map((group) => (
          <div className="company-marquee-group" key={group} aria-hidden={group === 1}>
            {repeatedEmployers.map((employer, index) => {
              const logo = employer.logo || (
                employer.domain
                  ? `https://www.google.com/s2/favicons?domain=${employer.domain}&sz=128`
                  : null
              );
              const content = (
                <>
                  {logo ? (
                    <img src={logo} alt="" loading="lazy" />
                  ) : (
                    <span className="company-wordmark" aria-hidden="true">{employer.wordmark}</span>
                  )}
                  <span className="company-name">{employer.name}</span>
                </>
              );

              return (
                <div
                  className="company-marquee-item"
                  key={`${group}-${index}-${employer.name}`}
                  aria-hidden={group === 1 || index >= employers.length}
                >
                  {employer.href ? (
                    <a className="company-marquee-link" href={employer.href} target="_blank" rel="noopener noreferrer" aria-label={employer.name}>
                      {content}
                    </a>
                  ) : (
                    <div className="company-marquee-link">{content}</div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function CompanyMarquee({ employers, label, rows = 1 }) {
  const employersPerRow = Math.ceil(employers.length / rows);

  return (
    <section className="company-marquee" aria-label={label}>
      <p className="eyebrow company-marquee-label">{label}</p>
      <div className="company-marquee-rows">
        {Array.from({ length: rows }, (_, row) => (
          <CompanyMarqueeRow
            key={row}
            employers={employers.slice(row * employersPerRow, (row + 1) * employersPerRow)}
            reverse={row % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const resumePath = `${process.env.NODE_ENV === 'production' ? '/portfolio' : ''}/Mohankumar.pdf`;

  return (
    <>
      <Head>
        <title>Mohankumar Markuli | Software Engineer &amp; AI Developer</title>
        <meta
          name="description"
          content="Mohankumar Markuli is a software engineer and AI developer building dependable backend systems, workflow orchestration, and retrieval-powered applications."
        />
        <meta property="og:title" content="Mohankumar Markuli | Software Engineer & AI Developer" />
        <meta
          property="og:description"
          content="Explore selected engineering work, experience, and projects across backend systems and applied AI."
        />
        <meta property="og:type" content="website" />
      </Head>

      <div className="portfolio-home">
        <section className="home-hero">
          <div className="home-hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Software Engineer · Applied AI</p>
            <h1>
              I build software
              <br />
              that <span className="gradient-text">earns trust.</span>
            </h1>
            <p className="hero-summary">
              I&apos;m Mohankumar — a backend-focused engineer working across reliable APIs,
              data-intensive systems, and AI products that are useful beyond a demo.
            </p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">Explore projects <span aria-hidden="true">↗</span></Link>
              <Link href="/contact" className="btn btn-secondary">Let&apos;s talk</Link>
              <a className="resume-link" href={resumePath} target="_blank" rel="noopener noreferrer">Resume ↗</a>
            </div>
            <div className="hero-location">
              <span>Based in India</span><span className="hero-separator">/</span>
              <span>MSc Business Analytics &amp; Big Data</span>
            </div>
          </div>

          <aside className="profile-panel" aria-label="Profile summary">
            <div className="profile-panel-top">
              <span>ENGINEERING PROFILE</span>
              <span>LIVERPOOL · 2023</span>
            </div>
            <div className="profile-identity">
              <img
                src={`${process.env.NODE_ENV === 'production' ? '/portfolio' : ''}/profile-pic.png`}
                alt="Portrait of Mohankumar Markuli"
                className="profile-photo"
              />
              <div>
                <h2>Mohankumar Markuli</h2>
                <p>Backend engineering · AI applications</p>
              </div>
            </div>
            <div className="profile-divider" />
            <dl className="profile-facts">
              <div><dt>FOCUS</dt><dd>Reliable systems &amp; applied AI</dd></div>
              <div><dt>EXPERIENCE</dt><dd>Infosys · Adamos Technologies</dd></div>
              <div><dt>EDUCATION</dt><dd>University of Liverpool</dd></div>
            </dl>
            <div className="profile-stack">
              <span>Python</span><span>Node.js</span><span>PostgreSQL</span><span>RAG</span>
            </div>
          </aside>
        </section>

        <CompanyMarquee employers={featuredEmployers} label="Featured organizations" />

        <div className="proof-strip" aria-label="Selected career highlights">
          <div><strong>80%</strong><span>less screening time through automated candidate filtering</span></div>
          <div><strong>23K–27K</strong><span>daily active learners analyzed for performance insights</span></div>
          <div><strong>200+</strong><span>GenAI, Agentic AI, prompt engineering, and Claude Code sessions delivered</span></div>
        </div>

        <section className="home-section" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / Selected work</p>
              <h2>Built to solve <span className="gradient-text">real problems.</span></h2>
            </div>
            <Link href="/projects" className="text-link">All 13 projects <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="featured-grid">
            {featuredProjects.map((project) => (
              <article className="featured-card" key={project.number}>
                <div className="featured-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="featured-card-bottom">
                  <span>{project.stack}</span>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section journey-section" id="journey">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / Experience</p>
              <h2>A foundation in <span className="gradient-text">engineering &amp; analytics.</span></h2>
            </div>
            <Link href="/experience" className="text-link">Full experience <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="journey-layout">
            <div className="timeline">
              {milestones.map((item) => (
                <article className="timeline-item" key={`${item.organization}-${item.period}`}>
                  <span className="timeline-point" />
                  <div className="timeline-heading">
                    <div><h3>{item.role}</h3><p>{item.organization}</p></div>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <p className="timeline-note">{item.note}</p>
                </article>
              ))}
            </div>
            <aside className="education-card">
              <p className="eyebrow">Education</p>
              <h3>University of Liverpool</h3>
              <p>MSc, Business Analytics and Big Data</p>
              <span>2022 — 2023 · Liverpool, United Kingdom</span>
              <div className="education-rule" />
              <h3>Rajeev Institute of Technology</h3>
              <p>BE, Computer Science and Engineering</p>
              <span>2016 — 2020 · Hassan, India</span>
              <Link href="/experience" className="text-link">Education &amp; details <span aria-hidden="true">↗</span></Link>
            </aside>
          </div>
        </section>

        <section className="home-cta">
          <p className="eyebrow">03 / Next chapter</p>
          <h2>Have a meaningful problem to solve?</h2>
          <p>I&apos;m open to conversations about backend engineering, applied AI, and thoughtful product work.</p>
          <Link href="/contact" className="btn btn-primary">Get in touch <span aria-hidden="true">↗</span></Link>
        </section>

        <CompanyMarquee
          employers={ukEmployers}
          label="Student part-time employers (thank you)"
          rows={2}
        />

      </div>
    </>
  );
}
