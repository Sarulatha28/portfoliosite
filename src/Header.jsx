import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useMotionValue, useTransform, useAnimationFrame } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight, Code2, Layers, Monitor, Server, Wrench, Briefcase, Rocket, Award, Menu, X } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, go, NAV, SKILLS, PROJECTS } from "../../portfolio/src/assets/Data";

const glass = "bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]";
const MENU = NAV.some(([, id]) => id === "experience") ? NAV : [NAV[0], ["Experience", "experience"], ...NAV.slice(1)];

const JOBS = [
  ["React JS and React Native Developer", "Cheran Softwares", "Current", "Building ERP and job portal products. First 3 months as a React JS developer, the next 3 months on React Native apps, and React JS since then."],
  ["Intern", "Tamizhi.AI, Tiruppur", "Internship", ""],
];

const WORK = [
  ["ERP website", ["Staff management", "Attendance", "Tickets", "Compliance calendar", "Construction land", "Client payment backlog", "Accounts", "Bills"]],
  ["Job website", ["Candidate portal", "Recruiter portal", "Recruiter invites"]],
  ["Mobile app", ["ERP and job portal features", "GPS selfie attendance", "Account opening balance", "Reconciliation"]],
];

const CERTS = [
  ["Introduction to Cyber Security", "Great Learning", "2024"],
  ["Data Analytics", "Novitech Private Limited", "2024"],
  ["Building and Deploying Applications on AWS (practical workshop)", "Kongu College", "2024"],
  ["App Bootcamp (1 week)", "Revamp Academy", "2024"],
  ["Journey to Cloud: Envisioning Your Solution", "IBM SkillsBuild", "2024"],
  ["Artificial Intelligence", "Novitech", "2024"],
  ["Full Stack Development Bootcamp", "KIMO", "2024"],
  ["ESG Job Simulation", "Tata", ""],
  ["Symposium", "Hindusthan", "2025"],
  ["Introduction to Agile Methodology", "Infosys", "2025"],
  ["Python (Basic), Certificate of Accomplishment", "HackerRank", "2025"],
  ["Slogans", "Naukri Campus", "2025"],
  ["Coding", "Naukri Campus", "2025"],
  ["MERN Stack", "Naan Mudhalvan", "2025"],
  ["Android App Development", "Naan Mudhalvan", "2025"],
  ["Experience-Based Project Development", "Naan Mudhalvan", "2025"],
  ["Continuous Integration and Delivery", "Infosys", "2025"],
  ["MERN Stack Hackathon", "KGISL", "2025"],
];

// Micro-interaction: button leans toward the cursor
function Magnet({ children, className = "", ...props }) {
  const x = useSpring(useMotionValue(0)), y = useSpring(useMotionValue(0));
  return (
    <motion.a {...props} tabIndex={0} style={{ x, y }} whileTap={{ scale: 0.93 }}
      onKeyDown={(e) => e.key === "Enter" && !props.href && props.onClick?.()}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.25); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={`${className} inline-flex items-center justify-center gap-2 rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-bold cursor-pointer`}>{children}</motion.a>
  );
}

// Micro-interaction: glass card tilts in 3D
function Tilt({ children, className = "" }) {
  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0));
  return (
    <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 12); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12); }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}
      className={`${glass} ${className}`}>{children}</motion.div>
  );
}

// Kinetic typography: letters flip up one by one
const Kinetic = ({ text, className }) => (
  <motion.h2 aria-label={text} initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.035 }} className={className} style={{ perspective: 600 }}>
    {text.split(" ").map((word, w) => (
      <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap mr-[0.25em]">
        {[...word].map((c, i) => (
          <motion.span key={i} className="inline-block" variants={{ hide: { y: 50, rotateX: -90, opacity: 0 }, show: { y: 0, rotateX: 0, opacity: 1 } }}>{c}</motion.span>
        ))}
      </span>
    ))}
  </motion.h2>
);

