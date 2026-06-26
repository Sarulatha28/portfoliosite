import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Cpu,
  ShieldCheck,
  Award,
  FileText,
  Github,
  Linkedin,
  Heart,
  ExternalLink,
  Mail,
  ArrowUpRight,
  Menu,
  X,
  Terminal,
  Cloud,
  Brain,
  Code,
  Laptop,
  Smartphone,
  GitBranch,
} from "lucide-react";
import img1 from './assets/img1.jpg'
import img2 from './assets/img2.png'
import img3 from './assets/img3.png'
import img4 from './assets/img4.png'
import img5 from './assets/img5.png'

const currentTheme = {
  accent: "#8B5CF6",
  secondary: "#EC4899",
  text: "#F3F4F6",
  secondaryText: "#9CA3AF",
  card: "#111827",
  border: "#374151",
};

const esvaiimg = img3;
const port = img2;
const garments = img5;
const shopimg = img4;

const CONTACT_EMAIL = "sarulathav05@gmail.com";

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: "smooth" });
};

const handleHireMe = () => scrollToSection("contact");
const handleSeeProjects = () => scrollToSection("projects");

const SKILLS = [
  { name: "React", category: "frontend", description: "Hooks, Components, Routing, Context API, Responsive UI" },
  { name: "React Native", category: "mobile", description: "Cross-Platform Apps, Navigation, Expo, Native Components, API Integration" },
  { name: "Tailwind CSS", category: "frontend", description: "Flexbox, Grid, Animations, Responsive Design, Dark Mode" },
  { name: "JavaScript", category: "frontend", description: "ES6+, DOM, Async/Await, APIs, Array Methods" },
  { name: "Node.js", category: "backend", description: "REST APIs, Middleware, Authentication, File Upload" },
  { name: "Express.js", category: "backend", description: "Routing, JWT, CRUD Operations, MVC Architecture" },
  { name: "Java", category: "backend", description: "OOP, Collections, Exception Handling, JDBC" },
  { name: "MongoDB", category: "database", description: "Collections, Aggregation, CRUD, Atlas" },
  { name: "MySQL", category: "database", description: "Queries, Joins, Procedures, Database Design" },
  { name: "Git & GitHub", category: "tools", description: "Version Control, Branching, Collaboration, Deployment" },
  { name: "Postman", category: "tools", description: "API Testing, Request Collections, Documentation" },
  { name: "Figma", category: "tools", description: "UI Design, Wireframes, Prototypes" },
  { name: "Python", category: "backend", description: "OOP, Automation, Data Processing, Flask Basics" },
];

