import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { articles, posts, projects } from './content';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/nunito-sans';
import './styles.css';
import RotatingIntro from './RotatingIntro.jsx';
import { circuits } from './Circuit.jsx';
import Leadership from './Leadership.jsx';
import { getArticleHeadings, headingId } from './article-headings.js';

const email = 'deepak@cse.iitd.ac.in';
const external = { target: '_blank', rel: 'noopener noreferrer' };
const Arrow = () => <span aria-hidden="true">↗</span>;

function Icon({ name, size = 19 }) {
  const paths = {
    piano: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 5v14M12 5v14M17 5v14M9.5 5v7M14.5 5v7" /></>,
    mountain: <><path d="m2 20 8-15 5 9 3-5 4 11H2Z" /><path d="m7 11 3 2 3-2" /></>,
    coffee: <><path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm12 1h2a3 3 0 0 1 0 6h-2M7 3v3m4-3v3M2 22h18" /></>,
    sport: <><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6c7 0 12.8 5.8 12.8 12.8M18.4 5.6c-7 0-12.8 5.8-12.8 12.8M3 12h18M12 3v18" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3 21v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v2" /></>,
    top: <><path d="m6 12 6-6 6 6M12 6v15M5 3h14" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>,
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .2-2-1-3 4-.4 7-2 7-6 0-2-.6-3-2-4 .4-1 .4-3-.2-4-2 0-3 1-4 2a14 14 0 0 0-7 0C7 2 5 1 4 1c-.6 1-.6 3-.2 4C2.5 6 2 7 2 9c0 4 3 5.6 7 6-1 1-1 2-1 3v4" /></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
    moon: <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M15 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Header({ route, theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  return <header className="header"><div className="nav-shell">
    <a className="brand" href="#" aria-label="Deepak Singh home"><span className="wordmark">ds<span>.</span></span><span className="header-name">Deepak Singh</span></a>
    <nav id="navigation" className={open ? 'open' : ''} aria-label="Main navigation">{[['about','About'],['education','Education'],['projects','Projects'],['writing','Writing'],['contact','Contact']].map(([id,label]) => <a key={id} href={`#${id}`} aria-current={route === id ? 'location' : undefined}>{label}</a>)}</nav>
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
    <button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? 'Close −' : 'Menu +'}</button>
  </div></header>;
}

function ConnectLinks() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (!copied && !failed) return; const timer = setTimeout(() => { setCopied(false); setFailed(false); }, 3500); return () => clearTimeout(timer); }, [copied, failed]);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); } catch { setFailed(true); } };
  return <div className="contact-shortcuts" aria-label="Connect with Deepak">
    <span className="shortcut-wrap"><button className="contact-shortcut" onClick={copyEmail} aria-label="Copy email address"><Icon name="mail" size={17} /><span>Email</span></button><span className="shortcut-tooltip" role="tooltip">{copied ? 'Copied!' : failed ? email : `${email} · Click to copy`}</span></span>
    <span className="shortcut-wrap"><a className="contact-shortcut" href="https://github.com/Deepak91168" {...external}><Icon name="github" size={17} /><span>GitHub</span></a><span className="shortcut-tooltip" role="tooltip">github.com/Deepak91168</span></span>
    <span className="shortcut-wrap"><a className="contact-shortcut" href="https://www.linkedin.com/in/deepak91168/" {...external}><Icon name="linkedin" size={17} /><span>LinkedIn</span></a><span className="shortcut-tooltip" role="tooltip">linkedin.com/in/deepak91168</span></span>
    <span className="sr-only" role="status">{copied ? 'Email copied' : failed ? `Copy unavailable. Email: ${email}` : ''}</span>
  </div>;
}

function CopyEmail() {
  const [status, setStatus] = useState('');
  useEffect(() => { if (!status) return; const timer = setTimeout(() => setStatus(''), 3500); return () => clearTimeout(timer); }, [status]);
  const copy = async () => { try { await navigator.clipboard.writeText(email); setStatus('Email copied'); } catch { setStatus('Please select the email address to copy it.'); } };
  return <div className="email-actions"><a className="email-link" href={`mailto:${email}`}>{email} <Arrow /></a><button className="copy-button" onClick={copy} aria-label="Copy email address"><Icon name="copy" size={16} /> Copy</button><span className="copy-status" role="status">{status}</span></div>;
}