// 3D hero: skills orbiting on a responsive sphere
function Sphere() {
  const refs = useRef([]);
  const boxRef = useRef(null);

  useAnimationFrame((t) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = boxRef.current?.offsetWidth || 320;
    const radius = Math.min(140, Math.max(92, width * 0.32));

    SKILLS.forEach((_, i) => {
      const el = refs.current[i];
      if (!el) return;
      const y = 1 - ((i + 0.5) / SKILLS.length) * 2;
      const r = Math.sqrt(1 - y * y), a = i * 2.4 + (still ? 0 : t / 3000);
      const z = Math.sin(a) * r, depth = (z + 1) / 2;
      el.style.transform = `translate(-50%, -50%) translate(${Math.cos(a) * r * radius}px, ${y * radius}px) scale(${0.6 + depth * 0.5})`;
      el.style.opacity = 0.3 + depth * 0.7;
      el.style.zIndex = Math.round(depth * 10);
    });
  });

  return (
    <div ref={boxRef} aria-hidden="true" className="relative h-72 sm:h-80 md:h-96 w-full max-w-md mx-auto overflow-hidden sm:overflow-visible">
      {SKILLS.map(([name], i) => (
        <span
          key={name}
          ref={(el) => (refs.current[i] = el)}
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-white/40 bg-gradient-to-br from-[#38BDF8]/60 to-[#0C4A6E]/80 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm md:text-base font-bold"
        >
          {name}
        </span>
      ))}
    </div>
  );
}

// A badge that hops down the page and shows the current section (desktop/tablet only)
function Traveller({ active }) {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 18 });
  const wave = (v) => v * Math.PI * 5;
  const x = useTransform(p, (v) => `${43 - 41 * Math.cos(wave(v))}vw`);
  const y = useTransform(p, (v) => `${14 + v * 62 - Math.abs(Math.sin(wave(v))) * 10}vh`);
  const rotate = useTransform(p, (v) => Math.sin(wave(v)) * -10);
  const opacity = useTransform(p, (v) => 0.2 + 0.8 * Math.abs(Math.cos(wave(v))) ** 3);
  const ICONS = { hero: Code2, experience: Briefcase, skills: Layers, projects: Rocket, certifications: Award, contact: Mail };
  const Icon = ICONS[active] || Code2;
  const label = MENU.find(([, id]) => id === active)?.[0] || "Home";

  return (
    <motion.div aria-hidden="true" style={{ x, y, opacity }} className="hidden lg:block fixed left-0 top-0 z-30 pointer-events-none motion-reduce:hidden">
      <motion.div initial={{ y: 300, scale: 0 }} animate={{ y: [300, -70, 0], scale: 1 }} transition={{ duration: 1.3 }}>
        <motion.div style={{ rotate }} className="flex flex-col items-center gap-2">
          <div className="relative w-20 h-20 rounded-full bg-[#041C32]/80 backdrop-blur-xl shadow-[0_0_35px_rgba(56,189,248,0.55)]">
            <svg viewBox="0 0 80 80" className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="40" cy="40" r="37" fill="none" stroke="white" strokeOpacity="0.15" strokeWidth="4" />
              <motion.circle cx="40" cy="40" r="37" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" style={{ pathLength: p }} />
            </svg>
            <motion.span key={active} initial={{ rotateY: -180, scale: 0.4 }} animate={{ rotateY: 0, scale: 1 }} transition={{ type: "spring", bounce: 0.4 }}
              className="absolute inset-2.5 rounded-full flex items-center justify-center bg-gradient-to-br from-[#7DD3FC] to-[#0369A1]">
              <Icon className="w-7 h-7" />
            </motion.span>
          </div>
          <span className="rounded-full border border-white/25 bg-[#041C32]/80 backdrop-blur-xl px-3 py-1 text-xs font-bold whitespace-nowrap">{label}</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Skills grouped by where they are used
const GROUPS = [
  ["Front end and mobile", Monitor, ["React", "React Native", "Tailwind CSS"]],
  ["Back end and databases", Server, ["Node.js", "Express.js", "MongoDB", "MySQL"]],
  ["Languages", Code2, ["JavaScript", "Java", "Python"]],
  ["Tools", Wrench, ["Git & GitHub", "Postman", "Figma"]],
];

function Skills() {
  const listed = GROUPS.flatMap((g) => g[2]);
  const others = SKILLS.map(([n]) => n).filter((n) => !listed.includes(n));
  const groups = others.length ? [...GROUPS, ["More", Layers, others]] : GROUPS;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6">
      {groups.map(([title, Icon, names], g) => (
        <motion.div key={title} initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: g * 0.1 }}>
          <Tilt className="p-5 sm:p-6 h-full">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#38BDF8] to-[#0369A1]"><Icon /></div>
            <h3 className="mt-4 mb-4 sm:mb-5 text-lg sm:text-xl font-extrabold">{title}</h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {SKILLS.filter(([n]) => names.includes(n)).map(([name, , desc]) => (
                <motion.li key={name} whileHover={{ x: 6 }} className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 sm:px-4 sm:py-3 hover:border-[#38BDF8]">
                  <p className="font-bold text-sm sm:text-base">{name}</p>
                  {desc && <p className="text-xs sm:text-sm text-white/60">{desc}</p>}
                </motion.li>
              ))}
            </ul>
          </Tilt>
        </motion.div>
      ))}
    </div>
  );
}

