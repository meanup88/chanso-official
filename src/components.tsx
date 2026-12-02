import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { BookOpen, BrainCircuit, ChevronDown, CircuitBoard, CodeXml, Gamepad2, Github, MapPin, Menu, Moon, Radio, Sun, X } from 'lucide-react';
import { company, contact, divisions } from './data/company';
import { captioncraft } from './data/captioncraft';
import { regionalServicesPath, softwarePath } from './routes';
import type { Division } from './data/company';
import type { Client } from './data/clients';
import type { Project, Visual } from './data/projects';

export const divisionIcons = {
  technologies: CodeXml,
  digital: Radio,
  'ai-labs': BrainCircuit,
  'game-studios': Gamepad2,
  publications: BookOpen,
};

export function asset(base: string, file: string) {
  return `${base}assets/${file}`;
}

export function ChansoLogo({ base, width, alt = '', className, priority = false, loading }: {
  base: string; width: number; alt?: string; className?: string; priority?: boolean; loading?: 'lazy';
}) {
  return <picture className={className}>
    <source media="(prefers-reduced-motion: no-preference)" srcSet={asset(base, 'branding/dragon-c.gif')} />
    <img src={asset(base, 'branding/dragon-c.webp')} alt={alt} width={width} height={Math.round(width * 311 / 315)} loading={loading} fetchPriority={priority ? 'high' : undefined} />
  </picture>;
}

export function Brand({ base }: { base: string }) {
  return <a className="brand" href={base} aria-label="CHANSO Technology Group home">
    <ChansoLogo base={base} width={42} />
    <span className="wordmark">CHANSO<small>TECHNOLOGY GROUP</small></span>
  </a>;
}

const nav = [
  ['Divisions', 'divisions/'], ['Software', softwarePath], ['Portfolio', 'work/'], ['Research', 'research/'],
  ['About', 'about/'], ['Clients', 'clients/'],
];

export function Header({ base, path }: { base: string; path: string }) {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => {
    const theme = document.documentElement.dataset.theme === 'light';
    if (theme) requestAnimationFrame(() => setLight(true));
  }, []);

  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f5f0' : '#090d13');
    try { localStorage.setItem('chanso-theme', theme); } catch { /* Theme still applies for this visit. */ }
    setLight(theme === 'light');
  }

  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      document.getElementById('menu-toggle')?.focus();
    }
  }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="wrap header-inner">
      <Brand base={base} />
      <nav id="primary-nav" aria-label="Main navigation" className={open ? 'main-nav is-open' : 'main-nav'}>
        {nav.map(([name, url]) => <a key={url} href={base + url} aria-current={path === url ? 'page' : undefined} className={path.startsWith(url) ? 'active' : undefined}>{name}</a>)}
        <a className="mobile-contact" href={base + 'contact/'} aria-current={path === 'contact/' ? 'page' : undefined}>Start a project</a>
      </nav>
      <div className="header-actions">
        <button type="button" className="icon-button" onClick={toggleTheme} aria-label="Light theme" aria-pressed={light}>
          <Sun size={18} className="sun-icon" aria-hidden="true" /><Moon size={17} className="moon-icon" aria-hidden="true" />
        </button>
        <a className="button header-cta" href={base + 'contact/'}>Start a project</a>
        <button id="menu-toggle" className="icon-button menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
    </div>
  </header>;
}

export function Footer({ base }: { base: string }) {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div className="footer-brand"><Brand base={base} /><p>{company.tagline}</p><span><MapPin size={15} aria-hidden="true" /> {company.location}</span></div>
        <div><h2>Explore</h2><a href={base + softwarePath}>CHANSO Software</a><a href={base + 'work/'}>Portfolio</a><a href={base + 'research/'}>Research & innovation</a><a href={base + 'clients/'}>Clients & collaborations</a></div>
        <div><h2>Company</h2><a href={base + 'about/'}>About CHANSO</a><a href={base + regionalServicesPath}>Services in Vidarbha</a><a href={base + 'enterprise/'}>Enterprise credentials</a><a href={base + 'contact/'}>Contact</a></div>
        {!!contact.links.length && <div><h2>Follow</h2>{contact.links.map((link) => <a key={link.url} href={link.url}>{link.label === 'GitHub' && <Github size={16} aria-hidden="true" />}{link.label}</a>)}</div>}
      </div>
      <div className="footer-bottom"><span>{company.copyright}</span><span>Independent enterprise · Nagpur, India</span></div>
    </div>
  </footer>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span aria-hidden="true" />{children}</p>;
}

export function Heading({ label, title, children }: { label?: string; title: ReactNode; children?: ReactNode }) {
  return <div className="section-heading">
    {label && <Eyebrow>{label}</Eyebrow>}
    <h2>{title}</h2>
    {children && <p>{children}</p>}
  </div>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <section className="page-intro"><div className="wrap">
    <Eyebrow>{label}</Eyebrow>
    <h1>{title}</h1>
    {children && <p>{children}</p>}
  </div></section>;
}

export function DragonArt({ base }: { base: string }) {
  return <div className="dragon-art" aria-hidden="true">
    <div className="art-grid" />
    <div className="art-orbit art-orbit-outer" />
    <div className="art-orbit art-orbit-inner" />
    <div className="art-orbit art-orbit-spokes" />
    <div className="art-cross art-cross-a" />
    <div className="art-cross art-cross-b" />
    <div className="facet facet-a" /><div className="facet facet-b" /><div className="facet facet-c" /><div className="facet facet-d" />
    <ChansoLogo className="dragon" base={base} width={315} priority />
  </div>;
}