function ProjectCard({ project }) {
  return <a className={`project-card ${project.group}`} href={`#/projects/${project.id}`}>
    <div className="project-card-meta"><div className="project-labels"><span className="project-type">{project.type}</span>{project.thesisTag && <span className="thesis-tag">{project.thesisTag}</span>}<span className="institution-tag">{project.institution}</span></div><span className="project-status">{project.current && <span className="current-light" aria-hidden="true" />}{project.status}</span></div>
    <h4>{project.title}</h4>
    <div className="problem-statement"><span className="problem-label">The problem</span><p>{project.problem}</p></div>
    <div className="project-card-foot"><span>{project.period}</span><span>Read project <Arrow /></span></div>
  </a>;
}

function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = projects.filter(project => filter === 'all' || (filter === 'research' ? project.type === 'Research' : filter === 'thesis' ? Boolean(project.thesisTag) : project.group === filter));
  const thesisProjects = visible.filter(project => project.group === 'msr');
  const otherProjects = visible.filter(project => project.group !== 'msr');
  return <section className="section projects-section" id="projects" aria-labelledby="projects-title">
    <div className="section-heading"><h2 id="projects-title">Projects</h2><a className="text-link" href="https://github.com/Deepak91168" {...external}>More on GitHub <Arrow /></a></div>
    <div className="project-filters" role="group" aria-label="Filter projects">{[['all','All'],['research','Research'],['thesis','MS(R) Thesis'],['open-source','Open source'],['academic','Academic']].map(([value,label]) => <button key={value} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}</button>)}</div>
    <span className="sr-only" role="status">{visible.length} projects shown</span>
    {thesisProjects.length > 0 && <div className="project-group"><div className="project-group-heading"><h3>Thesis & MS(R) work</h3><span>IIT Delhi</span></div><div className="project-grid">{thesisProjects.map(project => <ProjectCard key={project.id} project={project} />)}</div></div>}
    {otherProjects.length > 0 && <div className="project-group"><div className="project-grid">{otherProjects.map(project => <ProjectCard key={project.id} project={project} />)}</div></div>}
  </section>;
}