export default function PortfolioPop() {
  const [active, setActive] = useState("hero");
  const [year, setYear] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const timeline = useRef(null);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress);
  const { scrollYProgress: line } = useScroll({ target: timeline, offset: ["start 75%", "end 60%"] });
  const section = "relative px-4 sm:px-8 md:px-14 py-14 sm:py-20 scroll-mt-24 max-w-7xl mx-auto";
  const title = "text-3xl sm:text-4xl md:text-6xl font-extrabold mb-8 sm:mb-10";

  const activeLabel = MENU.find(([, id]) => id === active)?.[0] || "Home";

  const handleNav = (id) => {
    setMenuOpen(false);
    go(id);
  };

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    MENU.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#041C32] text-white overflow-x-clip" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;700;800&display=swap');`}</style>
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#0369A1] opacity-50 blur-3xl" />
          <div className="absolute top-1/3 -right-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#38BDF8] opacity-30 blur-3xl" />
          <div className="absolute -bottom-24 left-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#FF8A3D] opacity-30 blur-3xl" />
        </div>
        <Traveller active={active} />
        <motion.div style={{ scaleX: bar }} className="fixed top-0 inset-x-0 h-1 bg-[#38BDF8] origin-left z-50" />

        {/* Responsive Sticky Header */}
        <header className="sticky top-2 sm:top-4 z-40 px-4 sm:px-6 pt-2">
          {/* Desktop Navbar */}
          <nav aria-label="Primary navigation" className={`${glass} hidden md:flex items-center mx-auto w-fit max-w-full gap-1 p-2`}>
            {MENU.map(([label, id]) => (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className="relative px-4 py-2 text-sm lg:text-base font-bold whitespace-nowrap rounded-full transition-colors hover:text-[#7DD3FC]"
              >
                {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-[#0369A1]" transition={{ type: "spring", bounce: 0.25, duration: 0.45 }} />}
                <span className="relative">{label}</span>
              </button>
            ))}
          </nav>

          {/* Mobile Navbar */}
          <div className="md:hidden mx-auto max-w-md">
            <div className={`${glass} flex items-center justify-between px-4 py-2.5`}>
              <button
                onClick={() => handleNav("hero")}
                className="flex items-center gap-2 font-extrabold tracking-tight"
                aria-label="Go to top"
              >
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#0369A1] flex items-center justify-center text-xs">
                  VS
                </span>
                <span className="text-sm text-white/90">{activeLabel}</span>
              </button>

              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  aria-label="Mobile navigation"
                  initial={{ opacity: 0, y: -12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className={`${glass} mt-2 p-2 flex flex-col gap-1 bg-[#041C32]/90`}
                >
                  {MENU.map(([label, id]) => (
                    <button
                      key={id}
                      onClick={() => handleNav(id)}
                      className={`w-full text-left px-4 py-3 rounded-2xl font-bold text-sm transition-colors ${
                        active === id ? "bg-[#0369A1] text-white" : "text-white/80 hover:bg-white/10"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </header>

        <section id="hero" className={`${section} min-h-[85vh] grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center`}>
          <div className="text-center md:text-left">
            <Kinetic text="V. Sarulatha" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight" />
            <p className="mt-3 text-lg sm:text-xl md:text-2xl font-bold text-[#38BDF8]">React JS Developer at Cheran Softwares</p>
            <p className="mt-4 max-w-lg mx-auto md:mx-0 text-base sm:text-lg text-white/80">I build ERP systems, job portals and mobile apps with React, React Native, Node.js and MongoDB.</p>
            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
              <Magnet onClick={() => go("contact")} className="bg-white text-[#041C32]">Hire me</Magnet>
              <Magnet onClick={() => go("projects")} className={glass}>View projects</Magnet>
            </div>
          </div>
          <Sphere />
        </section>

        <section id="experience" className={section}>
          <Kinetic text="Work experience" className={title} />
          <div ref={timeline} className="relative pl-6 sm:pl-8 space-y-5 sm:space-y-6">
            <motion.div style={{ scaleY: line }} className="absolute left-1.5 sm:left-2 top-0 bottom-0 w-1 origin-top bg-gradient-to-b from-[#38BDF8] to-[#FF8A3D]" />
            {JOBS.map(([role, company, when, desc]) => (
              <motion.div key={role + when} initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} className={`${glass} p-5 sm:p-6`}>
                <h3 className="text-xl sm:text-2xl font-bold">{role}</h3>
                <p className="text-sm sm:text-base text-[#38BDF8]">{company}, {when.toLowerCase()}</p>
                {desc && <p className="mt-2 text-sm sm:text-base text-white/80">{desc}</p>}
              </motion.div>
            ))}
          </div>
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {WORK.map(([name, items]) => (
              <Tilt key={name} className="p-5 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-4">{name}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((t) => <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs sm:text-sm">{t}</li>)}
                </ul>
              </Tilt>
            ))}
          </div>
        </section>

        <section id="skills" className={section}>
          <Kinetic text="My skills" className={title} />
          <Skills />
        </section>

        <section id="projects" className={section}>
          <Kinetic text="Things I've built" className={title} />
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ rotateY: i % 2 ? 25 : -25, x: i % 2 ? 50 : -50, opacity: 0 }}
              whileInView={{ rotateY: 0, x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: "spring", duration: 0.9 }}
              className="md:sticky mb-8 md:mb-16 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center rounded-3xl border border-white/20 bg-[#0A2E4D]/90 backdrop-blur-xl"
              style={{ top: 96 + i * 18, transformPerspective: 1200 }}
            >
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold">{p.name}</h3>
                <p className="mt-3 text-sm sm:text-base text-white/80">{p.desc}</p>
                <p className="mt-3 font-bold text-xs sm:text-sm text-[#38BDF8]">{p.stack}</p>
                <Magnet href={p.demo} target="_blank" rel="noopener noreferrer" className="mt-5 bg-white text-[#041C32]">
                  View live demo <ArrowUpRight size={18} />
                </Magnet>
              </div>
              <div className="overflow-hidden rounded-2xl">
                <motion.img src={p.img} alt={p.name} whileHover={{ scale: 1.08 }} className="w-full h-48 sm:h-60 lg:h-72 object-cover" />
              </div>
            </motion.article>
          ))}
        </section>

        <section id="certifications" className={section}>
          <Kinetic text="Certifications" className={title} />
          <div className="flex flex-wrap gap-2 mb-8">
            {["All", "2024", "2025"].map((y) => (
              <button
                key={y}
                aria-pressed={year === y}
                onClick={() => setYear(y)}
                className={`rounded-full border border-white/20 px-4 sm:px-5 py-2 text-sm sm:text-base font-bold transition-colors ${year === y ? "bg-white text-[#041C32]" : "bg-white/10 hover:bg-white/20"}`}
              >
                {y}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {CERTS.filter((c) => year === "All" || c[2] === year).map(([name, by, y]) => (
              <motion.div key={name} initial={{ rotateX: -70, y: 30, opacity: 0 }} whileInView={{ rotateX: 0, y: 0, opacity: 1 }} viewport={{ once: true }} style={{ transformPerspective: 800 }}>
                <Tilt className="p-4 sm:p-5 h-full">
                  <h3 className="text-base sm:text-lg font-bold">{name}</h3>
                  <p className="mt-2 text-sm text-white/70">{by}{y && `, ${y}`}</p>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className={section}>
          <div className={`${glass} p-6 sm:p-10 md:p-14 text-center sm:text-left`}>
            <Kinetic text="Let's work together" className={title} />
            <p className="text-base sm:text-lg mb-8 text-white/85">Open to full-stack roles and freelance collaborations.</p>
            <Magnet href={`mailto:${EMAIL}`} className="bg-white text-[#041C32]"><Mail size={20} /> Send message</Magnet>
            <p className="mt-4 break-all text-sm sm:text-base text-white/80">{EMAIL}</p>
            <div className="mt-8 flex justify-center sm:justify-start gap-6">
              {[[GITHUB, "GitHub", Github], [LINKEDIN, "LinkedIn", Linkedin]].map(([url, label, Icon]) => (
                <motion.a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} whileHover={{ scale: 1.3, rotate: 10 }}><Icon /></motion.a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}