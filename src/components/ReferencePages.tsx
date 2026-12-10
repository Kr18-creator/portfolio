'use client';

import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { education, experience, profile, projects } from '@/data/portfolio';

export function HomePage() {
  const { navigateTo } = usePortfolio();
  return <section className="ref-hero"><div className="hero-watermark">KUMARI<br/>RASHMI</div><div className="hero-grid"><div className="hero-left"><div className="hero-main"><div className="hero-label"><i/> AI · BACKEND · TECHNICAL LEAD</div><h1>KUMARI<br/>RASHMI</h1><p className="hero-desc"><strong>Backend and GenAI engineer with 5+ years of experience</strong> building production systems across pharma, supply chain, gaming and enterprise platforms. <strong>Python · RAG · Agentic AI · Distributed Systems</strong><br/><br/>Technical Lead · MResult Technologies<br/><br/>IIT Bhubaneswar MTech · Bengaluru, India</p></div><div className="hero-bottom"><div className="status-card"><div className="status-header"><i/><span>OPEN FOR WORK</span><b>IMMEDIATE</b></div><div className="status-details"><div><b>Focus</b><span>Backend · GenAI · System Design</span></div><div><b>Location</b><span>Bengaluru · Open to Remote</span></div><div><b>Type</b><span>Full-Time · Consulting · Remote</span></div></div></div><div className="hero-stats"><div><strong>5+</strong><span>YEARS</span></div><div><strong>10M+</strong><span>RECORDS</span></div><div><strong>37%</strong><span>FEWER STOCKOUTS</span></div><div><strong>$25M</strong><span>COST SAVINGS</span></div></div></div></div><div className="hero-right"><div className="portrait"><span>KR</span><div className="portrait-grid"/><div className="portrait-orbit"/><b>BACKEND<br/>×<br/>GENAI</b></div><div className="hero-floor"/></div></div></section>;
}

export function AboutPage() {
  return <section className="ref-page"><div className="page-watermark">ABOUT</div><div className="section-label"><i/><span>// 01 · About</span></div><h2 className="section-title about-title">Engineering systems that solve real problems</h2><div className="about-grid"><div className="about-copy"><h3>How I Work</h3><p>{profile.about[0]}</p><p>{profile.about[1]}</p><h3>What Drives Me</h3><p>I enjoy taking ownership across the full lifecycle: understanding the problem, defining the architecture, designing the data flow, building reliable services, leading delivery and improving the system after launch.</p><h3>How I Build</h3><p>I combine strong backend fundamentals with clean system design, practical AI, measurable business impact and close cross-functional collaboration.</p></div><aside className="about-panel"><div><b>LOCATION</b><span>{profile.location}</span></div><div><b>FOCUS</b><span>Backend · GenAI · Architecture</span></div><div><b>STYLE</b><span>Agile · Product-minded · Impact-led</span></div><div><b>CONTACT</b><span>{profile.email}</span></div></aside></div></section>;
}

export function ExperiencePage() {
  const [expanded,setExpanded] = useState(0);
  return <section className="ref-page"><div className="page-watermark">WORK</div><div className="section-label"><i/><span>// 02 · Experience</span></div><h2 className="section-title">CAREER PATH</h2><div className="experience-list">{experience.map((item,index)=><article key={`${item.org}-${item.title}`} className={`experience-card ${expanded===index?'active':''}`}><button className="experience-header" onClick={()=>setExpanded(expanded===index?-1:index)}><span className="exp-index">{String(index+1).padStart(2,'0')}</span><span className="exp-main"><b>{item.title}</b><small>{item.org}</small></span><span className="exp-period">{item.period}</span><span className="exp-toggle">{expanded===index?'−':'+'}</span></button>{expanded===index && <div className="experience-body"><ul>{item.points.map(point=><li key={point}>{point}</li>)}</ul></div>}</article>)}</div></section>;
}

export function ProjectsPage() {
  const [view,setView] = useState<'grid'|'table'>('table');
  return <section className="ref-page"><div className="page-watermark">PROJECTS</div><div className="section-label"><i/><span>// 03 · Selected Work</span></div><div className="project-heading"><h2 className="section-title">FEATURED PROJECTS</h2><div className="view-toggle"><button className={view==='table'?'active':''} onClick={()=>setView('table')}>TABLE</button><button className={view==='grid'?'active':''} onClick={()=>setView('grid')}>GRID</button></div></div>{view==='table' ? <div className="project-table"><div className="project-table-head"><span>NO.</span><span>PROJECT</span><span>TYPE</span><span>STACK</span><span>DETAIL</span></div>{projects.map((project,index)=><article className="project-row" key={project.title}><span>{String(index+1).padStart(2,'0')}</span><h3>{project.title}</h3><div>{project.tech.slice(0,2).join(' · ')}</div><div className="project-tech">{project.tech.map(tech=><span key={tech}>{tech}</span>)}</div><p>{project.description}</p>{project.github && <a href={project.github} target="_blank" rel="noreferrer">↗</a>}</article>)}</div> : <div className="project-grid">{projects.map((project,index)=><article className="project-card" key={project.title}><span>0{index+1}</span><h3>{project.title}</h3><p>{project.description}</p><div>{project.tech.map(tech=><b key={tech}>{tech}</b>)}</div>{project.github && <a href={project.github} target="_blank" rel="noreferrer">VIEW SOURCE ↗</a>}</article>)}</div>}</section>;
}

