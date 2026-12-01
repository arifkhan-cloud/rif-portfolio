import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, ArrowUp,
  Atom, Braces, Check, ChevronDown, Code2, Cpu, Database, ExternalLink,
  Github, Layers3, Linkedin, Menu, MessageCircle, MousePointer2, Radio,
  Send, Sparkles, X,
} from 'lucide-react'
import { personalInfo, processSteps, projects, services, skillGroups, socialLinks } from './data/siteConfig'

type Project = (typeof projects)[number]

const navigation = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [formMessage, setFormMessage] = useState('')
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item))

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-30% 0px -60% 0px' })
    document.querySelectorAll('main section[id]').forEach((item) => sectionObserver.observe(item))

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!menuOpen && !selectedProject) return
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = oldOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen, selectedProject])

  function moveHero(event: MouseEvent<HTMLElement>) {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--pointer-x', `${x * 18}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${y * 14}px`)
  }

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name') ?? '').trim()
    const email = String(fields.get('email') ?? '').trim()
    const phone = String(fields.get('phone') ?? '').trim()
    const type = String(fields.get('projectType') ?? '')
    const budget = String(fields.get('budget') ?? '').trim()
    const description = String(fields.get('description') ?? '').trim()
    const contactMethod = String(fields.get('contactMethod') ?? '')
    const message = `Hello ${personalInfo.name},\n\nI'd like to discuss a project.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nProject type: ${type}\nBudget: ${budget || 'Not specified'}\nPreferred contact: ${contactMethod}\n\nProject details:\n${description}\n\nPlease let me know a suitable next step.`
    const phoneNumber = personalInfo.whatsappNumber.replace(/\D/g, '')
    if (contactMethod === 'WhatsApp' && phoneNumber) {
      window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
      setFormMessage('Your project request is ready in WhatsApp. Send the message there to complete your enquiry.')
    } else if (personalInfo.email) {
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(`Project enquiry — ${type}`)}&body=${encodeURIComponent(message)}`
      setFormMessage('Your email draft is ready. Send it from your email app to complete your enquiry.')
    } else {
      setFormMessage('Contact details are not configured yet. Please check back soon.')
    }
  }

  const filters = ['All', 'Websites', 'Web Applications', 'E-Commerce', 'Automation']
  const visibleProjects = projects.filter((project) => projectFilter === 'All'
    || project.category === projectFilter
    || (projectFilter === 'Websites' && project.category === 'E-Commerce')
    || (projectFilter === 'Automation' && /automation|IoT/i.test(`${project.title} ${project.description}`)))

  return <div className="portfolio">
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="RIF home"><span>R</span>IF<i>.</i></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => <a className={activeSection === href.slice(1) ? 'nav-active' : ''} key={label} href={href}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
      <button className="mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation" aria-expanded={menuOpen}><Menu /></button>
    </header>

    <main>
      <section ref={heroRef} id="home" className="hero" onMouseMove={moveHero}>
        <div className="hero-grain" />
        <div className="hero-glow hero-glow-a" />
        <div className="hero-glow hero-glow-b" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow hero-label"><span className="status-pulse" />RIF — DIGITAL EXPERIENCES & ENGINEERING</div>
            <h1 className="hero-title"><span className="hero-line">IDEAS INTO</span><span className="hero-line hero-line-accent">DIGITAL <em>REALITY.</em></span></h1>
            <p className="hero-intro">I'm <strong>Arif Ikbal Khan</strong>, a full-stack developer with an engineering mindset. I turn ideas into beautiful, functional websites, applications and digital solutions.</p>
            <div className="hero-roles"><span>Full-Stack Developer</span><i /><span>Creative Technologist</span><i /><span>Digital Problem Solver</span></div>
            <div className="hero-actions"><a className="button button-lime" href="#projects">Explore my work <ArrowDownRight size={17} /></a><a className="button button-ghost" href="#contact">Let's build something <ArrowUpRight size={16} /></a></div>
            {personalInfo.availability && <div className="availability"><span />Open to freelance projects</div>}
          </div>
          <div className="hero-art" aria-label="Abstract interactive technology and engineering visual">
            <div className="art-grid" />
            <div className="art-orbit orbit-outer"><span /><span /><span /></div>
            <div className="art-orbit orbit-inner" />
            <div className="art-core"><div className="core-inner"><span>R</span><i /></div></div>
            <div className="art-chip chip-code"><Braces size={16} /><span>build<span className="code-punc">()</span></span></div>
            <div className="art-chip chip-react"><Atom size={17} /><span>curiosity</span></div>
            <div className="art-chip chip-circuit"><Cpu size={16} /><span>engineering</span></div>
            <div className="art-chip chip-signal"><Radio size={16} /><span>ideas / signal</span></div>
            <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
            <div className="art-coord">22°34' N<br />88°19' E</div>
            <div className="art-caption"><span className="caption-dot" /> CREATIVITY MEETS LOGIC</div>
          </div>
        </div>
        <div className="hero-bottom"><span>INDEPENDENT DEVELOPER-LED STUDIO</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={14} /></a><span>BASED ON CURIOSITY <span className="lime">✳</span></span></div>
      </section>

      <section className="ticker" aria-label="What RIF builds"><div className="ticker-track">{Array.from({ length: 2 }).map((_, index) => <div key={index} className="ticker-group"><span>WEB EXPERIENCES</span><i>✳</i><span>PRODUCT ENGINEERING</span><i>✳</i><span>CONNECTED IDEAS</span><i>✳</i><span>THOUGHTFUL CODE</span><i>✳</i><span>WEB EXPERIENCES</span><i>✳</i></div>)}</div></section>

      <section id="about" className="section about-section">
        <div className="section-meta reveal"><span className="section-index">01 / THE PERSON</span><span className="meta-rule" /><span>ABOUT RIF</span></div>
        <div className="about-layout">
          <div className="about-title reveal"><p className="eyebrow">ENGINEERING MIND.<br />CREATIVE THINKING.</p><h2>Developer<br /><span>hands.</span></h2><div className="title-stamp"><span>RIF</span><small>BUILD WITH INTENT</small></div></div>
          <div className="about-copy reveal"><p className="about-lead">I build digital things with the curiosity of an engineer and the care of a maker.</p><p>My background in Electronics and Communication Engineering, together with an M.Tech degree, shaped how I approach technology: with curiosity, logical thinking and a passion for solving real-world problems.</p><p>Today, I focus on building modern websites, web applications and digital solutions that help people bring ideas to life. I enjoy the whole journey — understanding a problem, planning the structure, shaping the experience and developing something useful.</p><div className="education-card"><span className="education-icon"><Cpu size={19} /></span><span><small>EDUCATION</small><b>{personalInfo.education}</b></span><ArrowUpRight size={17} /></div></div>
        </div>
        <div className="idea-rail reveal"><span>ENGINEERING</span><i><ArrowRight size={16} /></i><span>LOGIC</span><i><ArrowRight size={16} /></i><span>CODE</span><i><ArrowRight size={16} /></i><span className="lime">DIGITAL EXPERIENCE</span></div>
      </section>

      <section id="services" className="section services-section">
        <div className="section-meta reveal"><span className="section-index">02 / CAPABILITIES</span><span className="meta-rule" /><span>WHAT I CAN BUILD</span></div>
        <div className="section-heading-row reveal"><div><p className="eyebrow">THOUGHTFUL FROM THE FIRST SKETCH</p><h2>Good ideas deserve<br /><span>good execution.</span></h2></div><p className="section-aside">A flexible set of capabilities to take your idea from first conversation to a useful digital product.</p></div>
        <div className="services-grid">{services.map((service, index) => <article key={service.number} className={`service-card tone-${service.tone} reveal`} style={{ transitionDelay: `${index * 55}ms` }}>
          <div className="service-top"><span className="service-number">{service.number}</span><div className="service-glyph">{service.icon}</div></div>
          <h3>{service.title}</h3><p>{service.text}</p><div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Discuss ${service.title}`}><ArrowUpRight size={18} /></a>
        </article>)}</div>
        <a className="different-idea reveal" href="#contact"><span className="idea-spark"><Sparkles size={21} /></span><span><b>Have a different idea?</b><small>Let's figure out what's possible together.</small></span><ArrowRight size={19} /></a>
      </section>

      <section id="projects" className="section projects-section">
        <div className="section-meta reveal"><span className="section-index">03 / SELECTED WORK</span><span className="meta-rule" /><span>MADE WITH INTENT</span></div>
        <div className="projects-heading reveal"><div><p className="eyebrow">A FEW THINGS I'VE BEEN BUILDING</p><h2>Less talk.<br /><span>More build.</span></h2></div><p>Every project starts with an idea.<br />Here's how ideas become digital experiences.</p></div>
        <div className="project-filters" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} className={projectFilter === filter ? 'selected' : ''} onClick={() => setProjectFilter(filter)}>{filter}<span>{String(projects.filter((project) => filter === 'All' || project.category === filter || (filter === 'Websites' && project.category === 'E-Commerce') || (filter === 'Automation' && /automation|IoT/i.test(`${project.title} ${project.description}`))).length).padStart(2, '0')}</span></button>)}</div>
        <div className="projects-grid">{visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={() => setSelectedProject(project)} />)}</div>
        <p className="projects-note reveal"><span>↳</span> Project details are kept honest and updated as each build develops.</p>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-meta reveal"><span className="section-index">04 / TOOLKIT</span><span className="meta-rule" /><span>MY DIGITAL TOOLBOX</span></div>
        <div className="skills-intro reveal"><p className="eyebrow">TOOLS SERVE THE IDEA</p><h2>Curiosity is the<br /><span>core technology.</span></h2><p>A practical toolkit that grows with the projects I take on. No arbitrary percentages — just tools and concepts I work with.</p></div>
        <div className="skills-orbit-wrap reveal"><div className="skills-orbit"><div className="orbit-ring ring-a" /><div className="orbit-ring ring-b" /><div className="orbit-center"><span>RIF</span><small>TOOLKIT</small></div><span className="orbit-node node-1"><Code2 /></span><span className="orbit-node node-2"><Braces /></span><span className="orbit-node node-3"><Layers3 /></span><span className="orbit-node node-4"><Database /></span><span className="orbit-node node-5"><Cpu /></span></div><div className="skills-groups">{skillGroups.map((group, index) => <div className="skill-group" key={group.name}><div><span className="skill-index">0{index + 1}</span><h3>{group.name}</h3></div><div className="skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></div>
      </section>

      <section id="process" className="section process-section">
        <div className="section-meta reveal"><span className="section-index">05 / APPROACH</span><span className="meta-rule" /><span>FROM IDEA TO LIVE PRODUCT</span></div>
        <div className="process-heading reveal"><p className="eyebrow">CLEAR STEPS. SHARED CONTEXT.</p><h2>Make the process<br /><span>part of the product.</span></h2></div>
        <div className="process-track">{processSteps.map(([number, title, description], index) => <article key={number} className="process-step reveal" style={{ transitionDelay: `${index * 70}ms` }}><div className="process-marker"><span>{number}</span><i /></div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="section why-section">
        <div className="section-meta reveal"><span className="section-index">06 / WHY RIF</span><span className="meta-rule" /><span>MORE THAN WRITING CODE</span></div>
        <div className="why-layout"><div className="why-intro reveal"><p className="eyebrow">A HUMAN ON THE OTHER SIDE OF THE SCREEN</p><h2>Build the right<br /><span>thing. Well.</span></h2><p>Thoughtful software starts with understanding people and the problem, not picking a framework first.</p></div>
          <div className="why-list">{[
            ['01', 'Engineering mindset', 'Analytical thinking shaped by an Electronics and Communication Engineering background.'],
            ['02', 'End-to-end thinking', 'Consider the complete product journey — not just the first screen.'],
            ['03', 'User-focused development', 'Prioritise clarity, usability and responsive behaviour across devices.'],
            ['04', 'Practical technology choices', 'Choose tools that fit the problem and the people using the result.'],
            ['05', 'Direct collaboration', 'Work directly with the developer, with open communication and shared context.'],
          ].map(([number, title, text]) => <article className="why-item reveal" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={17} /></article>)}</div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-orb orb-left" /><div className="contact-orb orb-right" />
        <div className="contact-inner">
          <div className="contact-intro reveal"><p className="eyebrow"><span className="status-pulse" /> YOUR IDEA STARTS HERE</p><h2>You have an idea.<br />I have the tools.<br /><span>Let's build it.</span></h2><p>Have a website idea, an application requirement or a business problem that needs a digital solution? Let's talk about it.</p><div className="contact-links">{personalInfo.email && <a href={`mailto:${personalInfo.email}`}><Send size={16} />{personalInfo.email}<ArrowUpRight size={15} /></a>}{personalInfo.whatsappNumber && <a href={`https://wa.me/${personalInfo.whatsappNumber.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp<ArrowUpRight size={15} /></a>}{socialLinks.map((social) => <a key={social.label} href={social.url} target="_blank" rel="noreferrer"><ExternalLink size={16} />{social.label}<ArrowUpRight size={15} /></a>)}{!personalInfo.email && !personalInfo.whatsappNumber && socialLinks.length === 0 && <span className="contact-config-note">Contact links are being configured. Use the enquiry form and select your preferred method once setup is complete.</span>}</div></div>
          <form className="contact-form reveal" onSubmit={submitEnquiry}>
            <div className="form-topline"><span>PROJECT ENQUIRY</span><span>RIF / 2026</span></div>
            <div className="form-row"><label>Your name<input name="name" required autoComplete="name" placeholder="How should I address you?" /></label><label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label></div>
            <div className="form-row"><label>WhatsApp / Phone <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+ country code" /></label><label>Project type<select name="projectType" defaultValue="Website" required><option>Website</option><option>Web Application</option><option>E-Commerce</option><option>Dashboard / Management System</option><option>Automation / IoT</option><option>Other</option></select></label></div>
            <div className="form-row"><label>Estimated budget <span className="optional">(optional)</span><select name="budget" defaultValue=""><option value="">Prefer to discuss</option><option>Under ₹25,000</option><option>₹25,000 – ₹75,000</option><option>₹75,000 – ₹2,00,000</option><option>₹2,00,000+</option></select></label><label>Preferred contact<select name="contactMethod" defaultValue={personalInfo.whatsappNumber ? 'WhatsApp' : 'Email'}><option>WhatsApp</option><option>Email</option></select></label></div>
            <label className="form-wide">Tell me about your idea<textarea name="description" rows={4} required placeholder="What are you hoping to build or solve?" /></label>
            {formMessage && <p className="form-feedback" role="status">{formMessage}</p>}
            <button className="button button-submit" type="submit">Start a conversation <ArrowUpRight size={17} /></button>
            <p className="form-footnote">Submitting opens a prepared message in your chosen app. Nothing is sent or stored by this site.</p>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-main"><a className="wordmark footer-mark" href="#home"><span>R</span>IF<i>.</i></a><p>Building meaningful digital experiences,<br />one idea at a time.</p><div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18} /></button></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} — Arif Ikbal Khan | RIF</span><span>DIGITAL EXPERIENCES & ENGINEERING</span><span>DESIGNED & DEVELOPED BY RIF <span className="lime">✳</span></span></div>
    </footer>

    {menuOpen && <div className="mobile-nav-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setMenuOpen(false) }}><aside className="mobile-nav" role="dialog" aria-modal="true" aria-label="Main navigation"><div className="mobile-nav-top"><a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}><span>R</span>IF<i>.</i></a><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button></div><span className="eyebrow">NAVIGATE / RIF</span>{navigation.map(([label, href], index) => <a key={label} href={href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={20} /></a>)}<a className="mobile-talk" href="#contact" onClick={() => setMenuOpen(false)}>Have a project in mind? <ArrowRight size={18} /></a></aside></div>}

    {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    <div className="cursor-hint" aria-hidden="true"><MousePointer2 size={13} /> LET'S MAKE IT REAL</div>
  </div>
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return <article className={`project-card ${index % 2 ? 'project-offset' : ''} reveal`}>
    <button className={`project-visual ${project.tone}`} onClick={onOpen} aria-label={`View ${project.title} case study`}>
      <div className="mock-window"><div className="mock-bar"><span /><span /><span /><small>{project.title.toLowerCase().replaceAll(' ', '')}.app</small><ArrowUpRight size={13} /></div>
        {project.id === 'tuntuni' ? <div className="mock-store"><div className="mock-store-nav"><b>TUNTUNI<span>.</span></b><small>CATALOG&nbsp;&nbsp; SMART HOME&nbsp;&nbsp; CONTACT</small></div><div className="mock-store-hero"><span>SMART LIVING / MADE SIMPLE</span><b>Technology<br />for your<br /><em>everyday.</em></b><i>EXPLORE PRODUCTS ↗</i></div><div className="mock-products"><div /><div /><div /></div></div>
          : <div className="mock-dashboard"><aside><b>eb.</b><i /><i /><i /><i /></aside><div className="mock-dash-main"><span>OVERVIEW / INVENTORY</span><b>Good morning.</b><div className="mock-metrics"><i /><i /><i /></div><div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="mock-table"><i /><i /><i /></div></div></div>}
      </div>
      <span className="project-visual-index">0{index + 1} — SELECTED BUILD</span><span className="project-visual-arrow"><ArrowUpRight size={20} /></span>
    </button>
    <div className="project-info"><div className="project-meta"><span>{project.category}</span><i />{project.type}<span className={`project-status ${project.id}`}>{project.status}</span></div><button className="project-title" onClick={onOpen}>{project.title}<ArrowUpRight size={20} /></button><p>{project.description}</p><div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><button className="case-study-link" onClick={onOpen}>Explore project <ArrowRight size={16} /></button></div>
  </article>
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return <div className="project-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
    <div className={`modal-project-art ${project.tone}`}><button onClick={onClose} aria-label="Close project details"><X size={20} /></button><span>RIF / CASE FILE</span><b>{project.title}</b><small>{project.category} · {project.type}</small></div>
    <div className="project-modal-content"><div className="modal-project-top"><span className="eyebrow">PROJECT OVERVIEW</span><button className="modal-back" onClick={onClose}><ArrowLeft size={15} /> Close</button></div><h2 id="modal-project-title">{project.title}</h2><p>{project.description}</p><h3>What it includes</h3><ul>{project.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul><div className="project-tech modal-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>{project.url && <a className="button button-lime modal-live" href={project.url} target="_blank" rel="noreferrer">Visit live project <ExternalLink size={16} /></a>}</div>
  </section></div>
}

export default App