const NAV_LINKS = [
  { label: "Home", id: "hero" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Certifications", id: "certifications" },
];

// ==========================================
// NAVBAR
// ==========================================
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = (doc.scrollHeight || document.body.scrollHeight) - doc.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
      const offsets = NAV_LINKS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      const closest = offsets.reduce((a, b) => (a.top < b.top ? a : b));
      if (closest.top !== Infinity) setActive(closest.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 bg-[#070709]/80 backdrop-blur-xl border-b border-white/5" : "py-5 bg-transparent"
      }`}
    >
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5">
        <motion.div className="h-full" style={{ width: `${progress}%`, background: currentTheme.accent }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => handleNavClick("hero")}
          className="flex items-center gap-2 font-mono font-bold text-xl tracking-wide text-white"
        >
          V.SARULATHA<span style={{ color: currentTheme.accent }}></span>
        </button>

        <div className="hidden md:flex items-center gap-1 px-1.5 py-1.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="relative px-4 py-1.5 rounded-full text-xs font-mono transition-colors duration-300"
                style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.55)" }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: `${currentTheme.accent}30`, border: `1px solid ${currentTheme.accent}60` }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </div>

        <motion.button
          onClick={() => handleNavClick("contact")}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="hidden md:inline-flex px-5 py-2 rounded-lg text-xs font-mono font-bold text-black"
          style={{ backgroundColor: currentTheme.accent }}
        >
          Connect
        </motion.button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg border border-white/10 text-white/80"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden border-t border-white/5 mt-4 bg-[#070709]/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="py-2.5 text-sm font-mono text-left transition-colors"
                  style={{ color: active === link.id ? currentTheme.accent : "rgba(255,255,255,0.7)" }}
                >
                  &gt; {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick("contact")}
                className="mt-2 py-2.5 text-sm font-mono font-bold text-left"
                style={{ color: currentTheme.accent }}
              >
                &gt; Connect_
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// ==========================================
// INTERACTIVE PHYSICS BACKGROUND
// ==========================================
const InteractiveParticles = ({ currentTheme }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const particles = [];
    const particleCount = 60;
    const mouse = { x: null, y: null, radius: 180 };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = Math.random() * 20 + 8;
        this.alpha = Math.random() * 0.4 + 0.1;
      }
      draw() {
        ctx.fillStyle = currentTheme.accent;
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }
      update() {
        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            let force = (mouse.radius - distance) / mouse.radius;
            let directionX = (dx / distance) * force * this.density;
            let directionY = (dy / distance) * force * this.density;
            this.x -= directionX;
            this.y -= directionY;
          } else {
            if (this.x !== this.baseX) this.x -= (this.x - this.baseX) * 0.08;
            if (this.y !== this.baseY) this.y -= (this.y - this.baseY) * 0.08;
          }
        }
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    const handleMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const handleMouseLeave = () => { mouse.x = null; mouse.y = null; };
    const handleResize = () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => { p.update(); p.draw(); });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [currentTheme]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0 mix-blend-screen" />;
};

// ==========================================
// PROJECT CARD
// ==========================================
const ProjectCard = ({ project, index }) => {
  const [flipped, setFlipped] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(useSpring(y, { stiffness: 200, damping: 22 }), [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(useSpring(x, { stiffness: 200, damping: 22 }), [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) / rect.width);
    y.set((e.clientY - rect.top - rect.height / 2) / rect.height);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); setFlipped(false); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className="group relative w-full max-w-[320px] mx-auto h-[320px]"
      style={{ perspective: "1400px" }}
    >
      <div
        className="absolute -inset-1 rounded-[28px] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${currentTheme.accent}, ${currentTheme.secondary})` }}
      />
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX, width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d" }}
        className="rounded-2xl"
      >
        {/* FRONT */}
        <div style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }} className="absolute inset-0 rounded-2xl overflow-hidden border">
          <motion.img src={project.img} alt={project.name} style={{ transform: "translateZ(20px)" }} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.92) 100%)" }} />
          <div style={{ transform: "translateZ(30px)" }} className="absolute inset-0 flex flex-col justify-end p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ color: currentTheme.accent, background: `${currentTheme.accent}20` }}>
                  Project 0{index + 1}
                </span>
                <h3 className="text-lg font-black text-white leading-tight mt-1.5">{project.name}</h3>
              </div>
            </div>
            <p className="text-[11px] text-gray-400 font-medium mt-2 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: currentTheme.accent }} />
              Hover to flip for details
            </p>
          </div>
        </div>

        {/* BACK */}
        <div
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg) translateZ(0px)", transformStyle: "preserve-3d", borderColor: currentTheme.accent + "60" }}
          className="absolute inset-0 rounded-2xl border p-6 flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute inset-0 -z-10" style={{ background: `radial-gradient(circle at 30% 20%, ${currentTheme.accent}25, transparent 60%), #0B0D12` }} />
          <div className="absolute inset-0 -z-10 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ color: currentTheme.accent, background: `${currentTheme.accent}20` }}>Case Study</span>
            <h3 className="text-xl font-black text-white leading-tight mt-2.5">{project.name}</h3>
            <p className="text-xs text-gray-400 leading-relaxed mt-3">{project.desc}</p>
            {project.stack && (
              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.stack.map((tech) => (
                  <span key={tech} className="text-[10px] font-mono px-2 py-1 rounded-md border text-gray-300" style={{ borderColor: currentTheme.border }}>{tech}</span>
                ))}
              </div>
            )}
          </div>
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${currentTheme.accent}, #7C3AED)` }}
          >
            View Live Demo
            <ArrowUpRight size={14} />
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ==========================================
// CONTACT SECTION — unified, single CTA
// ==========================================
const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative py-32 z-10 border-t overflow-hidden"
      style={{ borderColor: currentTheme.border }}
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[180px] opacity-10 pointer-events-none"
        style={{ background: currentTheme.accent }}
      />

      <div className="relative max-w-4xl mx-auto px-6">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="uppercase tracking-[8px] text-xs font-semibold" style={{ color: currentTheme.accent }}>
            GET IN TOUCH
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight">
            Let's <span style={{ color: currentTheme.accent }}>Work Together</span>
          </h2>
          <p className="mt-4 text-sm md:text-base font-medium opacity-60 max-w-md mx-auto" style={{ color: currentTheme.secondaryText }}>
            Seeking a full-stack engineer ready to build modern, scalable products? One click is all it takes.
          </p>
        </motion.div>

        {/* Single unified CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-3xl border p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8"
          style={{
            borderColor: currentTheme.border,
            background: `linear-gradient(135deg, ${currentTheme.accent}12, ${currentTheme.secondary}08, transparent)`,
          }}
        >
          {/* Left: info */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span
                className="inline-block w-2 h-2 rounded-full animate-pulse"
                style={{ background: "#22c55e" }}
              />
              <span className="text-xs font-mono text-green-400">Available for work</span>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-white">Got a build in mind?</h3>
            <p className="text-sm text-gray-500 mt-1.5 font-medium">
              Open to full-stack roles and freelance collaborations.
            </p>
            <p
              className="mt-3 text-sm font-mono"
              style={{ color: currentTheme.accent }}
            >
              {CONTACT_EMAIL}
            </p>
          </div>

          {/* Right: single button */}
        <div className="flex-shrink-0">
  <motion.div
    whileHover={{ scale: 1.05, y: -3 }}
    whileTap={{ scale: 0.97 }}
  >
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white text-sm shadow-2xl transition-all"
      style={{
        background: `linear-gradient(135deg, ${currentTheme.accent}, #7C3AED)`,
        boxShadow: `0 8px 32px ${currentTheme.accent}40`,
        textDecoration: "none",
      }}
    >
      <Mail size={18} />
      Send Message
    </a>
  </motion.div>
</div>
        </motion.div>

      
      </div>
    </section>
  );
};