function Home() {
  return <div className="home container">
    <section className="profile" id="about" aria-labelledby="hero-title">
      <div className="profile-main">
        <p className="profile-kicker"><span className="status-dot" /> MS(R) · Computer Science · IIT Delhi</p>
        <h1 id="hero-title" tabIndex={-1}>Deepak Singh<span>.</span></h1>
        <p>I’m an MS (Research) student in Computer Science and Engineering at IIT Delhi. My primary research focuses on <strong>VPN traffic detection</strong>.</p>
        <p>My work involves protocol analysis, network measurement, and experimental systems. Previously, I helped build a video-conferencing monitoring system that was deployed on the IIT Delhi network.</p>
        <div className="hero-actions"><a className="button button-dark" href="#projects">See my projects <span aria-hidden="true">↓</span></a><a className="text-link" href="#writing">Read my experiences <Arrow /></a></div>
      </div>
      <aside className="now-widget current-work" aria-label="Current network security research">
        <div className="widget-label current-work-label"><span className="current-light" aria-hidden="true" />Current research</div>
        <div className="security-sketch" aria-hidden="true">
          <svg viewBox="0 0 240 140" fill="none">
            <path className="connection-line" d="M39 67h51m60 0h51M39 45h22c14 0 14 10 29 10m60 24c15 0 15 13 29 13h22" />
            <path className="shield-halo" d="m120 16 36 15v37c0 24-15 41-36 52-21-11-36-28-36-52V31l36-15Z" />
            <path className="shield-outline" d="m120 24 28 12v32c0 19-12 34-28 44-16-10-28-25-28-44V36l28-12Z" />
            <rect className="lock-body" x="107" y="61" width="26" height="23" rx="5" /><path className="lock-detail" d="M113 61v-6a7 7 0 0 1 14 0v6m-7 10v5" />
            <rect className="endpoint" x="19" y="55" width="20" height="24" rx="4" /><path className="endpoint-detail" d="M25 63h8m-8 7h5" />
            <rect className="endpoint" x="201" y="55" width="20" height="24" rx="4" /><path className="endpoint-detail" d="M207 63h8m-8 7h5" />
            <rect className="packet" x="61" y="64" width="7" height="6" rx="1.5" /><rect className="packet" x="172" y="64" width="7" height="6" rx="1.5" />
          </svg>
        </div>
        <h2>VPN Traffic Detection</h2><p>Evaluating VPN traffic detection across protocols and commercial provider configurations.</p><a className="text-link" href="#/projects/vpn-traffic-research">Inside the project <span aria-hidden="true">→</span></a>
        <div className="widget-topics"><span>Network security</span><span>Protocol analysis</span></div>
      </aside>
    </section>
    <div className="connect-row"><ConnectLinks /><RotatingIntro minimal /></div>
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="section-heading"><h2 id="education-title">Education</h2></div>
      <ol className="education-timeline">
        <li className="education-step current-study">
          <span className="timeline-date">2026 — present</span>
          <div className="education-record"><img className="institute-logo iit-logo" src={`${import.meta.env.BASE_URL}images/institutes/iit-delhi.png`} alt="IIT Delhi crest" width="60" height="60" /><div className="education-details"><h3><a href="https://home.iitd.ac.in/" {...external}>Indian Institute of Technology Delhi <Arrow /></a></h3><p className="degree">MS (Research) <span>· Computer Science & Engineering</span></p><div className="academic-details"><span className="cgpa">Current CGPA <strong>8.53 / 10</strong></span></div><p className="advisor-detail"><span>Advisor</span> <strong>Dr. Tarun Mangla</strong><span className="advisor-separator">·</span><span>Co-advisor</span> <strong>Dr. Piyush Kumar Sharma</strong></p><p className="teaching-detail"><strong>Teaching assistant:</strong> Computer Architecture (Jan–May 2026) · Digital Logic & System Design (Jul–Dec 2026)</p></div></div>
        </li>
        <li className="education-step">
          <span className="timeline-date">Class of 2025</span>
          <div className="education-record"><img className="institute-logo nit-logo nit-logo-light" src={`${import.meta.env.BASE_URL}images/institutes/nit-hamirpur.png`} alt="NIT Hamirpur crest" width="60" height="60" /><img className="institute-logo nit-logo nit-logo-dark" src={`${import.meta.env.BASE_URL}images/institutes/nit-hamirpur-dark.png`} alt="" aria-hidden="true" width="60" height="60" /><div className="education-details"><h3><a href="https://nith.ac.in/" {...external}>National Institute of Technology Hamirpur <Arrow /></a></h3><p className="degree">Bachelor of Technology <span>· Computer Science & Engineering</span></p><div className="academic-details"><span className="cgpa">CGPA <strong>8.89 / 10</strong></span></div></div></div>
        </li>
      </ol>
    </section>

    <Projects />

    <section className="section writing-section" id="writing" aria-labelledby="writing-title">
      <div className="section-heading"><h2 id="writing-title">Writing & interview experiences</h2></div>
      <p className="section-intro">Personal accounts of the admission process, questions, and things I learned along the way.</p>
      <div className="writing-list">{posts.map(post => <a key={post.slug} className="writing-row" href={`#/posts/${post.slug}`}>
        <span className="writing-date">{new Date(post.date).toLocaleDateString('en-GB', {day:'2-digit', month:'short',year:'numeric'})}</span><h3>{post.title.replace('Interview Experience: ', '')}</h3><span className="reading-time">{post.minutes} min</span><Arrow />
      </a>)}</div>
    </section>

    <Leadership />

    <section className="section interests-section" id="interests" aria-labelledby="interests-title">
      <h2 id="interests-title">Personal interests</h2>
      <div><p>Away from research, I enjoy playing the piano, trekking, sports, travel, and discovering new cafés.</p><ul className="interest-list" aria-label="Personal interests">{[['piano','Piano'],['mountain','Trekking & travel'],['sport','Sports'],['coffee','Café hopping']].map(([icon,label]) => <li key={label}><Icon name={icon} size={17} /><span>{label}</span></li>)}</ul></div>
    </section>

    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="section-heading"><h2 id="contact-title">Contact</h2></div>
      <p>I’m always happy to talk about research, share ideas, or hear what others are building, whether it’s in systems, machine learning, scientific computing, or open source.</p>
      <CopyEmail />
      <ConnectLinks />
    </section>
  </div>;
}

const renderMarkdownHeading = Tag => ({ node, children, ...props }) => <Tag {...props} id={headingId(node.position.start.line)} tabIndex={-1}>{children}</Tag>;
const markdownComponents = {
  h1: renderMarkdownHeading('h2'), h2: renderMarkdownHeading('h2'), h3: renderMarkdownHeading('h3'),
  img: ({src, alt, node, ...props}) => <span className="figure">{circuits[src?.split('/').pop()] ? React.createElement(circuits[src.split('/').pop()]) : <img {...props} src={src?.replace('/portfolio/', import.meta.env.BASE_URL)} alt={alt} loading="lazy" />}{alt && <span className="figure-caption">{alt}</span>}</span>,
  a: ({href, children, node, ...props}) => <a {...props} href={href} {...(/^https?:/.test(href || '') ? external : {})}>{children}</a>,
};