export function DivisionCard({ division, base }: { division: Division; base: string }) {
  const Icon = divisionIcons[division.id];
  return <a className={`division-card tone-${division.tone}`} href={`${base}divisions/${division.id}/`}>
    <div className="division-card-art" aria-hidden="true"><div /><div /><div /></div>
    <span className="icon-tile"><Icon size={22} strokeWidth={1.65} aria-hidden="true" /></span>
    <div className="division-card-text"><span>CHANSO</span><h3>{division.name}</h3><p>{division.short}</p></div>
  </a>;
}

export function ProjectImage({ visual, base, eager = false }: { visual: Visual; base: string; eager?: boolean }) {
  return <img src={asset(base, visual.file)} alt={visual.alt} width={visual.width} height={visual.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function ProjectCard({ project, base }: { project: Project; base: string }) {
  const tone = `tone-${project.tone}`;
  return <article className={`project-card ${tone} project-${project.id}`}>
    <a href={`${base}work/${project.id}/`}>
      <div className="project-thumb">
        {project.cover ? <ProjectImage visual={project.cover} base={base} /> : <AbstractArt />}
      </div>
      <div className="project-info">
        <div className="project-label">{project.categories[0]} <span>{project.status}</span></div>
        <h3>{project.cardTitle ?? project.title}</h3>
        <p>{project.summary}</p>
      </div>
    </a>
  </article>;
}

export function AbstractArt() {
  return <div className="abstract-art" role="img" aria-label="Abstract CHANSO brand illustration"><div /><div /><div /><span /></div>;
}

export function ClientCard({ client, base }: { client: Client; base: string }) {
  return <article className="panel">
    {client.logo && <img className="client-logo" src={asset(base, client.logo.file)} alt={client.logo.alt} loading="lazy" />}
    <h3>{client.name}</h3><p>{client.summary}</p>
    <ul className="detail-list">{client.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
    {client.website && <a className="text-link" href={client.website}>Visit website</a>}
  </article>;
}

export function ContactBanner({ base }: { base: string }) {
  return <section className="contact-banner wrap">
    <div className="contact-banner-inner">
      <div><Eyebrow>Business enquiries</Eyebrow><h2>Have something in mind?</h2><p>Tell us what you want to build, launch or explore.</p></div>
      <a className="button button-primary" href={base + 'contact/'}>Start a project</a>
    </div>
  </section>;
}

export function EnquiryForm({ defaultService }: { defaultService?: string }) {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const email = contact.email;
  const productSupport = defaultService === captioncraft.supportLabel;
  const subject = productSupport ? captioncraft.supportLabel : 'CHANSO project enquiry';
  const mailto = email && draft ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}` : undefined;

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopyFailed(true);
    }
  }

  return <form className="enquiry-form panel" method="post" onSubmit={(event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = [
      `Name: ${fields.get('name')}`, `Email: ${fields.get('email')}`,
      `Service: ${fields.get('service')}`, fields.get('budget') ? `Budget: ${fields.get('budget')}` : '',
      '', productSupport ? 'Issue details:' : 'Project description:', String(fields.get('description')),
    ].filter((line, index) => index !== 3 || line).join('\n');
    setDraft(message);
    setCopied(false);
    setCopyFailed(false);
  }}>
    <h2>{productSupport ? captioncraft.supportLabel : 'Project details'}</h2>
    <p>{email ? 'Prepare an email in your email app. You can review it before sending.' : 'Prepare and copy a project brief. The form keeps your details on this page.'}</p>
    <div className="form-row"><label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label><label>Email address<input name="email" type="email" autoComplete="email" maxLength={150} required /></label></div>
    <div className="form-row">
      <label>Service<span className="select-wrap"><select name="service" defaultValue={defaultService ?? ''} required>
        <option value="" disabled>Select a service</option>
        {divisions.map((division) => <option key={division.id} value={division.name}>{division.title}</option>)}
        <option>{captioncraft.supportLabel}</option>
        <option>Creative collaboration</option><option>Other</option>
      </select><ChevronDown aria-hidden="true" size={16} /></span></label>
      {!productSupport && <label>Budget <span className="optional">(optional)</span><span className="select-wrap"><select name="budget" defaultValue="">
        <option value="">Select a range</option><option>Under ₹25,000</option><option>₹25,000–₹75,000</option><option>₹75,000–₹2,00,000</option><option>Above ₹2,00,000</option><option>To be discussed</option>
      </select><ChevronDown aria-hidden="true" size={16} /></span></label>}
    </div>
    <label>{productSupport ? 'Issue details' : 'Project description'}<textarea name="description" rows={5} maxLength={1700} required /></label>
    <button className="button button-primary" type="submit">{email ? 'Prepare email draft' : 'Prepare brief'}</button>
    {draft && <div className="draft">
      <label>Your project brief<textarea readOnly value={draft} rows={6} /></label>
      <div className="button-row">
        {mailto && <a className="button button-primary" href={mailto}>Open in email app</a>}
        <button className="button button-secondary" type="button" onClick={copyDraft}>Copy brief</button>
      </div>
      <p role="status">{copied ? 'Brief copied.' : copyFailed ? 'Select the text to copy the brief manually.' : mailto ? 'Your draft is ready. Open it in your email app to send it.' : 'Your brief is ready to copy.'}</p>
    </div>}
  </form>;
}

export function ResearchIllustration() {
  return <div aria-hidden="true" className="research-visual">
    <div className="research-ring" /><div className="research-ring" /><div className="research-ring" />
    <CircuitBoard size={71} strokeWidth={1} />
  </div>;
}
