import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Palette,
  Smartphone,
  Sparkles,
  Terminal
} from "lucide-react";
import { projects, services, skills, socialLinks } from "@/lib/site-data";
import { MobileNav } from "@/components/mobile-nav";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Inam Ullah Hashami home">
          <span className="brand-mark">IH</span>
          <span>inam<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#skills">Skills</a>
          <a href="#contact" className="nav-contact">Let&apos;s talk <ArrowUpRight size={15}/></a>
        </nav>
        <MobileNav />
      </header>
      <main id="main-content">

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS</div>
          <p className="hero-kicker">WEB DEVELOPER <span>·</span> SOFTWARE DEVELOPER <span>·</span> DESIGNER</p>
          <h1>Turning ideas<br/>into <em>digital</em><br/>experiences.</h1>
          <p className="hero-description">
            I&apos;m <strong>Inam Ullah Hashami</strong>, a computer science student and developer
            who enjoys building thoughtful, useful and beautifully crafted digital products.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a>
          </div>
          <div className="hero-meta">
            <span><span className="meta-line"/> Based in Pakistan</span>
            <span>Open to remote opportunities</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative abstract developer illustration">
          <div className="orbit orbit-one"/>
          <div className="orbit orbit-two"/>
          <div className="orbit orbit-three"/>
          <div className="art-glow"/>
          <div className="code-window">
            <div className="window-top"><span/><span/><span/><small>inam.dev</small></div>
            <div className="code-content">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> developer = {"{"}</p>
              <p className="indent"><span className="code-blue">name</span>: <span className="code-green">&quot;Inam Ullah&quot;</span>,</p>
              <p className="indent"><span className="code-blue">focus</span>: <span className="code-green">&quot;Building ideas&quot;</span>,</p>
              <p className="indent"><span className="code-blue">craft</span>: [</p>
              <p className="indent2"><span className="code-green">&quot;Web&quot;</span>, <span className="code-green">&quot;Software&quot;</span>,</p>
              <p className="indent2"><span className="code-green">&quot;Design&quot;</span></p>
              <p className="indent">]</p>
              <p>{"};"}</p>
              <p className="code-comment">{"// always learning, always building."}</p>
              <div className="cursor-line"><span/></div>
            </div>
          </div>
          <div className="floating-chip chip-top"><Sparkles size={15}/> Creative thinking</div>
          <div className="floating-chip chip-bottom"><Code2 size={15}/> Clean development</div>
          <div className="hero-index">01 <span/> PORTFOLIO / 2026</div>
        </div>
        <a href="#about" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip">
        <div className="section-wrap strip-inner">
          <p>CURIOUS BY NATURE.<br/><span>BUILDER BY CHOICE.</span></p>
          <div className="strip-copy">I bring together development and design to create digital experiences that are clear, considered and built around people.</div>
          <div className="strip-symbol">✳</div>
        </div>
      </section>

      <section className="section-wrap section-pad" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
          <h2>Developer mindset.<br/><em>Designer&apos;s eye.</em></h2>
        </div>
        <div className="about-grid">
          <div className="about-lead">
            <p className="large-copy">I like making technology feel simple, useful and human.</p>
            <p>I&apos;m currently pursuing a Bachelor of Computer Science (BCS), VII semester, at the Institute of Management Sciences (IMSciences), Peshawar. Alongside my studies, I explore web development, software engineering and digital design through hands-on projects.</p>
            <p>My approach is grounded in curiosity, continuous learning and attention to the details that make a product work well.</p>
            <a className="text-link" href="#contact">More about working together <ArrowUpRight size={16}/></a>
          </div>
          <div className="about-facts">
            <div className="fact"><span>01</span><div><strong>Education</strong><p>BS Computer Science · VII Semester</p></div></div>
            <div className="fact"><span>02</span><div><strong>Institute</strong><p>IMSciences, Peshawar</p></div></div>
            <div className="fact"><span>03</span><div><strong>Focus</strong><p>Web · Software · UI/UX</p></div></div>
            <div className="fact"><span>04</span><div><strong>Mindset</strong><p>Learn, build, improve</p></div></div>
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-wrap">
          <div className="section-heading heading-row">
            <div><p className="eyebrow">02 / SELECTED WORK</p><h2>Ideas made <em>real.</em></h2></div>
            <p className="heading-note">A selection of projects that reflect my interests, process and growing experience.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-${index + 1}`} key={project.title}>
                <div className={`project-visual ${project.visualClass}`}>
                  <div className="project-visual-top"><span>{project.category}</span><span>0{index + 1} / 0{projects.length}</span></div>
                  <div className="visual-motif">{project.motif}</div>
                  <div className="visual-caption">{project.visualTitle}</div>
                </div>
                <div className="project-info">
                  <div><p className="project-type">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p></div>
                  <a href="#contact" className="round-link" aria-label={`Ask about ${project.title}`}><ArrowUpRight size={19}/></a>
                </div>
                <div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
          <p className="content-note">Project entries are starter examples. Replace them with Inam&apos;s real work before publishing.</p>
        </div>
      </section>

      <section className="section-wrap section-pad" id="services">
        <div className="section-heading heading-row">
          <div><p className="eyebrow">03 / WHAT I CAN DO</p><h2>Ways I can <em>help.</em></h2></div>
          <p className="heading-note">From an early idea to a polished experience, I enjoy solving problems through technology and design.</p>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <article className="service-row" key={service.title}>
              <span className="service-number">0{index + 1}</span>
              <div className="service-icon" aria-hidden="true">{index === 0 ? <Code2/> : index === 1 ? <Terminal/> : index === 2 ? <Palette/> : <Smartphone/>}</div>
              <div className="service-copy"><h3>{service.title}</h3><p>{service.description}</p></div>
            </article>
          ))}
        </div>
        <p className="content-note">Only list services that Inam is ready and able to deliver professionally.</p>
      </section>

      <section className="skills-section section-pad" id="skills">
        <div className="section-wrap skills-grid">
          <div className="section-heading"><p className="eyebrow">04 / MY TOOLKIT</p><h2>Tools for<br/><em>the craft.</em></h2><p className="skills-intro">Technologies and tools I&apos;m learning and using to bring ideas to life. Update this list to reflect verified proficiency.</p></div>
          <div className="skills-content">
            {skills.map((group) => (
              <div className="skill-group" key={group.category}>
                <h3>{group.category}</h3>
                <div className="skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap section-pad contact-section" id="contact">
        <p className="eyebrow">05 / HAVE A PROJECT IN MIND?</p>
        <h2>Let&apos;s make<br/><em>something meaningful.</em></h2>
        <p className="contact-description">Have an idea, an opportunity or simply want to connect? I&apos;d be happy to hear from you.</p>
        <a className="button button-primary contact-button" href="mailto:hello@example.com?subject=Project%20inquiry%20for%20Inam%20Ullah">Start a conversation <ArrowUpRight size={17}/></a>
        <div className="contact-bottom">
          <span>Prefer social? Find me here.</span>
          <div className="social-links">
            {socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={13}/></a>)}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">IH</span><span>inam<span className="brand-dot">.</span></span></a>
          <p>Designed with intent. Built with curiosity.</p>
          <span>© {new Date().getFullYear()} Inam Ullah Hashami</span>
        </div>
      </footer>
      </main>
    </>
  );
}