function Article({ article }) {
  const project = projects.find(item => item.id === article.slug);
  const headings = getArticleHeadings(article.body);
  const primaryHeadings = headings.filter(heading => heading.level === 2);
  const contents = primaryHeadings.length ? primaryHeadings : headings;
  const [activeSection, setActiveSection] = useState(null);
  useEffect(() => {
    setActiveSection(null);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (visible.length) setActiveSection(visible[0].target.id);
    }, { rootMargin: '-90px 0px -65% 0px' });
    contents.forEach(heading => { const el = document.getElementById(heading.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [article.slug]);
  const jumpTo = id => {
    const section = document.getElementById(id);
    setActiveSection(id);
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  };
  const contentsList = <nav aria-label="Article contents">{contents.map(heading => <button onClick={() => jumpTo(heading.id)} aria-current={activeSection === heading.id ? 'location' : undefined} key={heading.id}>{heading.text}</button>)}</nav>;
  const isPost = article.type === 'posts';
  return <main tabIndex={-1} id="main" className="reading-layout">
    <aside className="reading-sidebar"><div className="reading-sidebar-inner"><a className="text-link back-link" href={isPost ? '#writing' : '#projects'}>← Back to {isPost ? 'writing' : 'projects'}</a>{contents.length > 1 && <><p className="contents-label">{isPost ? 'In this story' : 'In this project'}</p>{contentsList}</>}<div className="reader-author"><span className="author-initials">ds.</span><div><strong>Deepak Singh</strong><span>MS(R) · IIT Delhi</span></div></div></div></aside>
    <article className="article-paper" key={article.slug}>
      <header className="article-header"><a className="text-link mobile-back" href={isPost ? '#writing' : '#projects'}>← Back to {isPost ? 'writing' : 'projects'}</a><div className="article-category">{isPost ? 'Interview experience' : project ? `${project.thesisTag || project.type} · ${project.institution}` : 'Project'}</div><h1 tabIndex={-1}>{article.title}</h1><div className="article-meta"><span>Deepak Singh</span><span className="meta-dot">·</span><time dateTime={article.date}>{new Date(article.date).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' })}</time><span className="meta-dot">·</span><span>{article.minutes} min read</span></div></header>
      {contents.length > 1 && <details className="mobile-contents"><summary>On this page <span aria-hidden="true">+</span></summary>{contentsList}</details>}
      <div className="prose"><Markdown remarkPlugins={[remarkGfm]} components={markdownComponents} skipHtml>{article.body}</Markdown></div>
      <div className="article-end"><p>Questions or comments?</p><a className="text-link" href={`mailto:${email}`}>Email me <Arrow /></a><a className="text-link" href={isPost ? '#writing' : '#projects'}>More {isPost ? 'experiences' : 'projects'} <span aria-hidden="true">→</span></a></div>
    </article>
  </main>;
}

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#15191e' : '#f8f9f6');
  }, [theme]);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  };
  const [route, setRoute] = useState(window.location.hash.slice(1));
  useEffect(() => { const update = () => setRoute(window.location.hash.slice(1)); window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update); }, []);
  const article = articles.find(a => route === `/${a.type}/${a.slug}`);
  const unknown = route.startsWith('/') && !article;
  useEffect(() => {
    document.title = article ? `${article.title} — Deepak Singh` : 'Deepak Singh — Networks & Security';
    if (article || unknown || !route) window.scrollTo({ top: 0 });
    else requestAnimationFrame(() => document.getElementById(['research', 'work'].includes(route) ? 'projects' : route)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
  }, [route, article, unknown]);
  return <><a className="skip-link" href="#main" onClick={event => { event.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a><Header route={route} theme={theme} toggleTheme={toggleTheme} />{article ? <Article article={article} /> : unknown ? <main tabIndex={-1} id="main" className="article-container"><div className="eyebrow">404 / PAGE NOT FOUND</div><h1>Let’s get you<br />back on track.</h1><a className="button button-dark" href="#">Back to home →</a></main> : <main tabIndex={-1} id="main"><Home /></main>}<footer className="footer container"><a className="wordmark" href="#" aria-label="Back to home">ds<span>.</span></a><span>© {new Date().getFullYear()} Deepak Singh</span><span>MS(R) · IIT Delhi</span><button className="footer-top" onClick={() => { window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); document.querySelector('main h1')?.focus({ preventScroll: true }); }}>Back to top ↑</button></footer></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
