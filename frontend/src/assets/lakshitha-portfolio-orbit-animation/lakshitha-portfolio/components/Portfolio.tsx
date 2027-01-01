"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin,
  Menu, X, Code2, Database, Server, ShieldCheck, Layers3, Mail, MapPin,
  ExternalLink, ChevronRight, Sparkles
} from "lucide-react";

const skills = [
  { name: "React.js", short: "R", group: "Frontend", note: "Building responsive interfaces and reusable UI components." },
  { name: "Next.js", short: "N", group: "Frontend", note: "Creating structured React applications and full-stack web experiences." },
  { name: "TypeScript", short: "TS", group: "Frontend", note: "Writing safer, maintainable application code." },
  { name: "JavaScript", short: "JS", group: "Frontend", note: "Developing interactive browser experiences." },
  { name: "Tailwind CSS", short: "TW", group: "Frontend", note: "Building responsive layouts with utility-first styling." },
  { name: "HTML & CSS", short: "H", group: "Frontend", note: "Creating accessible, responsive web interfaces." },
  { name: "Node.js", short: "N", group: "Backend", note: "Building server-side JavaScript applications." },
  { name: "Express.js", short: "Ex", group: "Backend", note: "Designing REST APIs and backend services." },
  { name: "REST APIs", short: "API", group: "Backend", note: "Connecting frontends with reliable backend services." },
  { name: "MongoDB", short: "M", group: "Data", note: "Working with document databases and Mongoose." },
  { name: "MySQL", short: "SQL", group: "Data", note: "Understanding relational data and SQL fundamentals." },
  { name: "Redis", short: "Re", group: "Data", note: "Using caching to improve application performance." },
  { name: "Git & GitHub", short: "Git", group: "Tools", note: "Managing source code and collaborative workflows." },
  { name: "Postman", short: "P", group: "Tools", note: "Testing and documenting API requests." },
  { name: "VS Code", short: "VS", group: "Tools", note: "Daily development environment." },
  { name: "Socket.IO", short: "IO", group: "Backend", note: "Implementing real-time, event-driven features." },
  { name: "JWT", short: "JWT", group: "Security", note: "Implementing token-based authentication." },
  { name: "Stripe", short: "S", group: "Tools", note: "Integrating payment workflows." },
];

const projects = [
  {
    number: "01", category: "Full Stack", name: "AutoBid Lanka",
    subtitle: "Vehicle auctions and direct purchasing platform",
    description: "A full-stack vehicle trading platform with live auctions, direct purchasing, secure user workflows and dashboards for buyers, sellers and administrators.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Socket.IO", "Redis", "Stripe"],
    github: "https://github.com/LakshithaSamaranayaka/Auto-Bid-Lanka-Auction-Based-Platform-Final-year-Project-",
    accent: "auction"
  },
  {
    number: "02", category: "Full Stack", name: "Uni Hub Campus Connect",
    subtitle: "A connected digital space for university students",
    description: "A responsive student platform for educational resources, notes, internship discovery and career guidance, with content moderation and admin approval workflows.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/LakshithaSamaranayaka/Uni-hub-connect-tocampus-",
    accent: "campus"
  },
];

const stages = [
  { title: "User interaction", text: "A visitor or user starts an action through a responsive interface. The frontend captures input and provides immediate feedback.", tag: "01 / FRONTEND", icon: "01" },
  { title: "API request", text: "The frontend communicates with backend services through structured REST API requests and clearly defined endpoints.", tag: "02 / API LAYER", icon: "02" },
  { title: "Business logic", text: "The server validates requests, checks permissions and runs the application logic using Node.js and Express.", tag: "03 / BACKEND", icon: "03" },
  { title: "Data & response", text: "MongoDB stores application data. The backend returns a response and the interface updates to reflect the result.", tag: "04 / DATABASE", icon: "04" },
];

