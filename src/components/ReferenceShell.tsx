'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePortfolio, type PageName } from '@/context/PortfolioContext';
import { profile, experience, education, projects } from '@/data/portfolio';

const NAV = [
  ['home', 'HOME'], ['about', 'ABOUT'], ['experience', 'EXPERIENCE'], ['projects', 'PROJECTS'],
  ['education', 'EDUCATION'], ['skills', 'SKILLS'], ['recognition', 'RECOGNITION'],
  ['reviews', 'REVIEWS'], ['posts', 'POSTS'], ['contact', 'CONTACT'],
] as const;

const RADIAL = [
  ['about', 'ABOUT', 'THE STORY', 308], ['projects', 'PROJECTS', 'SELECTED WORK', 0],
  ['experience', 'WORK', 'EXPERIENCE', 51], ['skills', 'SKILLS', 'COMPETENCIES', 103],
  ['posts', 'POSTS', 'RECENT ACTIVITY', 154], ['reviews', 'REVIEWS', 'TESTIMONIALS', 206],
  ['contact', 'CONTACT', 'LET’S TALK', 257],
] as const;

function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'intro' | 'done'>('loading');
  useEffect(() => {
    let value = 0;
    const interval = window.setInterval(() => {
      value = Math.min(100, value + Math.random() * 13 + 4);
      setProgress(Math.floor(value));
      if (value >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setPhase('intro'), 300);
        window.setTimeout(() => { setPhase('done'); onComplete(); }, 1200);
      }
    }, 90);
    return () => window.clearInterval(interval);
  }, [onComplete]);
  if (phase === 'done') return null;
  return <div className={`ref-loader ${phase === 'intro' ? 'fade-out' : ''}`}><div className="loader-content"><span className="loader-logo">KR</span><div className="loader-track"><span style={{ width: `${progress}%` }} /></div><div className="loader-meta"><b>INITIALIZING</b><strong>{progress}%</strong></div></div></div>;
}

function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!dot.current || !ring.current || !window.matchMedia('(pointer:fine)').matches) return;
    let mx = 0, my = 0, rx = 0, ry = 0;
    const move = (event: MouseEvent) => { mx = event.clientX; my = event.clientY; if (dot.current) dot.current.style.transform = `translate(${mx - 4}px,${my - 4}px)`; };
    const animate = () => { rx += (mx-rx)*0.15; ry += (my-ry)*0.15; if (ring.current) ring.current.style.transform = `translate(${rx-18}px,${ry-18}px)`; requestAnimationFrame(animate); };
    const over = () => ring.current?.classList.add('active');
    const out = () => ring.current?.classList.remove('active');
    const bind = () => document.querySelectorAll('a,button,[role="button"]').forEach((el) => { el.addEventListener('mouseenter', over); el.addEventListener('mouseleave', out); });
    window.addEventListener('mousemove', move); bind(); const frame = requestAnimationFrame(animate);
    const observer = new MutationObserver(bind); observer.observe(document.body, { childList:true, subtree:true });
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(frame); observer.disconnect(); };
  }, []);
  return <><div ref={dot} className="cursor-dot" /><div ref={ring} className="cursor-ring" /></>;
}

class UISound {
  ctx: AudioContext | null = null;
  muted = false;
  init() { if (typeof window === 'undefined') return; if (!this.ctx) { const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; if (Ctx) this.ctx = new Ctx(); } if (this.ctx?.state === 'suspended') void this.ctx.resume(); }
  hover() { if (this.muted) return; this.init(); if (!this.ctx) return; const t=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain(); o.connect(g); g.connect(this.ctx.destination); o.type='sine'; o.frequency.setValueAtTime(1200,t); o.frequency.exponentialRampToValueAtTime(600,t+.05); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.04,t+.01); g.gain.exponentialRampToValueAtTime(.001,t+.05); o.start(t); o.stop(t+.06); }
  click() { if (this.muted) return; this.init(); if (!this.ctx) return; const t=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain(); o.connect(g); g.connect(this.ctx.destination); o.type='square'; o.frequency.setValueAtTime(400,t); o.frequency.exponentialRampToValueAtTime(100,t+.1); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.08,t+.02); g.gain.exponentialRampToValueAtTime(.001,t+.1); o.start(t); o.stop(t+.12); }
}
const sound = new UISound();

