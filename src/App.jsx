import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Instagram, Menu, X,
  Code2, Server, Database, Wrench
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OrbScene from './components/OrbScene';

gsap.registerPlugin(ScrollTrigger);

const nav = [['Home', 'home'], ['Skills', 'skills'], ['Projects', 'projects'], ['Education', 'education']];

const skills = [
  { number: '01', title: 'Frontend', Icon: Code2, items: 'React.js, React Native, JavaScript, TypeScript, HTML, CSS' },
  { number: '02', title: 'Backend', Icon: Server, items: 'Node.js, Express.js, REST APIs' },
  { number: '03', title: 'Database', Icon: Database, items: 'MongoDB, Firebase, Firestore' },
  { number: '04', title: 'Tools & workflow', Icon: Wrench, items: 'Git, GitHub, Vite, Android Studio, VS Code' },
];

const projects = [
  {
    title: 'VisualWall',
    type: 'Creative web experience',
    description: 'A visual discovery experience for wallpapers and creative inspiration.',
    stack: 'React · Vite · APIs',
    image: '/web-top%20logo.png',
    mark: 'VW',
    github: 'https://github.com/ashishbhor/VisualWall',
  },
  {
    title: 'Invoice Maker',
    type: 'Business web application',
    description: 'An invoice-building experience created to make preparing and managing invoices simpler.',
    stack: 'React · JavaScript · CSS',
    mark: 'IM',
    github: 'https://github.com/ashishbhor',
  },
  {
    title: 'Career Compass',
    type: 'Job portal',
    description: 'A job portal concept connecting candidates with opportunities through a focused interface.',
    stack: 'React · JavaScript · APIs',
    mark: 'CC',
    github: 'https://github.com/ashishbhor',
  },
  {
    title: 'TaskTaker',
    type: 'Productivity application',
    description: 'A task management project designed to keep everyday work and priorities organised.',
    stack: 'React · JavaScript',
    mark: 'TT',
    github: 'https://github.com/ashishbhor',
  },
  {
    title: 'Grand Horizon Villa',
    type: 'Web concept',
    description: 'A hotel booking experience focused on a clear, welcoming user journey.',
    stack: 'HTML · CSS · JavaScript',
    image: '/hotelbooking-logo.jpg',
    mark: 'GH',
    github: 'https://github.com/ashishbhor',
  },
  {
    title: 'DoomBreak',
    type: 'Mobile application',
    description: 'A digital wellbeing app designed to help people take control of endless scrolling.',
    stack: 'React Native · TypeScript · Firebase',
    image: '/main.jpg',
    mark: 'DB',
    github: 'https://github.com/ashishbhor/Doombreak-app',
  },
  {
    title: 'Sign Language Learning',
    type: 'Android application',
    description: 'An educational Android app supporting sign-language learning.',
    stack: 'Android · Java',
    image: '/sign-lang%20logo.jpg',
    mark: 'SL',
    github: 'https://github.com/ashishbhor',
  },
  {
    title: 'Math Puzzle',
    type: 'Android application',
    description: 'A puzzle-based application built to make mathematical practice interactive.',
    stack: 'Kotlin · Android Studio',
    image: '/mathsp-logo.png',
    mark: 'MP',
    github: 'https://github.com/ashishbhor/MathaPuzzles-app',
  },
  {
    title: 'Advanced Calculator',
    type: 'Android application',
    description: 'A feature-rich calculator project built for everyday calculations.',
    stack: 'Android · Java',
    image: '/advancedcal%20logo.jpg',
    mark: 'AC',
    github: 'https://github.com/ashishbhor/Advance-Calculator',
  },
  {
    title: 'Quiz Maker',
    type: 'Android application',
    description: 'A quiz application for creating and practicing question sets.',
    stack: 'Android · Java',
    image: '/quiz-maker%20logo.jpg',
    mark: 'QM',
    github: 'https://github.com/ashishbhor/Quize-Maker---tracker',
  },
  {
    title: 'Form Validation',
    type: 'Frontend project',
    description: 'A responsive form experience with client-side validation.',
    stack: 'HTML · CSS · JavaScript',
    image: '/validation-IMG1.jpg',
    mark: 'FV',
    github: 'https://github.com/ashishbhor',
    live: 'https://uservalidationvb.netlify.app/',
  },
];