export function EducationPage() {
  return <section className="ref-page"><div className="page-watermark">LEARN</div><div className="section-label"><i/><span>// 04 · Education</span></div><h2 className="section-title">ACADEMIC FOUNDATION</h2><div className="education-grid">{education.map((item,index)=><article key={item.title}><span>{String(index+1).padStart(2,'0')}</span><h3>{item.title}</h3><b>{item.org}</b><p>{item.period}</p>{item.points.map(point=><small key={point}>{point}</small>)}</article>)}</div></section>;
}

export function SkillsPage() {
  const groups=[['Languages',['Python','SQL','TypeScript','JavaScript','Bash']],['Backend',['FastAPI','Flask','Django','REST APIs','Node.js','NestJS','WebSockets']],['AI / ML',['RAG','Agentic Workflows','LLM Integration','Forecasting','n8n','ETL']],['Data & Cloud',['Databricks','PostgreSQL','MySQL','Neo4j','Redis','AWS','Docker','Sentry','Git']],['Frontend',['React','Next.js']],['Engineering',['System Design','Architecture','Clean Code','Agile','Team Leadership']]];
  return <section className="ref-page"><div className="page-watermark">SKILLS</div><div className="section-label"><i/><span>// 05 · Toolkit</span></div><h2 className="section-title">CORE COMPETENCIES</h2><div className="skills-grid">{groups.map(([title,items],index)=><article key={String(title)}><span>{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><div>{(items as string[]).map(item=><b key={item}>{item}</b>)}</div></article>)}</div></section>;
}

export function RecognitionPage() {
  const items=[['01','10M+','Records validated through automated data quality pipelines'],['02','$25M','Inventory disposition cost savings'],['03','37%','Reduction in distribution-centre stockouts'],['04','70%','Reduction in ticket-writing time'],['05','20%','Latency improvement across real-time services'],['06','3x','Graph analytics query performance improvement']];
  return <section className="ref-page"><div className="page-watermark">IMPACT</div><div className="section-label"><i/><span>// 06 · Recognition</span></div><h2 className="section-title">MEASURABLE IMPACT</h2><div className="recognition-grid">{items.map(([num,value,label])=><article key={num}><span>{num}</span><strong>{value}</strong><p>{label}</p></article>)}</div></section>;
}

export function ReviewsPage() {
  return <section className="ref-page"><div className="page-watermark">REVIEWS</div><div className="section-label"><i/><span>// 07 · Reviews</span></div><h2 className="section-title">COLLABORATION NOTES</h2><div className="reviews-empty"><span>NO VERIFIED TESTIMONIALS ADDED</span><p>Recommendations and working feedback can be featured here when confirmed.</p><a href={`mailto:${profile.email}`}>Request a testimonial</a></div></section>;
}

export function PostsPage() {
  return <section className="ref-page"><div className="page-watermark">POSTS</div><div className="section-label"><i/><span>// 08 · Posts</span></div><h2 className="section-title">RECENT ACTIVITY</h2><div className="posts-empty"><span>01</span><h3>Technical writing and public posts will appear here.</h3><p>Current portfolio data contains no confirmed articles or publications.</p><a href={profile.socials[0].href} target="_blank" rel="noreferrer">Visit GitHub ↗</a></div></section>;
}

export function ContactPage() {
  return <section className="ref-page contact-page"><div className="page-watermark">CONTACT</div><div className="section-label"><i/><span>// 09 · Contact</span></div><h2 className="section-title">LET’S BUILD SOMETHING USEFUL.</h2><div className="contact-grid"><a className="contact-primary" href={`mailto:${profile.email}`}><span>EMAIL</span><b>{profile.email}</b></a><a href={profile.socials[1].href} target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>View profile ↗</b></a><a href={profile.socials[0].href} target="_blank" rel="noreferrer"><span>GITHUB</span><b>View repositories ↗</b></a><a href={profile.resumeUrl} target="_blank" rel="noreferrer"><span>RESUME</span><b>Download PDF ↗</b></a></div><p className="contact-meta">{profile.location} · {profile.phone}</p></section>;
}