function Navbar() {
  const { activePage, navigateTo, theme, toggleTheme } = usePortfolio();
  return <nav className="ref-navbar"><div className="navbar-inner"><button className="brand-button" onClick={() => navigateTo('home')}><span className="brand-accent">KR</span><i /><b>KUMARI RASHMI</b></button><div className="nav-links">{NAV.map(([id,label]) => <button key={id} className={`nav-link ${activePage===id?'active':''}`} onClick={() => navigateTo(id as PageName)}>{label}{activePage===id && <span />}</button>)}</div><button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme"><span>{theme==='dark'?'☀':'☾'}</span></button></div></nav>;
}

function Footer() {
  const { activePage, pages, navigateTo } = usePortfolio();
  const [time,setTime] = useState('');
  useEffect(() => { const tick=()=>setTime(new Date().toLocaleTimeString('en-US',{hour12:false})); tick(); const id=setInterval(tick,1000); return()=>clearInterval(id); }, []);
  return <footer className="ref-footer"><div className="footer-inner"><div className="footer-left"><button onClick={() => navigateTo('home')}><b>KR</b> · KUMARI RASHMI</button><span>© {new Date().getFullYear()} All rights reserved</span></div><div className="footer-links"><a href={profile.socials[1].href} target="_blank" rel="noreferrer">LinkedIn</a><a href={profile.socials[0].href} target="_blank" rel="noreferrer">GitHub</a><a href={`mailto:${profile.email}`}>Email</a><a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume</a></div><div className="footer-right"><span>{time}</span><i /><b>PAGE {String(pages.indexOf(activePage)+1).padStart(2,'0')} / {String(pages.length).padStart(2,'0')}</b><em /></div></div></footer>;
}

function RadialNav() {
  const { navigateTo } = usePortfolio();
  const [open,setOpen] = useState(false);
  useEffect(() => { const key=(e:KeyboardEvent)=>{ if(e.key==='`'||e.key==='~') setOpen(v=>!v); if(e.key==='Escape') setOpen(false); }; window.addEventListener('keydown',key); return()=>window.removeEventListener('keydown',key); }, []);
  return <>{!open ? <button className="radial-fab" onClick={()=>setOpen(true)} aria-label="Open navigation menu"><i/><i/><i/></button> : <div className="radial-overlay" onMouseDown={()=>setOpen(false)}><div className="radial-container" onMouseDown={e=>e.stopPropagation()}><div className="radial-center"><b>KR</b><span>SELECT PAGE</span></div>{RADIAL.map(([id,label,sub,angle])=>{ const r=200,x=Math.cos((angle-90)*Math.PI/180)*r,y=Math.sin((angle-90)*Math.PI/180)*r; return <button key={id} className="radial-item" style={{transform:`translate(${x}px,${y}px)`}} onClick={()=>{navigateTo(id as PageName);setOpen(false)}}><b>{label}</b><span>{sub}</span></button>; })}<svg className="radial-rings" viewBox="0 0 500 500"><circle cx="250" cy="250" r="200"/><circle cx="250" cy="250" r="140"/></svg></div></div>}</>;
}

export default function ReferenceShell({ page }: { page: React.ReactNode }) {
  const [loading,setLoading] = useState(true);
  const handleComplete=useCallback(()=>setLoading(false),[]);
  useEffect(() => { const hover=(event:MouseEvent)=>{ const target=event.target as HTMLElement; if(target.closest('button,a,[role="button"],.stat,.project-card,.skill-pill')) sound.hover(); }; let last=0; const click=(event:MouseEvent)=>{ const now=Date.now(); if(now-last<80)return; const target=event.target as HTMLElement;if(target.closest('button,a,[role="button"]')){last=now;sound.click();}}; document.body.addEventListener('mouseenter',hover,true); document.body.addEventListener('click',click,true); return()=>{document.body.removeEventListener('mouseenter',hover,true);document.body.removeEventListener('click',click,true)}; }, []);
  return <><CustomCursor />{loading && <Loader onComplete={handleComplete}/>} {!loading && <div className="ref-app"><Navbar /><main className="ref-main">{page}</main><Footer /><RadialNav /></div>}</>;
}

export { NAV };
