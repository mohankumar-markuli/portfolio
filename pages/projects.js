import Head from 'next/head';
import { useState } from 'react';

const projects = [
  {
    title: 'Relay — AI Workflow Orchestrator',
    category: 'AI & Workflow',
    description: 'A durable AI-first workflow platform with immutable run snapshots, recoverable execution, idempotent side effects, approval gates, rate limits, and a natural-language workflow compiler.',
    tags: ['Python', 'FastAPI', 'MongoDB', 'OpenRouter', 'Streamlit'],
    githubUrl: 'https://github.com/mohankumar-markuli/Relay-AI-Workflow-Orchestrator',
    demoUrl: 'https://airtribe-relay.streamlit.app/',
  },
  {
    title: 'AI Resume Matching Agent',
    category: 'AI & Workflow',
    description: 'A LangGraph recruiting assistant that parses job requirements, searches resumes with Chroma and BM25, ranks candidates deterministically, and explains strengths and gaps.',
    tags: ['Python', 'LangGraph', 'Chroma', 'BM25', 'Streamlit'],
    githubUrl: 'https://github.com/mohankumar-markuli/AI-Resume-Matching-Agent',
  },
  {
    title: 'RAG-Based Profile Matching',
    category: 'AI & Workflow',
    description: 'A resume-matching pipeline that processes PDFs, creates a persistent ChromaDB index, combines semantic retrieval with BM25, and returns scored matches with generated reasoning.',
    tags: ['Python', 'LangChain', 'ChromaDB', 'Hugging Face', 'BM25'],
    githubUrl: 'https://github.com/mohankumar-markuli/RAG-Based-Profile-matching',
  },
  {
    title: 'LLM File System Assistant',
    category: 'AI & Workflow',
    description: 'A tool-calling assistant that lists and reads local documents, searches with context, and writes summaries, with an interactive Streamlit document explorer.',
    tags: ['Python', 'LangChain', 'LLM tools', 'RAG', 'Streamlit'],
    githubUrl: 'https://github.com/mohankumar-markuli/llm-file-system-assistant',
  },
  {
    title: 'Airtribe Task Manager',
    category: 'Backend & Platforms',
    description: 'A collaborative task API with teams, projects, comments, attachments, real-time Socket.io notifications, task search, and AI-assisted descriptions.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'OpenRouter'],
    githubUrl: 'https://github.com/mohankumar-markuli/airtribe-task-manager',
  },
  {
    title: 'Grade Wallet Ledger',
    category: 'Backend & Platforms',
    description: 'A wallet and transfer service using double-entry accounting, atomic ledger and balance updates, idempotent requests, risk review, and independent reconciliation.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Jest', 'Docker'],
    githubUrl: 'https://github.com/mohankumar-markuli/Grade-Wallet-Ledger',
  },
  {
    title: 'FinEdge',
    category: 'Backend & Platforms',
    description: 'A personal finance API for authenticated transaction management, filtering, pagination, and income, expense, and trend analytics.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Aggregation'],
    githubUrl: 'https://github.com/mohankumar-markuli/FinEdge',
  },
  {
    title: 'Virtual Event Management Platform',
    category: 'Backend & Platforms',
    description: 'An event API with role-based access, event registration and cancellation, duplicate-registration prevention, email notifications, and automated tests.',
    tags: ['Node.js', 'Express', 'MongoDB', 'RBAC', 'Jest'],
    githubUrl: 'https://github.com/mohankumar-markuli/Virtual-Event-Management-Platform',
  },
  {
    title: 'News Aggregator API',
    category: 'Backend & Platforms',
    description: 'A personalized news backend combining external news feeds and in-memory caching with user preferences, article search, and read/favorite tracking.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Axios', 'Node-Cache'],
    githubUrl: 'https://github.com/mohankumar-markuli/News-Aggregator-API',
  },
  {
    title: 'devTinder Backend',
    category: 'Backend & Platforms',
    description: 'A developer matchmaking API with signup and login, profile and connection management, a feed, and interested/ignore/accept/reject request flows.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'REST API'],
    githubUrl: 'https://github.com/mohankumar-markuli/devTinder-Backend',
  },
  {
    title: 'devTinder Web',
    category: 'Backend & Platforms',
    description: 'A React single-page client for developer matching, including login, protected navigation, profile editing, connection requests, and connection views.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'React Router'],
    githubUrl: 'https://github.com/mohankumar-markuli/devTinder-web',
  },
  {
    title: 'Smart Parking Lot System',
    category: 'Systems & IoT',
    description: 'An object-oriented parking domain model with multi-floor availability, vehicle-aware spot allocation, ticketing, checkout, and interchangeable allocation and pricing strategies.',
    tags: ['TypeScript', 'Object-oriented design', 'Strategy pattern', 'LLD'],
    githubUrl: 'https://github.com/mohankumar-markuli/Smart-Parking-Lot-System',
  },
  {
    title: 'Advanced Traffic Management System',
    category: 'Systems & IoT',
    description: 'An academic proof of concept that uses IR sensors and a Raspberry Pi to adapt traffic signals to vehicle density and send status data to the cloud.',
    tags: ['IoT', 'Raspberry Pi', 'Infrared sensors', 'Python', 'Google Cloud'],
    githubUrl: 'https://github.com/mohankumar-markuli/BE-Academic-Final-Project',
  },
];

const categories = ['All', 'AI & Workflow', 'Backend & Platforms', 'Systems & IoT'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const visibleProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <Head>
        <title>Projects | Mohankumar Markuli</title>
        <meta
          name="description"
          content="Explore 13 software engineering projects spanning durable AI workflows, backend platforms, financial systems, RAG, and IoT."
        />
      </Head>

      <section className="projects-page">
        <div className="projects-intro">
          <p className="eyebrow">Selected engineering work · 13 repositories</p>
          <h1>Ideas, made <span className="gradient-text">operational.</span></h1>
          <p>Projects drawn from my GitHub repositories, described from their READMEs. Browse across applied AI, backend engineering, and systems design.</p>
        </div>

        <div className="project-filters" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-chip ${activeCategory === category ? 'filter-chip-active' : ''}`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
          <span className="project-count">{visibleProjects.length} projects</span>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-entry" key={project.githubUrl}>
              <div className="project-entry-heading">
                <span className="project-category">{project.category}</span>
                <span className="project-entry-mark" aria-hidden="true">↗</span>
              </div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="project-entry-links">
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>
                )}
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
