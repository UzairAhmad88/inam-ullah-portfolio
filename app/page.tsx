import Image from "next/image";
import { ArrowDownRight, ArrowRight, Code2, Layers3, Palette } from "lucide-react";
import { services, skills } from "@/lib/site-data";
import { MobileNav } from "@/components/mobile-nav";

const navigation = [
  ["Home", "#home"], ["About", "#about"], ["Projects", "#projects"],
  ["Services", "#services"], ["Contact", "#contact"]
];

export default function Home() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Inam Ullah Hashami home"><span className="brand-mark">IH</span><span>Inam Ullah Hashami</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
      <MobileNav />
    </header>
    <main id="main-content">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow">WEB DEVELOPER · SOFTWARE DEVELOPER · UI/UX DESIGNER</p>
          <p className="hero-intro">HELLO, I&apos;M</p>
          <h1>Inam Ullah<br/><span>Hashami</span></h1>
          <p className="hero-role">Web Developer &amp; UI/UX Designer</p>
          <p className="hero-description">I design and build clean, user-focused digital experiences with attention to detail, usability, and performance.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">View my work <ArrowDownRight size={17}/></a><a className="button button-secondary" href="#contact">Contact me <ArrowRight size={16}/></a></div>
          <p className="hero-location">Computer Science · IMSciences, Peshawar</p>
        </div>
        <div className="portrait-wrap"><Image src="/images/hero-portrait.png" alt="Inam Ullah Hashami seated in a dark jacket against a warm neutral background" fill priority sizes="(max-width: 760px) 90vw, 42vw" className="hero-portrait"/><span className="portrait-caption">INAM ULLAH HASHAMI <i/></span></div>
      </section>

      <section className="about-section section-pad" id="about"><div className="section-wrap about-grid">
        <div><p className="eyebrow">01 / ABOUT</p><h2>Curious by nature.<br/><em>Considered by design.</em></h2></div>
        <div className="about-copy"><p className="large-copy">I&apos;m a computer science student interested in building useful digital products.</p><p>I study for a Bachelor of Computer Science at the Institute of Management Sciences (IMSciences), Peshawar. My work brings together development and design, with care for the details that make an experience clear and easy to use.</p><p className="education-note"><span>EDUCATION</span>Bachelor of Computer Science<br/>IMSciences · Peshawar</p></div>
      </div></section>

      <section className="projects-section section-pad" id="projects"><div className="section-wrap">
        <div className="section-heading"><div><p className="eyebrow">02 / PROJECTS</p><h2>Selected <em>work.</em></h2></div><p className="section-note">A considered selection of projects will appear here as verified work and details are added.</p></div>
        <div className="projects-empty"><span className="empty-mark" aria-hidden="true"><Code2 size={22}/></span><div><h3>Project details coming soon</h3><p>Project titles, visuals, technology, and links will be added when confirmed.</p></div></div>
      </div></section>

      <section className="services-section section-pad" id="services"><div className="section-wrap">
        <div className="section-heading"><div><p className="eyebrow">03 / SERVICES</p><h2>Design and<br/><em>development.</em></h2></div><p className="section-note">Areas of work grounded in Inam&apos;s stated professional interests.</p></div>
        <div className="service-list">{services.map((service, index) => <article className="service-row" key={service.title}><span className="service-number">0{index + 1}</span><span className="service-icon" aria-hidden="true">{index === 0 ? <Code2/> : index === 1 ? <Layers3/> : <Palette/>}</span><div><h3>{service.title}</h3><p>{service.description}</p></div></article>)}</div>
      </div></section>

      <section className="skills-section section-pad" id="skills"><div className="section-wrap skills-grid">
        <div><p className="eyebrow">04 / SKILLS</p><h2>Tools for<br/><em>the work.</em></h2><p className="section-note">Technologies currently listed in the portfolio. Proficiency should be confirmed before publication.</p></div>
        <div className="skills-content">{skills.map(group => <div className="skill-group" key={group.category}><h3>{group.category}</h3><p>{group.items.join(" · ")}</p></div>)}</div>
      </div></section>

      <section className="contact-section section-wrap section-pad" id="contact"><p className="eyebrow">05 / CONTACT</p><h2>Let&apos;s start<br/><em>a conversation.</em></h2><p className="contact-description">Interested in working together or getting in touch? Contact details will be added once Inam provides a verified email address.</p><span className="contact-pending">EMAIL ADDRESS TO BE PROVIDED</span></section>
    </main>
    <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">IH</span><span>Inam Ullah Hashami</span></a><p>Web Developer · Software Developer · UI/UX Designer</p><span>© {new Date().getFullYear()} Inam Ullah Hashami</span></div></footer>
  </>;
}
