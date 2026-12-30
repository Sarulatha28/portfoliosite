
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { 
  Terminal, Cpu, Shield, Layers, Globe, Maximize2, 
  ArrowUpRight, Github, Linkedin, ExternalLink, Flame, CheckCircle2 
} from "lucide-react";
import Navbar from "./Navbar"; // Integrated external navbar component

// ==========================================
// 1. CYBERNEO AMBIENT GRID SYSTEM
// ==========================================
const CyberGridBackground = ({ currentTheme }) => {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#070709]">
      {/* Neo-Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.04]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, ${currentTheme.accent || '#8B5CF6'} 1px, transparent 1px),
            linear-gradient(to bottom, ${currentTheme.accent || '#8B5CF6'} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Kinetic Vignette Glows */}
      <div 
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[180px] opacity-20 dynamic-pulse"
        style={{ background: `radial-gradient(circle, ${currentTheme.accent || '#8B5CF6'} 0%, transparent 80%)` }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[150px] opacity-15"
        style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 80%)' }}
      />
    </div>
  );
};

// ==========================================
// 2. KINETIC TEXT REVEAL ANIMATION
// ==========================================
const SplitTextReveal = ({ text, className, delay = 0 }) => {
  const letters = Array.from(text);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay * i },
    }),
  };

  const childVariants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 25, stiffness: 200 },
    },
    hidden: {
      opacity: 0,
      y: 40,
      transition: { type: "spring", damping: 25, stiffness: 200 },
    },
  };

  return (
    <motion.span className={`inline-block overflow-hidden ${className}`} variants={containerVariants} initial="hidden" animate="visible">
      {letters.map((letter, index) => (
        <motion.span key={index} className="inline-block whitespace-pre" variants={childVariants}>
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
};

// ==========================================
// 3. PERSPECTIVE TERMINAL & CARD ENGINE
// ==========================================
const PerspectiveTerminal = ({ children, currentTheme }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    setRotateX(-(mouseY / height) * 15);
    setRotateY((mouseX / width) * 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      style={{ transformStyle: "preserve-3d" }}
      className="w-full max-w-xl aspect-square border border-white/10 rounded-2xl p-6 relative bg-black/60 backdrop-blur-2xl shadow-2xl overflow-hidden group"
    >
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%),linear-gradient(90deg,rgba(255,0,0,0.05),rgba(0,255,0,0.02),rgba(0,0,255,0.05))] bg-[length:100%_4px,300%_100%] z-20" />
      <div style={{ transform: "translateZ(30px)" }} className="h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};

// ==========================================
// 4. KINETIC INTERACTIVE PROJECT CARD
// ==========================================
const InteractiveProjectCard = ({ project, currentTheme }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    setRotateX(-(mouseY / height) * 20);
    setRotateY((mouseX / width) * 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      style={{ transformStyle: "preserve-3d" }}
      className="group relative w-full max-w-[340px] h-[260px] mx-auto rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent p-5 flex flex-col justify-between overflow-hidden shadow-xl backdrop-blur-md hover:border-white/20 transition-colors duration-300"
    >
      {/* Futuristic Scanline Layer */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,300%_100%]" />
      
      {/* DEFAULT STATE VIEW */}
      <div style={{ transform: "translateZ(20px)" }} className="space-y-3 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-4">
        <div className="p-2.5 w-max rounded-lg bg-white/5 text-white/70 border border-white/5">
          <Globe size={18} />
        </div>
        <h3 className="text-lg font-black tracking-tight text-white">{project.name}</h3>
        <div className="flex flex-wrap gap-1 font-mono text-[9px] text-white/40 uppercase tracking-wider">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="px-1.5 py-0.5 rounded bg-white/5">{t}</span>
          ))}
        </div>
      </div>

      {/* HOVER HOVER POP-UP MATRIX STATE */}
      <div 
        style={{ transform: "translateZ(40px)" }} 
        className="absolute inset-0 p-5 bg-[#0b0a0f]/95 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between pointer-events-none group-hover:pointer-events-auto"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-mono font-bold tracking-tight text-white" style={{ color: currentTheme.accent }}>
              {project.name}
            </h4>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-1.5 rounded-md bg-white/5 text-white hover:bg-white/10 transition-colors flex items-center gap-1 text-[10px] font-mono"
            >
              Live Demo <ExternalLink size={12} />
            </a>
          </div>
          <p className="text-[11px] font-mono text-white/60 leading-relaxed line-clamp-4">
            {project.desc}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-1 font-mono text-[8px] text-white/40 uppercase pt-2 border-t border-white/5">
          {project.tech.map((t) => (
            <span key={t} className="px-1.5 py-0.5 rounded bg-white/5 text-white/60">{t}</span>
          ))}
        </div>
      </div>

      {/* Static Footer Accent inside default view */}
      <div className="text-[9px] font-mono text-white/20 uppercase tracking-widest group-hover:opacity-0 transition-opacity">
        [Inspect Matrix Runtime]
      </div>
    </motion.div>
  );
};

