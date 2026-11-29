import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Check, ChevronDown, Circle, Command, Cpu, Globe, Layers3, LockKeyhole, Menu, Play, Sparkles, Workflow, Zap, BrainCircuit, ShieldCheck, Clock3, X, Target, Brain, Eye, Users, RefreshCw, Wrench, TrendingUp, Shield, Search, Code2, BarChart3, Palette, FileText, CheckCircle2, Lightbulb, Route, Bot } from 'lucide-react';
import './style.css';

const features = [
  { icon: Target, title: 'Autonomous Goal Execution', text: 'Describe what you want, not every step. Boomer plans the work, executes each task, and delivers the finished result.' },
  { icon: BrainCircuit, title: 'Self-Planning AI', text: 'Automatically breaks complex goals into smaller tasks, prioritizes them, identifies dependencies, and adjusts when things go wrong.' },
  { icon: Brain, title: 'Persistent Memory', text: 'Remembers user preferences, project info, previous tasks, decisions, and ongoing objectives across projects and sessions.' },
  { icon: ShieldCheck, title: 'Self-Correction & Verification', text: 'Executes tasks, checks outputs, detects errors, attempts fixes, and verifies the final result. Completed work, not just responses.' },
  { icon: Users, title: 'Multi-Agent Collaboration', text: 'Specialized agents — Planner, Researcher, Developer, Analyst, Writer, Browser, Verifier — work together as a coordinated team.' },
  { icon: Eye, title: 'Live Execution Visibility', text: 'See exactly what your AI is doing: goals understood, plans created, research completed, analysis in progress — all in real time.' },
  { icon: Clock3, title: 'Long-Running Tasks', text: 'Works on tasks that take longer than a single conversation — research projects, website builds, data analysis — saving progress and resuming later.' },
  { icon: Wrench, title: 'Tool-Using AI', text: 'Uses web search, browser automation, file I/O, Python execution, APIs, data analysis, and code generation to accomplish real work.' },
  { icon: RefreshCw, title: 'Adaptive Execution', text: 'If an approach fails, Boomer detects the failure, analyzes the problem, chooses an alternative, retries, and verifies the result.' },
  { icon: Shield, title: 'Human Approval System', text: 'Requests approval before sensitive operations like sending emails, publishing, or deleting files. You maintain control while Boomer does the work.' },
];
const pillars = [
  { n: '01', title: 'Goal → Done', desc: 'Users describe outcomes. Boomer handles the steps.' },
  { n: '02', title: 'Persistent Intelligence', desc: 'Memory that carries knowledge across projects and sessions.' },
  { n: '03', title: 'AI Team Collaboration', desc: 'Specialized agents collaborate on complex objectives.' },
  { n: '04', title: 'Self-Verification', desc: 'Boomer checks its work and attempts to fix mistakes.' },
  { n: '05', title: 'Transparent Autonomy', desc: 'Users see the plan, actions, progress, and results.' },
];

const agents = [
  { icon: Search, name: 'Research Agent', desc: 'Finds information' },
  { icon: Code2, name: 'Coding Agent', desc: 'Writes and executes code' },
  { icon: BarChart3, name: 'Data Agent', desc: 'Analyzes datasets' },
  { icon: Palette, name: 'Creative Agent', desc: 'Creates visual content' },
  { icon: FileText, name: 'Document Agent', desc: 'Creates documents' },
  { icon: CheckCircle2, name: 'Review Agent', desc: 'Checks output quality' },
];