const categories = ["All", "Frontend", "Backend", "Data", "Tools", "Security"];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [skillCategory, setSkillCategory] = useState("All");
  const [activeSkill, setActiveSkill] = useState("React.js");
  const [projectFilter, setProjectFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const filteredSkills = skills.filter(s => skillCategory === "All" || s.group === skillCategory);
  const filteredProjects = useMemo(() => projects.filter(p => {
    const matchesCategory = projectFilter === "All" || p.category === projectFilter;
    const q = search.toLowerCase();
    return matchesCategory && `${p.name} ${p.subtitle} ${p.description} ${p.stack.join(" ")}`.toLowerCase().includes(q);
  }), [projectFilter, search]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={closeMenu}>lakshitha<span>.</span></a>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#toolkit" onClick={closeMenu}>My toolkit</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></a>
          <button className="menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES <i /> SRI LANKA</div>
          <p className="eyebrow">HEY THERE, I&apos;M LAKSHITHA SAMARANAYAKA</p>
          <h1>Ideas.<br /><em>Code.</em><br />Possibility.</h1>
          <p className="hero-lead">I turn ideas into useful digital experiences.</p>
          <p className="hero-description">A Full Stack Developer focused on building responsive web applications, connecting thoughtful interfaces with reliable backend systems.</p>
          <div className="hero-tags"><span>Full Stack Development</span><span>MERN Stack</span><span>Web Applications</span></div>
          <div className="hero-actions">
            <a className="button button-gold" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-outline" href="/Lakshitha-Samaranayaka-CV.pdf" target="_blank">My résumé <ArrowDown size={17} /></a>
          </div>
          <div className="social-row">
            <a href="https://github.com/LakshithaSamaranayaka" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href="https://www.linkedin.com/in/lakshitha-samaranayaka-5a43ba292" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <span className="social-rule" />
            <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-heading"><span>✦</span> BUILDING WITH PURPOSE <span>✦</span></div>
          <div className="art-glow" />
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="icon-track track-react"><div className="float-card card-react">R</div></div>
          <div className="icon-track track-node"><div className="float-card card-node">N</div></div>
          <div className="icon-track track-js"><div className="float-card card-js">JS</div></div>
          <div className="icon-track track-db"><div className="float-card card-db">M</div></div>
          <div className="icon-track track-ts"><div className="float-card card-ts">TS</div></div>
          <div className="portrait-frame">
            <Image src="/profile.jpeg" alt="Lakshitha Samaranayaka" fill priority sizes="(max-width: 768px) 70vw, 40vw" className="portrait" />
          </div>
          <div className="art-caption"><span>A little curiosity.</span><span>A lot of possibility.</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span className="scroll-icon"><ArrowDown size={16} /></span> SCROLL TO DISCOVER <span className="scroll-line" /></a>
        <div className="hero-footnote">SOFTWARE ENGINEERING <b>·</b> FULL STACK DEVELOPMENT <b>·</b> ALWAYS EXPLORING</div>
      </section>

      <div className="ticker"><div>BUILD WITH PURPOSE <b>✳</b> THINK IN SYSTEMS <b>✳</b> KEEP EXPLORING <b>✳</b> BUILD WITH PURPOSE <b>✳</b> THINK IN SYSTEMS <b>✳</b> KEEP EXPLORING <b>✳</b></div></div>

      <section className="section section-wrap about-section" id="about">
        <div className="section-kicker">01 / THE PERSON BEHIND THE PROJECTS</div>
        <div className="about-grid">
          <div className="about-visual">
            <div className="about-photo"><Image src="/profile.jpeg" alt="Portrait of Lakshitha" fill sizes="(max-width: 768px) 80vw, 40vw" /></div>
            <div className="photo-stamp">HUMAN AT THE CORE.<br />IDEAS IN ORBIT.</div>
            <div className="photo-index">01 — A DIFFERENT PERSPECTIVE <ArrowUpRight size={15} /></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">ALWAYS A WORK IN PROGRESS</p>
            <h2>Curiosity is my<br /><em>starting point.</em></h2>
            <h3>Hi, I&apos;m Lakshitha.</h3>
            <p>I&apos;m a Software Engineering graduate with a strong interest in full-stack development and building useful digital products.</p>
            <p>I enjoy working across the stack—from shaping responsive interfaces to developing APIs, authentication, real-time features and database-backed applications.</p>
            <div className="about-pills"><span>Frontend experiences</span><span>Backend systems</span><span>Connected applications</span></div>
            <div className="education-card"><div className="education-icon"><Code2 /></div><div><small>THE FOUNDATION</small><strong>BSc (Hons) Software Engineering</strong><span>University of Plymouth</span></div><span className="education-year">2023 – Present</span></div>
            <a className="text-link" href="https://www.linkedin.com/in/lakshitha-samaranayaka-5a43ba292" target="_blank" rel="noreferrer">Get to know me <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="stats-grid">
          <div><strong>02</strong><span>Featured projects<br />Built from the ground up</span></div>
          <div><strong>18+</strong><span>Technologies<br />Across the stack</span></div>
          <div><strong>03</strong><span>Core disciplines<br />Frontend · Backend · Data</span></div>
          <div><strong>01</strong><span>Curious mindset<br />Always learning</span></div>
        </div>
      </section>

      <section className="section toolkit-section" id="toolkit">
        <div className="section-wrap">
          <div className="section-kicker">02 / THE TOOLKIT</div>
          <div className="section-heading-row"><div><h2>Tools I use.<br /><em>Things I build.</em></h2><p>From interface details to backend logic, explore the technologies I work with.</p></div><div className="heading-aside">A CONNECTED<br />DEVELOPER TOOLKIT <Sparkles size={22} /></div></div>
          <div className="filter-row">{categories.map(c => <button key={c} className={skillCategory === c ? "filter active" : "filter"} onClick={() => {setSkillCategory(c); const first = skills.find(s => c === "All" || s.group === c); if(first) setActiveSkill(first.name);}}>{c}</button>)}</div>
          <div className="toolkit-layout">
            <div className="skill-orbit">
              <div className="skill-ring ring-one" /><div className="skill-ring ring-two" />
              <div className="skill-center"><span>LS</span><small>FULL STACK<br />DEVELOPER</small></div>
              {filteredSkills.map((s, i) => {
                const angle = (i / Math.max(filteredSkills.length, 1)) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + 40 * Math.cos(angle);
                const y = 50 + 40 * Math.sin(angle);
                return <button key={s.name} className={activeSkill === s.name ? "skill-node selected" : "skill-node"} style={{left: `${x}%`, top: `${y}%`}} onClick={() => setActiveSkill(s.name)} title={s.name}>{s.short}</button>;
              })}
            </div>
            <div className="skill-detail">
              <div className="detail-label">CURRENTLY EXPLORING <span>↗</span></div>
              <div className="detail-symbol">{skills.find(s => s.name === activeSkill)?.short ?? "R"}</div>
              <small>{skills.find(s => s.name === activeSkill)?.group ?? "Frontend"}</small>
              <h3>{activeSkill}</h3>
              <p>{skills.find(s => s.name === activeSkill)?.note ?? "Building useful applications with modern technologies."}</p>
              <div className="detail-count">{filteredSkills.length.toString().padStart(2, "0")} TECHNOLOGIES IN THIS VIEW</div>
            </div>
          </div>
          <div className="skill-list">{filteredSkills.map(s => <button key={s.name} onClick={() => setActiveSkill(s.name)} className={activeSkill === s.name ? "skill-chip active" : "skill-chip"}>{s.name}<ArrowUpRight size={13}/></button>)}</div>
        </div>
      </section>

      <section className="section section-wrap work-section" id="work">
        <div className="section-kicker">03 / SELECTED PROJECTS</div>
        <div className="section-heading-row"><div><h2>Built with intent.<br /><em>Driven by curiosity.</em></h2><p>A selection of projects where I explored problems and turned ideas into working applications.</p></div><a className="text-link" href="https://github.com/LakshithaSamaranayaka" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16}/></a></div>
        <div className="featured-projects">
          {projects.map((p, i) => <motion.article key={p.number} className={`project-card ${p.accent}`} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay:i*.1}}>
            <div className="project-top"><span>PROJECT / {p.number}</span><a href={p.github} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} source code`}><ArrowUpRight /></a></div>
            <div className="project-art">
              {p.accent === "auction" ? <div className="auction-visual"><div className="mock-window"><div className="mock-bar"><i/><i/><i/><span>LIVE AUCTION</span></div><div className="mock-car">AUTO<span>BID</span></div><div className="mock-data"><b>VEHICLE LISTING</b><strong>LIVE BIDDING</strong><small>SECURE · CONNECTED · REAL-TIME</small></div></div><div className="art-orbit-small"/></div> : <div className="campus-visual"><div className="campus-window"><div className="campus-sidebar">U.</div><div className="campus-content"><small>WELCOME TO UNI HUB</small><b>Connect.<br/>Learn.<br/><em>Grow.</em></b><div className="campus-blocks"><i/><i/><i/></div></div></div><div className="campus-orbit"/></div>}
            </div>
            <div className="project-meta"><span>{p.category}</span><span>{p.number} / 02</span></div>
            <h3>{p.name}</h3><h4>{p.subtitle}</h4><p>{p.description}</p>
            <div className="stack-list">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
            <a className="project-link" href={p.github} target="_blank" rel="noreferrer">Explore the implementation <ArrowUpRight size={16}/></a>
          </motion.article>)}
        </div>
        <div className="all-projects-head"><div><span className="eyebrow">THE WORK, IN ONE PLACE</span><h3>Every build has a story.</h3></div><span>02 PROJECTS</span></div>
        <div className="project-controls">
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects, technologies, or topics..." aria-label="Search projects"/>
          <div>{["All","Full Stack"].map(c=><button key={c} className={projectFilter===c?"filter active":"filter"} onClick={()=>setProjectFilter(c)}>{c}</button>)}</div>
        </div>
        <div className="project-results">{filteredProjects.slice(0,showAll?10:2).map(p=><a href={p.github} target="_blank" rel="noreferrer" className="result-row" key={p.number}><span>{p.number}</span><div><strong>{p.name}</strong><small>{p.subtitle}</small></div><span className="result-stack">{p.stack.slice(0,3).join(" · ")}</span><ArrowUpRight size={17}/></a>)}</div>
        {filteredProjects.length===0 && <p className="empty-state">No projects match that search. Try another technology.</p>}
      </section>

      <section className="section explorer-section">
        <div className="section-wrap">
          <div className="section-kicker">04 / INSIDE THE EXPLORATION</div>
          <div className="section-heading-row"><div><h2>Follow the flow.<br /><em>See how things connect.</em></h2><p>A closer look at how a typical full-stack application works.</p></div><div className="heading-aside">SYSTEM EXPLORER<br/>FULL-STACK FLOW</div></div>
          <div className="explorer-card">
            <div className="explorer-visual">
              <div className="explorer-label">APPLICATION FLOW / INTERACTIVE</div>
              <div className="flow-diagram">
                {stages.map((s,i)=><button key={s.title} className={stage===i?"flow-step current":"flow-step"} onClick={()=>setStage(i)}><span>{s.icon}</span><strong>{s.title}</strong><small>{["UI","HTTP","LOGIC","DB"][i]}</small></button>)}
              </div>
              <div className="flow-connector"><span/><span/><span/></div>
              <div className="database-base"><Database size={24}/><span>APPLICATION DATA</span></div>
              <p className="diagram-hint">SELECT A STAGE TO EXPLORE THE IDEA</p>
            </div>
            <div className="explorer-detail"><span>{stages[stage].tag}</span><div className="stage-number">{stages[stage].icon}</div><h3>{stages[stage].title}</h3><p>{stages[stage].text}</p><div className="stage-controls"><button onClick={()=>setStage((stage+stages.length-1)%stages.length)}>← PREVIOUS</button><button onClick={()=>setStage((stage+1)%stages.length)}>NEXT STAGE <ArrowRight size={14}/></button></div></div>
          </div>
        </div>
      </section>

      <section className="section section-wrap services-section" id="services">
        <div className="section-kicker">05 / HOW I CAN CONTRIBUTE</div>
        <div className="section-heading-row"><div><h2>From first interface<br /><em>to full-stack product.</em></h2><p>Areas where I can contribute, collaborate and keep growing.</p></div></div>
        <div className="services-grid">
          <article><span>01 / FRONTEND</span><div className="service-icon"><Layers3/></div><h3>Frontend development</h3><p>Responsive, accessible interfaces that make digital products clear and easy to use.</p><ul><li>React and Next.js interfaces</li><li>Reusable components</li><li>Responsive layouts</li></ul><small>REACT · NEXT.JS · TYPESCRIPT</small></article>
          <article><span>02 / BACKEND</span><div className="service-icon"><Server/></div><h3>Backend development</h3><p>Reliable application logic and APIs that connect interfaces, services and data.</p><ul><li>REST API development</li><li>Authentication and authorization</li><li>Real-time features</li></ul><small>NODE.JS · EXPRESS · SOCKET.IO</small></article>
          <article><span>03 / DATA</span><div className="service-icon"><Database/></div><h3>Database integration</h3><p>Structured data workflows designed to support useful, maintainable applications.</p><ul><li>MongoDB and Mongoose</li><li>MySQL fundamentals</li><li>Redis caching</li></ul><small>MONGODB · MYSQL · REDIS</small></article>
          <article><span>04 / SECURITY</span><div className="service-icon"><ShieldCheck/></div><h3>Application security</h3><p>Practical security features that help protect accounts and application workflows.</p><ul><li>JWT authentication</li><li>Password hashing with bcrypt</li><li>Role-based access control</li></ul><small>JWT · BCRYPT · AUTHORIZATION</small></article>
        </div>
        <div className="availability-banner"><span>A PROJECT, AN INTERNSHIP, OR A CHANCE TO BUILD SOMETHING USEFUL.</span><a href="#contact">Let&apos;s start a conversation <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="section github-section">
        <div className="section-wrap github-inner"><div><div className="section-kicker">THE WORK BETWEEN THE HIGHLIGHTS</div><h2>Small commits.<br/><em>Steady progress.</em></h2><p>A live look at my public development work and repositories.</p><a className="text-link" href="https://github.com/LakshithaSamaranayaka" target="_blank" rel="noreferrer">@LakshithaSamaranayaka <ArrowUpRight size={16}/></a></div><a className="github-panel" href="https://github.com/LakshithaSamaranayaka" target="_blank" rel="noreferrer"><Github size={34}/><span>EXPLORE MY GITHUB</span><strong>Code, projects<br/>and experiments.</strong><ArrowUpRight className="github-arrow"/></a></div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-wrap">
          <div className="section-kicker">06 / GOOD THINGS START WITH A CONVERSATION</div>
          <div className="contact-grid">
            <div><h2>Have an idea?<br/><em>Let&apos;s make<br/>it happen.</em></h2><p>A project, an opportunity, or an interesting question. I&apos;d love to hear what you&apos;re thinking.</p><div className="contact-links"><a href="mailto:samaranayakal95@gmail.com"><Mail size={17}/> samaranayakal95@gmail.com <ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/in/lakshitha-samaranayaka-5a43ba292" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={15}/></a><a href="https://github.com/LakshithaSamaranayaka" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={15}/></a><span><MapPin size={17}/> Mawanella, Sri Lanka</span></div></div>
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home">lakshitha<span>.</span></a><div><strong>Made with curiosity.</strong><span>Built to keep evolving.</span></div><a href="#home">BACK TO TOP ↑</a></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} LAKSHITHA SAMARANAYAKA</span><span>DESIGNED WITH INTENT. BUILT WITH NEXT.JS.</span></div></footer>
    </main>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:samaranayakal95@gmail.com?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your message ready to send.");
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-heading">TELL ME A LITTLE ABOUT IT.</div>
    <label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="What should I call you?"/></label>
    <label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
    <label>What&apos;s on your mind?<textarea required rows={4} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell me about your idea..."/></label>
    <button className="button button-gold" type="submit">Send your message <ArrowUpRight size={17}/></button>
    {status && <p className="form-status">{status}</p>}
    <small>This opens your email application. A server-backed contact form can be connected later.</small>
  </form>;
}