import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";

export const EMAIL = "sarulathav05@gmail.com";
export const GITHUB = "https://github.com/Sarulatha28";
export const LINKEDIN = "https://www.linkedin.com/in/sarulatha-v-b129182b9";
export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
export const NAV = [["Home", "hero"], ["Skills", "skills"], ["Projects", "projects"], ["Certifications", "certifications"], ["Contact", "contact"]];

export const SKILLS = [
  ["React", "frontend", "Hooks, Components, Routing, Context API, Responsive UI"],
  ["React Native", "mobile", "Cross-Platform Apps, Navigation, Expo, Native Components, API Integration"],
  ["Tailwind CSS", "frontend", "Flexbox, Grid, Animations, Responsive Design, Dark Mode"],
  ["JavaScript", "frontend", "ES6+, DOM, Async/Await, APIs, Array Methods"],
  ["Node.js", "backend", "REST APIs, Middleware, Authentication, File Upload"],
  ["Express.js", "backend", "Routing, JWT, CRUD Operations, MVC Architecture"],
  ["Java", "backend", "OOP, Collections, Exception Handling, JDBC"],
  ["Python", "backend", "OOP, Automation, Data Processing, Flask Basics"],
  ["MongoDB", "database", "Collections, Aggregation, CRUD, Atlas"],
  ["MySQL", "database", "Queries, Joins, Procedures, Database Design"],
  ["Git & GitHub", "tools", "Version Control, Branching, Collaboration, Deployment"],
  ["Postman", "tools", "API Testing, Request Collections, Documentation"],
  ["Figma", "tools", "UI Design, Wireframes, Prototypes"],
];

export const PROJECTS = [
  { name: "E-Sevai Interface", img: img3, demo: "https://staresevaimaiyam.netlify.app/", stack: "React, Node.js, MongoDB, Express", desc: "Digital service platform built using the MERN stack with real-time request handling, status tracking, and role-based access for citizen services." },
  { name: "E-Commerce Website", img: img2, demo: "https://sarulatha28.github.io/myportfolio/", stack: "React, Tailwind, Framer Motion", desc: "Implemented an interactive Add to Cart animation for foot products, enhancing user engagement and providing a smooth shopping experience." },
  { name: "Garments Portal", img: img5, demo: "https://svgarments.netlify.app/", stack: "React, Tailwind, SEO", desc: "Responsive e-commerce style garment showcase platform optimized for fast load times, SEO discoverability, and mobile-first browsing." },
  { name: "Ecommerce System", img: img4, demo: "https://shopneste-commerce.netlify.app", stack: "React, JavaScript, Node.js, Express.js, MongoDB", desc: "A responsive e-commerce platform that allows users to browse products, add items to the cart, and enjoy a seamless online shopping experience." },
];

export const CERTS = [
  ["Cyber Security Foundations", "Great Learning", "Cybersecurity fundamentals, network security, threat management and secure computing."],
  ["AWS Practical Workshop", "Kongu Engineering College", "Hands-on AWS cloud services, deployment and infrastructure management."],
  ["Journey to Cloud: Envisioning Your Solution", "IBM SkillsBuild", "Cloud computing concepts and solution design."],
  ["Artificial Intelligence", "Novitech", "AI fundamentals, machine learning and practical applications."],
  ["Paper Presentation", "Hindusthan College", "Presented technical ideas and research concepts."],
  ["Introduction to Agile Methodology", "Infosys Springboard", "Agile principles, Scrum and sprint planning."],
  ["Python Basics", "HackerRank", "Python programming and problem-solving."],
  ["MERN Stack Course", "KGISL Institute", "Full-stack apps with MongoDB, Express, React and Node."],
  ["MERN Stack Hackathon", "KGISL Institute", "Built full-stack solutions as part of a team."],
  ["Android App Development", "Naan Mudhalvan", "Android development, mobile UI design and deployment."],
  ["CI/CD", "Infosys Springboard", "DevOps practices, automated testing and deployment workflows."],
];