const philosophy = [
  { icon: Lightbulb, title: 'Think independently', desc: 'Understand user objectives.' },
  { icon: Route, title: 'Plan intelligently', desc: 'Choose the best execution strategy.' },
  { icon: Zap, title: 'Execute autonomously', desc: 'Use tools and specialized agents.' },
  { icon: TrendingUp, title: 'Improve continuously', desc: 'Learn from feedback and evaluations.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [apiStatus, setApiStatus] = useState('connecting'); 
  useEffect(() => { fetch('http://localhost:4000/api/status').then(r => r.json()).then(() => setApiStatus('online')).catch(() => setApiStatus('offline')); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try { await fetch('http://localhost:4000/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); } catch { /* demo mode */ }
    setSubmitted(true);
  };
  return <div className="site-shell">
    <div className="bg-glow bg-glow-orange-top"/>
    <div className="bg-glow bg-glow-green-top"/>
    <div className="bg-glow bg-glow-green-mid"/>
    <div className="bg-glow bg-glow-orange-mid"/>
    <div className="bg-glow bg-glow-orange-bottom"/>
    <div className="bg-glow bg-glow-green-bottom"/>
    <div className="noise" />
    <header className="nav-wrap">
      <a href="#top" className="brand"><img src="/logo/logo.jpeg" alt="Boomer AI" className="brand-icon"/><span>boomer<span className="brand-ai">.ai</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#how">How it works</a><a href="#capabilities">Capabilities</a><a href="#principles">Why Boomer</a>
        <a href="#waitlist" className="nav-cta">Get early access <ArrowUpRight size={15}/></a>
      </nav>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero section-container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot"/> THE NEXT ERA OF AI WORK</div>
          <h1>From intention<br/><span className="gradient-text">to execution.</span></h1>
          <p className="hero-sub">Meet Boomer — an AI agent that turns your goals into plans, takes action, and works through the details so you can focus on what matters.</p>
          <div className="hero-actions"><a href="#waitlist" className="button button-primary">Join the early access <ArrowRight size={17}/></a></div>
          <div className="hero-note"><div className="avatar-stack"><span>B</span><span>✦</span><span>AI</span></div><span>Built for people with bigger goals.</span></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="core-glow"/><div className="core"><img src="/logo/logo.jpeg" alt="Boomer AI" className="core-icon"/><div className="core-label">BOOMER</div><div className="core-status"><span className="pulse-dot"/> Agent active</div></div>
          <div className="float-card card-plan"><div className="card-icon purple"><Layers3 size={16}/></div><div><b>Plan created</b><small>6 tasks · 3 tools</small></div><Check className="check-icon" size={16}/></div>
          <div className="float-card card-research"><div className="card-icon cyan"><Globe size={16}/></div><div><b>Researching web</b><small>Gathering sources...</small></div><div className="mini-spinner"/></div>
          <div className="float-card card-verify"><div className="card-icon green"><ShieldCheck size={16}/></div><div><b>Quality check</b><small>Results verified</small></div><Check className="check-icon" size={16}/></div>
          <div className="visual-caption">INTELLIGENCE IN MOTION <span>● ● ●</span></div>
        </div>
      </section>

      <section className="ticker"><div className="ticker-track"><span>THINK</span><Sparkles/><span>PLAN</span><Sparkles/><span>ACT</span><Sparkles/><span>VERIFY</span><Sparkles/><span>THINK</span><Sparkles/><span>PLAN</span><Sparkles/><span>ACT</span><Sparkles/><span>VERIFY</span><Sparkles/></div></section>

      <section className="section-container section-block" id="capabilities">
        <div className="section-heading"><div className="eyebrow">WHAT MAKES BOOMER DIFFERENT</div><h2>10 capabilities.<br/><span className="gradient-text">One true agent.</span></h2><p>Not another chatbot. Boomer is designed around outcomes — it plans, executes, verifies, remembers, and adapts until the job is done.</p></div>
        <div className="feature-grid">{features.map((f, i) => <motion.article className="feature-card" key={f.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="feature-icon"><f.icon size={21}/></div><div className="feature-number">0{i+1}</div><h3>{f.title}</h3><p>{f.text}</p><div className="feature-line"/></motion.article>)}</div>
      </section>

      <section className="section-container how-section" id="how"><div className="section-heading centered"><div className="eyebrow">OUR STRONGEST DIFFERENTIATORS</div><h2>Five pillars.<br/><span className="gradient-text">One powerful agent.</span></h2></div>
        <div className="steps-grid pillars-grid">{pillars.map((s, i) => <div className="step" key={s.n}><div className="step-top"><span>{s.n}</span>{i < 4 && <div className="step-connector"/>}</div><h3>{s.title}</h3><p>{s.desc}</p></div>)}</div>
        <div className="demo-window"><div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>boomer workspace</span><span className="window-live"><span className="pulse-dot"/> LIVE</span></div><div className="demo-content"><div className="demo-sidebar"><div className="demo-logo"><img src="/logo/logo.jpeg" alt="Boomer AI" className="brand-icon small"/> boomer</div><div className="side-item active"><Command size={14}/> Mission</div><div className="side-item"><Layers3 size={14}/> Projects</div><div className="side-item"><Clock3 size={14}/> Activity</div><div className="side-item"><LockKeyhole size={14}/> Memory</div></div><div className="demo-main"><div className="demo-title"><div><small>YOUR MISSION</small><h4>Launch a product landing page</h4></div><span className="status-pill"><span className="pulse-dot"/> IN PROGRESS</span></div><div className="progress-row"><span>Execution progress</span><b>68%</b></div><div className="progress-bar"><span/></div><div className="task-list"><div className="task done"><Check size={15}/><span>Research audience and positioning</span><small>Completed</small></div><div className="task done"><Check size={15}/><span>Define page structure</span><small>Completed</small></div><div className="task active-task"><span className="task-spin"/><span>Generate copy and visual direction</span><small>Working</small></div><div className="task queued"><Circle size={15}/><span>Build responsive page</span><small>Queued</small></div></div><div className="agent-log"><Sparkles size={14}/><span><b>Boomer:</b> Positioning is clear. I'm generating the page content, then I'll build and test the responsive layout.</span></div></div></div></div>
      </section>

      <section className="section-container architecture-section" id="architecture">
        <div className="section-heading centered"><div className="eyebrow">UNDER THE HOOD</div><h2>Agent<br/><span className="gradient-text">Architecture.</span></h2></div>
        <div className="arch-diagram">
          <motion.div className="arch-orchestrator" initial={{opacity:0,scale:.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:.6}}>
            <div className="arch-icon-wrap orchestrator-icon"><Bot size={28}/></div>
            <b>Main Orchestrator Agent</b>
            <small>Understands and distributes the task</small>
          </motion.div>
          <motion.div className="arch-arrow" initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} transition={{delay:.3,duration:.4}}/>
          <div className="arch-agents-grid">
            {agents.map((a, i) => (
              <motion.div className="arch-agent-card" key={a.name} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.4+i*.1,duration:.4}}>
                <div className="arch-icon-wrap"><a.icon size={18}/></div>
                <b>{a.name}</b>
                <small>{a.desc}</small>
              </motion.div>
            ))}
          </div>
          <motion.div className="arch-arrow" initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} transition={{delay:.9,duration:.4}}/>
          <motion.div className="arch-output" initial={{opacity:0,scale:.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:1.1,duration:.5}}>
            <CheckCircle2 size={22} className="output-check"/>
            <b>Final Verified Output</b>
          </motion.div>
        </div>
      </section>

      <section className="section-container philosophy-section" id="philosophy">
        <motion.div className="philosophy-panel" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6}}>
          <div className="philosophy-header">
            <h3 className="philosophy-title">BOOMER AI</h3>
            <p className="philosophy-tagline">Think. Decide. Execute. Improve.</p>
            <small className="philosophy-sub">Our Agentic AI philosophy</small>
          </div>
          <div className="philosophy-grid">
            {philosophy.map((p, i) => (
              <motion.div className="philosophy-item" key={p.title} initial={{opacity:0,x:i%2===0?-20:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:.3+i*.12,duration:.4}}>
                <div className="philosophy-icon"><p.icon size={20}/></div>
                <div><b>{p.title}</b><small>{p.desc}</small></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-container principles-section" id="principles"><div className="principles-panel"><div className="principles-copy"><div className="eyebrow">BUILT DIFFERENT, BY DESIGN</div><h2>Trust the process.<br/><span className="gradient-text">See every step.</span></h2><p>Autonomy shouldn't mean a black box. Boomer makes its plans, actions, progress, and checkpoints visible—so you're always in control.</p><a href="#waitlist" className="text-link">Get to know Boomer <ArrowRight size={16}/></a></div><div className="principles-list"><div><span className="principle-icon"><ShieldCheck/></span><div><b>Human control</b><small>Approval checkpoints for consequential actions.</small></div></div><div><span className="principle-icon"><Zap/></span><div><b>Adaptive execution</b><small>Adjusts the plan when reality changes.</small></div></div><div><span className="principle-icon"><Cpu/></span><div><b>Transparent progress</b><small>Know what it's doing and why.</small></div></div></div></div></section>

      <section className="waitlist-section section-container" id="waitlist"><div className="waitlist-orb"/><div className="eyebrow"><span className="pulse-dot"/> EARLY ACCESS</div><h2>Your goals deserve<br/><span className="gradient-text">an agent.</span></h2><p>We're building a new way to work with AI. Get a first look when Boomer is ready.</p><form className="waitlist-form" onSubmit={submit}><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email address" required/><button className="button button-primary" type="submit">{submitted ? 'You’re on the list' : 'Get early access'} <ArrowRight size={16}/></button></form>{submitted ? <div className="form-message"><Check size={15}/> Thanks — you're on our early access list.</div> : <div className="form-note">No spam. Just updates when we have something worth showing.</div>}</section>
    </main>
    <footer className="footer"><a href="#top" className="brand"><img src="/logo/logo.jpeg" alt="Boomer AI" className="brand-icon"/><span>boomer<span className="brand-ai">.ai</span></span></a><span>Make AI get it done.</span><div className="footer-right"><span className={`api-dot ${apiStatus}`}/><span>Backend {apiStatus}</span><span>© 2026 Boomer AI</span></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