// ==========================================
// MAIN REENGINEERED PORTFOLIO MODULE
// ==========================================
export default function PortfolioStructure({ theme, currentTheme = { accent: "#8B5CF6", card: "#111015", text: "#FFFFFF", secondaryText: "#9999A1", border: "#22212A" } }) {
  const [activeBentoTab, setActiveBentoTab] = useState("all");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const bentoSkills = [
    { name: "React.js", category: "frontend", icon: "⚛️" },
    { name: "Node.js", category: "backend", icon: "🚀" },
    { name: "Express.js", category: "backend", icon: "⚡" },
    { name: "MongoDB", category: "database", icon: "🍃" },
    { name: "Tailwind CSS", category: "frontend", icon: "🎨" },
    { name: "JavaScript ES6+", category: "frontend", icon: "🟨" },
    { name: "Python Engine", category: "core", icon: "🐍" },
    { name: "Java Runtime", category: "core", icon: "☕" },
    { name: "Git Architecture", category: "tools", icon: "🐙" },
    { name: "AWS S3/EC2", category: "tools", icon: "☁️" },
  ];

  const filteredSkills = activeBentoTab === "all" 
    ? bentoSkills 
    : bentoSkills.filter(s => s.category === activeBentoTab);

  return (
    <div className="relative w-full bg-[#070709] text-white overflow-hidden select-none font-sans">
      
      {/* Embedded Global Modular Navbar */}
      <Navbar />

      {/* Top Cinematic Interactive Progress Tracker */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] transform origin-left z-50" style={{ scaleX, backgroundColor: currentTheme.accent }} />

      <CyberGridBackground currentTheme={currentTheme} />

      {/* ================== CYBER HERO RUNTIME ================== */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 w-full items-center">
          
          {/* Left Main Interface Console */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: currentTheme.accent }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: currentTheme.accent }} />
              </span>
              <span className="text-xs uppercase tracking-widest text-white/60 font-mono">System Status: Operational</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95] flex flex-col">
              <span className="text-white/40 font-light text-4xl md:text-5xl mb-2">Hello, Initializing...</span>
              <SplitTextReveal text="V. Sarulatha" className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/50 font-extrabold" />
            </h1>

            <h2 className="text-2xl md:text-3xl font-mono tracking-tighter inline-flex items-center gap-2 font-bold" style={{ color: currentTheme.accent }}>
              <Terminal size={24} /> Full Stack Core Engineer
            </h2>

            <p className="max-w-xl text-base md:text-lg text-white/60 leading-relaxed font-normal font-mono">
              &gt; Specializing in architecting highly optimized client web matrices and microservices. Blending pristine modular interface frames with distributed asynchronous data layers.
            </p>

            {/* Micro Terminal Action Elements */}
            <div className="flex flex-wrap gap-4 pt-4">
              <motion.button 
                whileHover={{ scale: 1.02, letterSpacing: "0.05em" }} 
                whileTap={{ scale: 0.98 }} 
                className="px-8 py-4 rounded-lg text-sm font-mono font-bold tracking-wide relative overflow-hidden text-black transition-all shadow-2xl shadow-purple-500/10"
                style={{ backgroundColor: currentTheme.accent }}
              >
                <span>Initialize Connect_</span>
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.07)" }} 
                whileTap={{ scale: 0.98 }} 
                className="px-8 py-4 rounded-lg text-sm font-mono font-bold tracking-wide border border-white/10 bg-white/[0.02] transition-all flex items-center gap-2"
              >
                Inspect Index <ArrowUpRight size={16} />
              </motion.button>
            </div>

            {/* Structural Counter Readouts */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5 max-w-lg font-mono">
              {[
                { count: "10+", desc: "Deployments" },
                { count: "05+", desc: "Core Engines" },
                { count: "3-Star", desc: "HackerRank Java" }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-2xl font-black text-white">{stat.count}</div>
                  <div className="text-xs text-white/40 uppercase tracking-wider">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Holographic Engine Canvas */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <PerspectiveTerminal currentTheme={currentTheme}>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs font-mono text-white/30 tracking-widest">MERN_KERNEL.sys</span>
              </div>
              
              <div className="flex-grow flex flex-col justify-center items-center py-10 relative">
                <motion.div 
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="text-[110px] filter drop-shadow-[0_0_35px_rgba(139,92,246,0.25)] select-none pointer-events-none"
                >
                  ⚛️
                </motion.div>
                <div className="absolute font-mono text-[9px] text-white/20 tracking-wider bottom-2">SYS_MATRIX ACTIVE</div>
              </div>

              <div className="border-t border-white/5 pt-4 space-y-1.5 font-mono text-xs text-white/50">
                <div>$ npm init desktop-environment --v2026</div>
                <div className="text-green-400">&gt; Structure loaded flawlessly.</div>
              </div>
            </PerspectiveTerminal>
          </div>
        </div>
      </section>

      {/* ================== TECHNICAL ARMORY ================== */}
<section
  id="skills"
  className="relative py-32 overflow-hidden"
>
  {/* Animated Background */}
  <div className="absolute inset-0 overflow-hidden">
    <motion.div
      animate={{
        x: [0, 100, 0],
        y: [0, -50, 0],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
      }}
      className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-20"
      style={{ background: currentTheme.accent }}
    />

    <motion.div
      animate={{
        x: [0, -100, 0],
        y: [0, 50, 0],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
      }}
      className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-20"
      style={{ background: currentTheme.secondary }}
    />
  </div>

  <div className="relative max-w-7xl mx-auto px-6">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-20"
    >
      <span
        className="uppercase tracking-[8px] text-sm font-semibold"
        style={{ color: currentTheme.accent }}
      >
        MY TECH STACK
      </span>

      <h2 className="mt-4 text-5xl md:text-7xl font-black">
        Skills &
        <span style={{ color: currentTheme.accent }}>
          {" "}Technologies
        </span>
      </h2>

      <p className="text-white/50 max-w-xl mx-auto mt-5">
        Building responsive, scalable and modern digital products.
      </p>
    </motion.div>

    {/* Category Tabs */}
    <div className="flex justify-center flex-wrap gap-4 mb-20">
      {["all", "frontend", "backend", "database", "tools"].map((tab) => (
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          key={tab}
          onClick={() => setActiveBentoTab(tab)}
          className={`px-6 py-3 rounded-full border transition-all duration-300 capitalize ${
            activeBentoTab === tab
              ? "text-white"
              : "text-white/50 border-white/10"
          }`}
          style={
            activeBentoTab === tab
              ? {
                  background: currentTheme.accent,
                  borderColor: currentTheme.accent,
                }
              : {}
          }
        >
          {tab}
        </motion.button>
      ))}
    </div>

    {/* Skills Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      <AnimatePresence>

        {filteredSkills.map((skill, index) => (

          <motion.div
            key={skill.name}
            initial={{
              opacity: 0,
              y: 80,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            whileHover={{
              rotateX: 10,
              rotateY: 10,
              y: -12,
            }}
            className="group relative"
          >

            {/* Gradient Border */}
            <div
              className="absolute inset-0 rounded-[30px] blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500"
              style={{
                background: `linear-gradient(135deg,
                ${currentTheme.accent},
                transparent,
                ${currentTheme.secondary})`,
              }}
            />

            {/* Card */}
            <div className="relative h-full rounded-[30px] border border-white/10 bg-black/40 backdrop-blur-2xl p-8 overflow-hidden">

              {/* Floating Icon */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-6xl mb-8"
              >
                {skill.icon}
              </motion.div>

              <h3 className="text-2xl font-bold mb-3">
                {skill.name}
              </h3>

              <div
                className="inline-flex px-4 py-2 rounded-full text-xs uppercase tracking-wider"
                style={{
                  color: currentTheme.accent,
                  background: `${currentTheme.accent}15`,
                }}
              >
                {skill.category}
              </div>

              {/* Bottom Line Animation */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-0 left-0 h-1"
                style={{
                  background: currentTheme.accent,
                }}
              />

            </div>

          </motion.div>

        ))}
      </AnimatePresence>

    </div>
  </div>
</section>

      {/* ================== INTERACTIVE TERMINAL PROJECTS ================== */}
      <section id="projects" className="relative py-28 z-10 border-t border-white/5 max-w-7xl mx-auto px-6">
        <div className="space-y-2 mb-16 text-left">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">
            Production <span style={{ color: currentTheme.accent }}>Clusters</span>
          </h2>
          <p className="text-sm font-mono text-white/40">Live platform operations executing performant computational logic structures.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {[
            { name: "E-Sevai Interface", desc: "Digital service infrastructure supporting real-time MERN application pipelines and administrative transaction logic routing pipelines.", link: "https://staresevaimaiyam.netlify.app/", tech: ["React", "Node", "MongoDB"] },
            { name: "Architect Portfolio", desc: "Premium deployment featuring hardware-accelerated state architecture, kinetic UI paradigms, and real-time canvas calculations.", link: "https://sarulatha28.github.io/myportfolio/", tech: ["React", "Framer Motion", "Canvas"] },
            { name: "Garments Portal", desc: "E-commerce pipeline realizing optimized 30% metric increment sequences in loading asset benchmarks via unified lazy code patterns.", link: "https://svgarments.netlify.app/", tech: ["HTML5", "CSS3", "JavaScript"] }
          ].map((project, index) => (
            <InteractiveProjectCard key={index} project={project} currentTheme={currentTheme} />
          ))}
        </div>
      </section>

      {/* ================== SYSTEM MILESTONES ================== */}
      <section id="certifications" className="relative py-28 z-10 border-t border-white/5 max-w-7xl mx-auto px-6">
        <div className="space-y-2 mb-16 text-left">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">
            System <span style={{ color: currentTheme.accent }}>Milestones</span>
          </h2>
          <p className="text-sm font-mono text-white/40">Verified development logs, academic completions, and strategic tournament benchmarks.</p>
        </div>

        <div className="grid grid
        -cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Infosys Springboard – CI/CD", desc: "Automated verification sequences, infrastructure configuration modules, and cloud compilation deployment frames.", category: "DevOps" },
            { title: "Infosys Springboard – Agile", desc: "Scrum loop methodologies, fast sprint cycle architectures, and operational group alignment mechanics.", category: "Management" },
            { title: "Cloud Engineering (KEC)", desc: "Explored micro-instance infrastructure frameworks and multi-region scaling models inside cloud grids.", category: "Cloud" },
            { title: "MERN Hackathon (KGISL)", desc: "Engineered operational fast-cycle server components beneath highly accelerated submission timers.", category: "Hackathon" },
            { title: "MERN Stack Mastery", desc: "Validated microservice data routers, structured schemas, and responsive state composition frames.", category: "Fullstack" },
            { title: "Python – HackerRank Stars", desc: "4-Star rank validation executing operational algorithmic tasks and script sequence logic arrays.", category: "Competitive" },
            { title: "Java – HackerRank Stars", desc: "3-Star runtime validation confirming structured programming models and complex entity mutations.", category: "Competitive" },
            { title: "Big Data Analytics Setup", desc: "Evaluated heavy industrial analytics routing nodes and streaming parser pipelines at Hindusthan.", category: "Symposium" },
            { title: "Cyber Security Foundations", desc: "Analyzed secure transport protocols, cryptanalysis baselines, and infrastructure defense profiles via Great Learning.", category: "Security" }
          ].map((item, idx) => (
            <div key={idx} className="p-5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-colors flex flex-col justify-between space-y-4 font-mono">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] text-white/30 tracking-widest uppercase">
                  <span>[{item.category}]</span>
                  <CheckCircle2 size={12} className="text-green-500/80" />
                </div>
                <h3 className="text-sm font-bold text-white tracking-tight">{item.title}</h3>
                <p className="text-[11px] text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================== MONOLITHIC KINETIC FOOTER ================== */}
      <footer className="relative pt-24 pb-8 border-t border-white/10 z-10 max-w-7xl mx-auto px-6 font-mono bg-gradient-to-t from-[#0b0a0f] to-transparent">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12">
          <div className="md:col-span-6 space-y-4">
            <h2 className="text-2xl font-black tracking-tighter text-white uppercase">
              V. <span style={{ color: currentTheme.accent }}>Sarulatha</span>
            </h2>
            <p className="max-w-xs text-xs text-white/50 leading-relaxed">
              Compiling performant interface frameworks with pixel-level precision. Open for immediate technical collaborations.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white/40">// Index Config</div>
            <div className="grid grid-cols-1 gap-1.5 text-xs">
              {["Hero", "Skills", "Projects", "Certifications"].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-white transition-colors text-left w-max">
                  &gt; {link}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white/40">// Social Hub</div>
            <div className="flex gap-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 border border-white/5 rounded-lg bg-white/[0.02] text-white/60 hover:text-white hover:border-white/20 transition-all">
                <Github size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 border border-white/5 rounded-lg bg-white/[0.02] text-white/60 hover:text-white hover:border-white/20 transition-all">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-[10px] text-white/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 V. Sarulatha. Core System Compiled Successfully.</p>
          <div className="flex items-center gap-1.5 text-white/20">
            <span>Powered by React 19 & Framer Matrix</span>
          </div>
        </div>
      </footer>
    </div> 
  );
}