const CERTIFICATIONS = [
  { title: "Cyber Security Foundations – Great Learning", description: "Learned cybersecurity fundamentals, network security concepts, threat management, and secure computing practices.", icon: <ShieldCheck size={18} />, tag: "Security" },
  { title: "AWS Practical Workshop – Kongu Engineering College", description: "Gained hands-on experience with AWS cloud services, deployment strategies, and cloud infrastructure management.", icon: <Cpu size={18} />, tag: "Cloud" },
  { title: "Journey to Cloud: Envisioning Your Solution – IBM SkillsBuild", description: "Explored cloud computing concepts, solution design approaches, and modern cloud technologies.", icon: <Cloud size={18} />, tag: "Cloud" },
  { title: "Artificial Intelligence – Novitech", description: "Learned AI fundamentals, machine learning concepts, and practical applications of intelligent systems.", icon: <Brain size={18} />, tag: "AI" },
  { title: "Paper Presentation – Hindusthan College", description: "Presented technical ideas and research concepts, enhancing communication and presentation skills.", icon: <FileText size={18} />, tag: "Presentation" },
  { title: "Introduction to Agile Methodology – Infosys Springboard", description: "Studied Agile principles, Scrum practices, sprint planning, and collaborative project management techniques.", icon: <BookOpen size={18} />, tag: "Agile" },
  { title: "Python Basics – HackerRank", description: "Demonstrated proficiency in Python programming, problem-solving, and fundamental coding concepts.", icon: <Code size={18} />, tag: "Programming" },
  { title: "MERN Stack Course – KGISL Institute", description: "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js.", icon: <Laptop size={18} />, tag: "MERN" },
  { title: "MERN Stack Hackathon – KGISL Institute", description: "Collaborated in a hackathon environment to build innovative full-stack solutions using the MERN stack.", icon: <Award size={18} />, tag: "Hackathon" },
  { title: "Android App Development – Naan Mudhalvan", description: "Learned Android application development, mobile UI design, and app deployment fundamentals.", icon: <Smartphone size={18} />, tag: "Mobile" },
  { title: "Continuous Integration & Continuous Delivery (CI/CD) – Infosys Springboard", description: "Explored DevOps practices, automated testing pipelines, continuous integration, and deployment workflows.", icon: <GitBranch size={18} />, tag: "DevOps" },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="relative py-32 z-10 border-t overflow-hidden" style={{ borderColor: currentTheme.border }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[180px] opacity-10 pointer-events-none" style={{ background: currentTheme.accent }} />
      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Milestones &amp; <span style={{ color: currentTheme.accent }}>Credentials</span>
          </h2>
        </motion.div>

        <div className="relative pl-10 md:pl-14">
          <div className="absolute left-[15px] md:left-[19px] top-2 bottom-2 w-px" style={{ background: `linear-gradient(180deg, ${currentTheme.accent}, transparent)` }} />
          <div className="space-y-6">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.div key={cert.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }} className="relative group">
                <div className="absolute -left-10 md:-left-14 top-5 w-[31px] h-[31px] md:w-[39px] md:h-[39px] rounded-full flex items-center justify-center border bg-gray-950 z-10 transition-colors duration-300 group-hover:border-purple-400" style={{ borderColor: currentTheme.border, color: currentTheme.accent }}>
                  {cert.icon}
                </div>
                <div className="rounded-2xl border bg-white/[0.02] backdrop-blur-sm px-6 py-5 transition-all duration-300 group-hover:bg-white/[0.05] group-hover:border-purple-400/40" style={{ borderColor: currentTheme.border }}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-base font-bold tracking-tight text-gray-100">{cert.title}</h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ color: currentTheme.accent, background: `${currentTheme.accent}15` }}>{cert.tag}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">{cert.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// FOOTER — clean, no duplicate CTA
// ==========================================
const Footer = () => {
  return (
    <footer className="pt-12 pb-8 border-t z-10 relative bg-gray-950 overflow-hidden" style={{ borderColor: currentTheme.border }}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full blur-[160px] opacity-10 pointer-events-none" style={{ background: currentTheme.accent }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <h2 className="text-xl font-black tracking-tight text-white font-mono">
              V.SARULATHA<span style={{ color: currentTheme.accent }}>_</span>
            </h2>
            <p className="max-w-sm text-xs font-medium text-gray-500 leading-relaxed">
              Building reliable production layouts and data systems with absolute programmatic focus.
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[10px] font-mono uppercase tracking-wider text-gray-600">Core Directory</h3>
            <div className="flex flex-col gap-2 text-xs font-bold text-gray-400">
              {NAV_LINKS.map((link) => (
                <button key={link.label} onClick={() => scrollToSection(link.id)} className="text-left hover:text-white hover:translate-x-1 transition-all w-fit">
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sync */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[10px] font-mono uppercase tracking-wider text-gray-600">Sync Pipeline</h3>
            <div className="flex gap-3">
              <a href="https://github.com/Sarulatha28" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border text-gray-400 hover:text-white hover:border-purple-400/50 transition-colors" style={{ borderColor: currentTheme.border }}>
                <Github size={16} />
              </a>
              <a href="https://www.linkedin.com/in/sarulatha-v-b129182b9" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border text-gray-400 hover:text-white hover:border-purple-400/50 transition-colors" style={{ borderColor: currentTheme.border }}>
                <Linkedin size={16} />
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="p-2.5 rounded-xl border text-gray-400 hover:text-white hover:border-purple-400/50 transition-colors" style={{ borderColor: currentTheme.border }}>
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t text-[10px] font-semibold text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: currentTheme.border }}>
          <p>© 2026 V. Sarulatha. Compilation completed successfully.</p>
         
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// MAIN APP
// ==========================================
export default function PortfolioStructure() {
  const [activeBentoTab, setActiveBentoTab] = useState("all");

  const filteredSkills = activeBentoTab === "all" ? SKILLS : SKILLS.filter((s) => s.category === activeBentoTab);

  const projects = [
    { name: "E-Sevai Interface", img: esvaiimg, desc: "Digital service platform built using the MERN stack with real-time request handling, status tracking, and role-based access for citizen services.", demo: "https://staresevaimaiyam.netlify.app/", stack: ["React", "Node.js", "MongoDB", "Express"] },
    { name: "E-Commerce Website", img: port, desc: "Implemented an interactive Add to Cart animation for foot products, enhancing user engagement and providing a smooth shopping experience.", demo: "https://sarulatha28.github.io/myportfolio/", stack: ["React", "Tailwind", "Framer Motion"] },
    { name: "Garments Portal", img: garments, desc: "Responsive e-commerce style garment showcase platform optimized for fast load times, SEO discoverability, and mobile-first browsing.", demo: "https://svgarments.netlify.app/", stack: ["React", "Tailwind", "SEO"] },
    { name: "Ecommerce System", img: shopimg, desc: "A responsive e-commerce platform that allows users to browse products, add items to the cart, and enjoy a seamless online shopping experience.", demo: "https://shopneste-commerce.netlify.app", stack: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB"] },
  ];

  return (
    <div className="relative w-full overflow-hidden bg-gray-950 text-gray-100 selection:bg-purple-500 selection:text-white">
      <Navbar />
      <InteractiveParticles currentTheme={currentTheme} />

  <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
  <div className="absolute inset-0 overflow-hidden">
    <motion.div animate={{ x: [0, 100, 0], y: [0, -50, 0] }} transition={{ duration: 15, repeat: Infinity }}
      className="absolute top-20 left-20 w-72 h-72 rounded-full blur-[120px] opacity-20"
      style={{ background: currentTheme.accent }} />
    <motion.div animate={{ x: [0, -100, 0], y: [0, 50, 0] }} transition={{ duration: 18, repeat: Infinity }}
      className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-[150px] opacity-20"
      style={{ background: "#8b5cf6" }} />
  </div>

  <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-20">
    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* LEFT SIDE — unchanged */}
      <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6"
          style={{ background: `${currentTheme.accent}20`, color: currentTheme.accent }}>
          👋 Welcome To My Portfolio
        </motion.span>

        <h1 className="text-5xl md:text-7xl font-black leading-tight">
          Hi, I'm<br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
            V. Sarulatha
          </span>
        </h1>

        <motion.h2 animate={{ opacity: [0.6, 1, 0.6] }} transition={{ repeat: Infinity, duration: 3 }}
          className="text-2xl md:text-4xl font-bold mt-4" style={{ color: currentTheme.text }}>
          React & React Native Developer
        </motion.h2>

        <p className="mt-6 text-lg leading-relaxed max-w-xl" style={{ color: currentTheme.secondaryText }}>
          React & React Native Developer crafting modern web and mobile applications with clean code,
          responsive design, and exceptional user experiences using React, Node.js, MongoDB, and Tailwind CSS.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <motion.button whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.95 }}
            onClick={handleHireMe} className="px-8 py-4 rounded-2xl text-white font-semibold"
            style={{ background: currentTheme.accent }}>
            Hire Me
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={handleSeeProjects} className="px-8 py-4 rounded-2xl border font-semibold"
            style={{ borderColor: currentTheme.border }}>
            View Projects
          </motion.button>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-12 max-w-xs">
          {[{ number: "6+", text: "Projects" }, { number: "10+", text: "Certificates" }].map((item, i) => (
            <motion.div key={i} whileHover={{ y: -8 }} className="p-5 rounded-2xl backdrop-blur-xl border"
              style={{ borderColor: currentTheme.border }}>
              <h3 className="text-3xl font-black" style={{ color: currentTheme.accent }}>{item.number}</h3>
              <p className="text-sm mt-1">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* RIGHT SIDE — Floating Skills Orbit */}
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }} className="relative flex justify-center items-center">

        <div className="relative w-[340px] h-[340px]">

          {/* Center badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full flex flex-col items-center justify-center z-10"
            style={{ background: `linear-gradient(135deg, ${currentTheme.accent}, #8b5cf6)`, boxShadow: `0 0 40px ${currentTheme.accent}80` }}>
            <span className="text-3xl">💻</span>
            <span className="text-xs font-bold text-purple-200 mt-1">DEV</span>
          </div>

          {/* Orbit ring 1 */}
          <OrbitRing size={180} duration={10} skills={[
            { icon: "⚛️", label: "React", bg: "linear-gradient(135deg,#0ea5e9,#0284c7)", angle: 0 },
            { icon: "🟢", label: "Node", bg: "linear-gradient(135deg,#22c55e,#16a34a)", angle: 180 },
          ]} />

          {/* Orbit ring 2 */}
          <OrbitRing size={270} duration={16} reverse skills={[
            { icon: "JS", label: "JS", bg: "linear-gradient(135deg,#facc15,#ca8a04)", angle: 0 },
            { icon: "🍃", label: "Mongo", bg: "linear-gradient(135deg,#4ade80,#166534)", angle: 90 },
            { icon: "🌊", label: "Tailwind", bg: "linear-gradient(135deg,#06b6d4,#0e7490)", angle: 270 },
          ]} />

          {/* Orbit ring 3 */}
          <OrbitRing size={340} duration={22} skills={[
            { icon: "🔀", label: "Git", bg: "linear-gradient(135deg,#f97316,#c2410c)", angle: 0 },
            { icon: "🎨", label: "Figma", bg: "linear-gradient(135deg,#ec4899,#9333ea)", angle: 120 },
            { icon: "📱", label: "R.Native", bg: "linear-gradient(135deg,#818cf8,#4f46e5)", angle: 240 },
          ]} />
        </div>
      </motion.div>

    </div>
  </div>
</section>

      {/* SKILLS */}
      <section id="skills" className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div animate={{ x: [0, 100, 0], y: [0, -50, 0] }} transition={{ duration: 15, repeat: Infinity }} className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-20" style={{ background: currentTheme.accent }} />
          <motion.div animate={{ x: [0, -100, 0], y: [0, 50, 0] }} transition={{ duration: 18, repeat: Infinity }} className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-20" style={{ background: currentTheme.secondary }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-20">
            <span className="uppercase tracking-[8px] text-sm font-semibold" style={{ color: currentTheme.accent }}>MY TECH STACK</span>
            <h2 className="mt-4 text-5xl md:text-7xl font-black">
              Skills &<span style={{ color: currentTheme.accent }}> Technologies</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto mt-5">Building responsive, scalable and modern digital products.</p>
          </motion.div>

          <div className="flex justify-center flex-wrap gap-4 mb-20">
            {["all", "frontend", "backend", "database", "tools"].map((tab) => (
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} key={tab} onClick={() => setActiveBentoTab(tab)}
                className={`px-6 py-3 rounded-full border transition-all duration-300 capitalize ${activeBentoTab === tab ? "text-white" : "text-white/50 border-white/10"}`}
                style={activeBentoTab === tab ? { background: currentTheme.accent, borderColor: currentTheme.accent } : {}}
              >
                {tab}
              </motion.button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => (
                <motion.div key={skill.name} layout initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, delay: index * 0.05 }} whileHover={{ y: -15, scale: 1.02 }} className="group relative">
                  <div className="absolute inset-0 rounded-[30px] blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" style={{ background: `linear-gradient(135deg, ${currentTheme.accent}, transparent, ${currentTheme.secondary})` }} />
                  <div className="relative h-full rounded-[30px] border border-white/10 bg-black/40 backdrop-blur-2xl p-7 overflow-hidden">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-2xl font-bold">{skill.name}</h3>
                      <span className="text-[10px] uppercase tracking-[3px] px-3 py-1 rounded-full" style={{ background: `${currentTheme.accent}20`, color: currentTheme.accent }}>{skill.category}</span>
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed mb-6">{skill.description}</p>
                    <ul className="space-y-2 text-sm">
                      {skill.description.split(", ").map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-white/80">
                          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: currentTheme.accent }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500" style={{ background: currentTheme.accent }} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative py-32 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <span className="uppercase tracking-[8px] text-sm font-semibold" style={{ color: currentTheme.accent }}>SELECTED WORK</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-black">
              Featured <span style={{ color: currentTheme.accent }}>Projects</span>
            </h2>
            <p className="text-white/40 max-w-md mx-auto mt-4 text-sm font-medium">Hover any card to flip it and see the full case study.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CertificationsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
const OrbitRing = ({ size, duration, reverse = false, skills }) => {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 rounded-full border"
      style={{
        width: size, height: size,
        marginLeft: -size / 2, marginTop: -size / 2,
        borderColor: "rgba(255,255,255,0.07)",
      }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}>
      {skills.map((skill, i) => {
        const rad = (skill.angle * Math.PI) / 180;
        const x = (size / 2) * Math.cos(rad - Math.PI / 2);
        const y = (size / 2) * Math.sin(rad - Math.PI / 2);
        return (
          <motion.div key={i}
            className="absolute w-12 h-12 rounded-xl flex flex-col items-center justify-center"
            style={{
              background: skill.bg,
              top: "50%", left: "50%",
              marginLeft: x - 24, marginTop: y - 24,
              boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
            }}
            animate={{ rotate: reverse ? 360 : -360 }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}>
            <span className="text-lg leading-none">{skill.icon}</span>
            <span className="text-[8px] font-bold text-white opacity-90 mt-0.5">{skill.label}</span>
          </motion.div>
        );
      })}
    </motion.div>
  );
};