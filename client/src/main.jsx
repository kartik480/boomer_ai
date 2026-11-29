import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useScroll, useTransform, useInView, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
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

function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return mobile;
}

function Particles({ count = 30 }) {
  const particles = useRef(
    Array.from({ length: count }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      dur: Math.random() * 20 + 15,
      delay: Math.random() * -20,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  ).current;
  return (
    <div className="particles">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -80, 0], x: [0, Math.sin(i) * 30, 0], opacity: [p.opacity, p.opacity * 2, p.opacity] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'linear' }}
        />
      ))}
    </div>
  );
}

function AnimatedText({ text, className, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <span ref={ref} className={className} style={{ display: 'inline-block' }}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          initial={{ opacity: 0, y: 40, rotateX: -60 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 0.5, delay: delay + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

function FlowLine({ delay = 0, id = 'a' }) {
  return (
    <div className="flow-line-wrap">
      <svg className="flow-line" viewBox="0 0 40 50" width="40" height="50" fill="none">
        <defs>
          <linearGradient id={`fg-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6a00" />
            <stop offset="100%" stopColor="#ff6a0033" />
          </linearGradient>
        </defs>
        <motion.path
          d="M20 0 L20 20 L10 30 M20 20 L30 30 M20 20 L20 50"
          stroke={`url(#fg-${id})`} strokeWidth="2" strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: 'easeInOut' }}
        />
      </svg>
      <motion.div className="flow-dot"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: [0, 1, 1, 0], y: [0, 20, 40, 50] }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: delay + 0.3, ease: 'easeIn', repeat: Infinity, repeatDelay: 2 }}
      />
    </div>
  );
}

function PulseRing({ delay = 0, size = 200 }) {
  return (
    <motion.div
      className="pulse-ring"
      style={{ width: size, height: size }}
      animate={{ scale: [1, 1.8, 2.2], opacity: [0.3, 0.1, 0] }}
      transition={{ duration: 3, repeat: Infinity, delay, ease: 'easeOut' }}
    />
  );
}

function GlowOrb({ color = '#ff6a00', size = 300, x = '50%', y = '50%', delay = 0 }) {
  return (
    <motion.div
      className="glow-orb"
      style={{ width: size, height: size, left: x, top: y, background: `radial-gradient(circle, ${color}22, transparent 70%)` }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [apiStatus, setApiStatus] = useState('connecting');
  const isMobile = useIsMobile();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, isMobile ? 0 : -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, isMobile ? 1 : 0]);

  useEffect(() => { fetch('http://localhost:4000/api/status').then(r => r.json()).then(() => setApiStatus('online')).catch(() => setApiStatus('offline')); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try { await fetch('http://localhost:4000/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); } catch { /* demo mode */ }
    setSubmitted(true);
  };

  return <div className="site-shell">
    {!isMobile && <Particles count={25} />}
    <div className="bg-glow bg-glow-orange-top"/>
    <div className="bg-glow bg-glow-green-top"/>
    <div className="bg-glow bg-glow-green-mid"/>
    <div className="bg-glow bg-glow-orange-mid"/>
    <div className="bg-glow bg-glow-orange-bottom"/>
    <div className="bg-glow bg-glow-green-bottom"/>
    <div className="noise" />

    <motion.header className="nav-wrap" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
      <a href="#top" className="brand"><img src="/logo/logo.jpeg" alt="Boomer AI" className="brand-icon"/><span>boomer<span className="brand-ai">.ai</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#how">How it works</a><a href="#capabilities">Capabilities</a><a href="#principles">Why Boomer</a>
        <a href="#waitlist" className="nav-cta">Get early access <ArrowUpRight size={15}/></a>
      </nav>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </motion.header>

    <main id="top">
      <section className="hero section-container" ref={heroRef}>
        <motion.div className="hero-copy" style={{ y: heroY, opacity: heroOpacity }}>
          <motion.div className="eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            <span className="pulse-dot"/> THE NEXT ERA OF AI WORK
          </motion.div>
          <h1>
            {isMobile ? <>From intention<br/><span className="gradient-text">to execution.</span></> : <><AnimatedText text="From intention" delay={0.4} /><br/><AnimatedText text="to execution." className="gradient-text" delay={0.9} /></>}
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.7 }}>
            Meet Boomer — an AI agent that turns your goals into plans, takes action, and works through the details so you can focus on what matters.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.6 }}>
            <a href="#waitlist" className="button button-primary button-glow">Join the early access <ArrowRight size={17}/></a>
          </motion.div>
          <motion.div className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.6 }}>
            <div className="avatar-stack"><span>B</span><span>✦</span><span>AI</span></div><span>Built for people with bigger goals.</span>
          </motion.div>
        </motion.div>
        <motion.div className="hero-visual" style={isMobile ? {} : { y: heroY }}>
          {!isMobile && <><PulseRing delay={0} size={350} /><PulseRing delay={1} size={350} /><PulseRing delay={2} size={350} /></>}
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          {!isMobile && <div className="orbit-dots">
            <motion.span className="orbit-dot" animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} style={{ offsetPath: 'ellipse(185px 117px)', offsetRotate: '0deg' }} />
            <motion.span className="orbit-dot dot-green" animate={{ rotate: -360 }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }} style={{ offsetPath: 'ellipse(235px 150px)', offsetRotate: '0deg' }} />
            <motion.span className="orbit-dot dot-dim" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} style={{ offsetPath: 'ellipse(270px 175px)', offsetRotate: '0deg' }} />
          </div>}
          <div className="core-glow" />
          <motion.div className="core" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}>
            <img src="/logo/logo.jpeg" alt="Boomer AI" className="core-icon"/><div className="core-label">BOOMER</div><div className="core-status"><span className="pulse-dot"/> Agent active</div>
          </motion.div>
          <motion.div className="float-card card-plan" initial={{ opacity: 0, x: -40, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: 1.2, duration: 0.6, type: 'spring' }}>
            <div className="card-icon purple"><Layers3 size={16}/></div><div><b>Plan created</b><small>6 tasks · 3 tools</small></div><Check className="check-icon" size={16}/>
          </motion.div>
          <motion.div className="float-card card-research" initial={{ opacity: 0, x: 40, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: 1.5, duration: 0.6, type: 'spring' }}>
            <div className="card-icon cyan"><Globe size={16}/></div><div><b>Researching web</b><small>Gathering sources...</small></div><div className="mini-spinner"/>
          </motion.div>
          <motion.div className="float-card card-verify" initial={{ opacity: 0, y: 30, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1.8, duration: 0.6, type: 'spring' }}>
            <div className="card-icon green"><ShieldCheck size={16}/></div><div><b>Quality check</b><small>Results verified</small></div><Check className="check-icon" size={16}/>
          </motion.div>
          <div className="visual-caption">INTELLIGENCE IN MOTION <span>● ● ●</span></div>
        </motion.div>
      </section>

      <section className="ticker"><div className="ticker-track"><span>THINK</span><Sparkles/><span>PLAN</span><Sparkles/><span>ACT</span><Sparkles/><span>VERIFY</span><Sparkles/><span>THINK</span><Sparkles/><span>PLAN</span><Sparkles/><span>ACT</span><Sparkles/><span>VERIFY</span><Sparkles/><span>THINK</span><Sparkles/><span>PLAN</span><Sparkles/><span>ACT</span><Sparkles/><span>VERIFY</span><Sparkles/></div></section>

      <section className="section-container section-block" id="capabilities">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="eyebrow">WHAT MAKES BOOMER DIFFERENT</div>
          <h2>10 capabilities.<br/><span className="gradient-text">One true agent.</span></h2>
          <p>Not another chatbot. Boomer is designed around outcomes — it plans, executes, verifies, remembers, and adapts until the job is done.</p>
        </motion.div>
        <div className="feature-grid">{features.map((f, i) => (
          <motion.article className="feature-card" key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
          >
            <div className="feature-icon">
              <f.icon size={21}/>
            </div>
            <div className="feature-number">0{i + 1}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <div className="feature-line"/>
          </motion.article>
        ))}</div>
      </section>

      <section className="section-container how-section" id="how">
        <motion.div className="section-heading centered" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="eyebrow">OUR STRONGEST DIFFERENTIATORS</div>
          <h2>Five pillars.<br/><span className="gradient-text">One powerful agent.</span></h2>
        </motion.div>
        <div className="steps-grid pillars-grid">{pillars.map((s, i) => (
          <motion.div className="step" key={s.n}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <div className="step-top"><motion.span animate={{ color: ['#ff6a00', '#ff9d40', '#ff6a00'] }} transition={{ duration: 3, repeat: Infinity }}>{s.n}</motion.span>{i < 4 && <div className="step-connector"/>}</div>
            <h3>{s.title}</h3><p>{s.desc}</p>
          </motion.div>
        ))}</div>
        <motion.div className="demo-window" initial={{ opacity: 0, y: 50, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>boomer workspace</span><span className="window-live"><span className="pulse-dot"/> LIVE</span></div>
          <div className="demo-content">
            <div className="demo-sidebar"><div className="demo-logo"><img src="/logo/logo.jpeg" alt="Boomer AI" className="brand-icon small"/> boomer</div><div className="side-item active"><Command size={14}/> Mission</div><div className="side-item"><Layers3 size={14}/> Projects</div><div className="side-item"><Clock3 size={14}/> Activity</div><div className="side-item"><LockKeyhole size={14}/> Memory</div></div>
            <div className="demo-main"><div className="demo-title"><div><small>YOUR MISSION</small><h4>Launch a product landing page</h4></div><span className="status-pill"><span className="pulse-dot"/> IN PROGRESS</span></div><div className="progress-row"><span>Execution progress</span><b>68%</b></div><div className="progress-bar"><motion.span initial={{ width: 0 }} whileInView={{ width: '68%' }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }} /></div><div className="task-list"><div className="task done"><Check size={15}/><span>Research audience and positioning</span><small>Completed</small></div><div className="task done"><Check size={15}/><span>Define page structure</span><small>Completed</small></div><div className="task active-task"><span className="task-spin"/><span>Generate copy and visual direction</span><small>Working</small></div><div className="task queued"><Circle size={15}/><span>Build responsive page</span><small>Queued</small></div></div><div className="agent-log"><Sparkles size={14}/><span><b>Boomer:</b> Positioning is clear. I'm generating the page content, then I'll build and test the responsive layout.</span></div></div>
          </div>
        </motion.div>
      </section>

      <section className="section-container architecture-section" id="architecture">
        {!isMobile && <><GlowOrb color="#ff6a00" size={400} x="20%" y="30%" delay={0} /><GlowOrb color="#22c55e" size={300} x="75%" y="60%" delay={2} /></>}
        <motion.div className="section-heading centered" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="eyebrow">UNDER THE HOOD</div>
          <h2>Agent<br/><span className="gradient-text">Architecture.</span></h2>
        </motion.div>
        <div className="arch-diagram">
          <motion.div className="arch-orchestrator"
            initial={{ opacity: 0, scale: 0.7, y: -20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
            whileHover={{ boxShadow: '0 0 40px rgba(255,106,0,0.15)', borderColor: '#ff6a0055' }}
          >
            <motion.div className="arch-icon-wrap orchestrator-icon" animate={{ boxShadow: ['0 0 0px #ff6a0000', '0 0 20px #ff6a0044', '0 0 0px #ff6a0000'] }} transition={{ duration: 2, repeat: Infinity }}>
              <Bot size={28}/>
            </motion.div>
            <b>Main Orchestrator Agent</b>
            <small>Understands and distributes the task</small>
          </motion.div>
          <FlowLine delay={0.3} id="top" />
          <div className="arch-agents-grid">
            {agents.map((a, i) => (
              <motion.div className="arch-agent-card" key={a.name}
                initial={{ opacity: 0, y: 40, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5, type: 'spring', stiffness: 120 }}
                whileHover={{ y: -8, boxShadow: '0 15px 35px rgba(255,106,0,0.1)', borderColor: '#ff6a0066', scale: 1.03 }}
              >
                <motion.div className="arch-icon-wrap" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                  <a.icon size={18}/>
                </motion.div>
                <b>{a.name}</b>
                <small>{a.desc}</small>
              </motion.div>
            ))}
          </div>
          <FlowLine delay={0.9} id="bot" />
          <motion.div className="arch-output"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.1, duration: 0.6, type: 'spring' }}
            whileHover={{ boxShadow: '0 0 40px rgba(139,204,96,0.15)' }}
          >
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <CheckCircle2 size={22} className="output-check"/>
            </motion.div>
            <b>Final Verified Output</b>
          </motion.div>
        </div>
      </section>

      <section className="section-container philosophy-section" id="philosophy">
        <motion.div className="philosophy-panel"
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="philosophy-header">
            <motion.h3 className="philosophy-title"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: '200% auto' }}
            >BOOMER AI</motion.h3>
            <motion.p className="philosophy-tagline" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              Think. Decide. Execute. Improve.
            </motion.p>
            <motion.small className="philosophy-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
              Our Agentic AI philosophy
            </motion.small>
          </div>
          <div className="philosophy-grid">
            {philosophy.map((p, i) => (
              <motion.div className="philosophy-item" key={p.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5, type: 'spring', stiffness: 100 }}
                whileHover={{ scale: 1.03, borderColor: '#ff6a0066', boxShadow: '0 8px 25px rgba(255,106,0,0.08)' }}
              >
                <motion.div className="philosophy-icon" whileHover={{ rotate: [0, -15, 15, 0] }} transition={{ duration: 0.3 }}>
                  <p.icon size={20}/>
                </motion.div>
                <div><b>{p.title}</b><small>{p.desc}</small></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-container principles-section" id="principles">
        <motion.div className="principles-panel"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="principles-copy">
            <div className="eyebrow">BUILT DIFFERENT, BY DESIGN</div>
            <h2>Trust the process.<br/><span className="gradient-text">See every step.</span></h2>
            <p>Autonomy shouldn't mean a black box. Boomer makes its plans, actions, progress, and checkpoints visible—so you're always in control.</p>
            <a href="#waitlist" className="text-link">Get to know Boomer <ArrowRight size={16}/></a>
          </div>
          <div className="principles-list">
            {[
              { icon: ShieldCheck, title: 'Human control', desc: 'Approval checkpoints for consequential actions.' },
              { icon: Zap, title: 'Adaptive execution', desc: 'Adjusts the plan when reality changes.' },
              { icon: Cpu, title: 'Transparent progress', desc: 'Know what it\'s doing and why.' },
            ].map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15 }}
                whileHover={{ x: 6 }}
              >
                <span className="principle-icon"><p.icon /></span>
                <div><b>{p.title}</b><small>{p.desc}</small></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="waitlist-section section-container" id="waitlist">
        <motion.div className="waitlist-orb" animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 4, repeat: Infinity }} />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="eyebrow"><span className="pulse-dot"/> EARLY ACCESS</div>
          <h2>Your goals deserve<br/><span className="gradient-text">an agent.</span></h2>
          <p>We're building a new way to work with AI. Get a first look when Boomer is ready.</p>
          <form className="waitlist-form" onSubmit={submit}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" required/>
            <motion.button className="button button-primary button-glow" type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              {submitted ? 'You’re on the list' : 'Get early access'} <ArrowRight size={16}/>
            </motion.button>
          </form>
          {submitted
            ? <div className="form-message"><Check size={15}/> Thanks — you're on our early access list.</div>
            : <div className="form-note">No spam. Just updates when we have something worth showing.</div>
          }
        </motion.div>
      </section>
    </main>

    <footer className="footer">
      <a href="#top" className="brand"><img src="/logo/logo.jpeg" alt="Boomer AI" className="brand-icon"/><span>boomer<span className="brand-ai">.ai</span></span></a>
      <span>Make AI get it done.</span>
      <div className="footer-right"><span className={`api-dot ${apiStatus}`}/><span>Backend {apiStatus}</span><span>© 2026 Boomer AI</span></div>
    </footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