function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 35, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
    });
    const scroll = () => {
      const el = nav.map((item) => document.getElementById(item[1]))
        .filter(Boolean)
        .filter((section) => section.getBoundingClientRect().top < window.innerHeight * 0.45)
        .pop();
      if (el) setActive(el.id);
    };
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('scroll', scroll);
    };
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenu(false);
  };

  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#home">VB<span>®</span></a>
        <div className={`navlinks ${menu ? 'open' : ''}`}>
          {nav.map(([label, id]) => (
            <button className={active === id ? 'active' : ''} key={id} onClick={() => go(id)}>{label}</button>
          ))}
        </div>
        <button className="talk" onClick={() => go('contact')}>Let's talk <ArrowUpRight size={15} /></button>
        <button className="menubtn" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero pad" id="home">
          <div className="topline"><span>INDEPENDENT DEVELOPER</span><span>AVAILABLE FOR OPPORTUNITIES <i /></span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">— HELLO, I'M VIKAS BHOR</div>
              <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                Building digital<br /><span>experiences</span><br />with purpose<span className="dot">.</span>
              </motion.h1>
              <p>A Computer Science graduate and developer passionate about crafting thoughtful web and mobile experiences through clean code, purposeful design and curiosity.</p>
              <div className="actions">
                <a className="primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
                <a className="secondary" href="mailto:bhorv590@gmail.com">Get in touch ↗</a>
              </div>
            </div>
            <div className="hero-art"><OrbScene /><span className="orb-label">FORM MEETS<br />FUNCTION</span></div>
          </div>
          <div className="bottomline"><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>DESIGN · DEVELOPMENT · DETAIL</span><span>THANE, INDIA</span></div>
        </section>

        <section className="intro pad reveal">
          <small>A LITTLE ABOUT ME — 2026</small>
          <p>I'm a developer who enjoys turning <em>ideas into useful digital products.</em> From responsive web interfaces to mobile applications, I love exploring where technology and thoughtful experiences meet.</p>
        </section>

        <section className="section pad" id="skills">
          <div className="section-head reveal"><small>01 / &nbsp; WHAT I WORK WITH</small><h2>Skills & <span>expertise.</span></h2></div>
          <div className="skills">
            {skills.map(({ number, title, Icon, items }) => (
              <article className="skill reveal" key={number}>
                <small>{number}</small>
                <div className="symbol"><Icon strokeWidth={1.5} /></div>
                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
          <div className="toolstrip">ALWAYS LEARNING <span>REACT　·　TYPESCRIPT　·　NODE.JS　·　FIREBASE　·　THREE.JS</span></div>
        </section>

        <section className="section projects pad" id="projects">
          <div className="section-head reveal"><small>02 / &nbsp; SELECTED WORK</small><h2>Things I've <span>built.</span></h2></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card reveal" key={project.title}>
                <a className="project-visual" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                  {project.image
                    ? <img src={project.image} alt={project.title} loading="lazy" />
                    : <div className="project-placeholder"><span>{project.mark}</span><small>SELECTED PROJECT · 0{index + 1}</small></div>}
                  <small className="project-number">0{index + 1}</small>
                  <span className="project-view">VIEW PROJECT <ArrowUpRight size={13} /></span>
                </a>
                <div className="project-info">
                  <div className="project-meta"><span>{project.type}</span><span>{project.stack}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live preview ↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section pad" id="education">
          <div className="section-head reveal"><small>03 / &nbsp; THE FOUNDATION</small><h2>Learning & <span>growth.</span></h2></div>
          <div className="timeline">
            <article className="reveal"><small>2024 — 2026</small><div><h3>M.Sc. Computer Science</h3><p>Postgraduate studies · Completed</p></div><label>COMPLETED</label></article>
            <article className="reveal"><small>2021 — 2024</small><div><h3>B.Sc. Information Technology</h3><p>Undergraduate studies · Completed</p></div><label>COMPLETED</label></article>
          </div>
        </section>

        <section className="section pad experience">
          <div className="section-head reveal"><small>04 / &nbsp; WHERE I'VE CONTRIBUTED</small><h2>Experience in <span>practice.</span></h2></div>
          <div className="experience-grid">
            <article className="reveal"><small>APPRENTICESHIP · 1 YEAR</small><h3>MSEDCL</h3><b>IT Team · Thane</b><p>Contributed to mobile application development, including work on renewable energy initiatives using React Native.</p></article>
            <article className="reveal"><small>PROFESSIONAL EXPERIENCE</small><h3>M.M.M Enterprises</h3><b>Business & Operations Systems</b><p>Worked on employee salary, invoice claims, purchase order summaries, Professional Tax entries, compliance and consumption reports.</p></article>
          </div>
        </section>

        <section className="contact pad" id="contact">
          <div className="contact-top"><small>HAVE A PROJECT IN MIND?</small><small>LET'S MAKE IT REAL ↘</small></div>
          <h2>Let's create<br />something <em>great.</em></h2>
          <a className="email" href="mailto:bhorv590@gmail.com">bhorv590@gmail.com <ArrowUpRight /></a>
          <div className="contact-foot"><p>Open to meaningful opportunities, collaborations and conversations.</p><div>
            <a href="https://www.linkedin.com/in/vikas-bhor/" aria-label="LinkedIn"><Linkedin /></a>
            <a href="https://github.com/ashishbhor" aria-label="GitHub"><Github /></a>
            <a href="https://www.instagram.com/_ashish_1713/" aria-label="Instagram"><Instagram /></a>
          </div></div>
        </section>
      </main>
      <footer className="footer pad"><a className="logo" href="#home">VB<span>®</span></a><span>DESIGNED & DEVELOPED WITH INTENTION.</span><span>© {new Date().getFullYear()} VIKAS BHOR</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
