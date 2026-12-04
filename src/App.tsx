import { useEffect, useState } from 'react';
import { BadgeCheck, BookOpen, CodeXml, FlaskConical, Gamepad2, Github, Handshake, Mail, MapPin, MessageCircle, Radio, Sparkles } from 'lucide-react';
import {
  AbstractArt, ChansoLogo, ClientCard, ContactBanner, DivisionCard, DragonArt, EnquiryForm, Eyebrow,
  Footer, Header, Heading, PageIntro, ProjectCard, ProjectImage, ResearchIllustration, divisionIcons,
} from './components';
import { clientGroups, clients } from './data/clients';
import { captioncraft } from './data/captioncraft';
import { company, contact, divisions, nicActivities, researchAreas } from './data/company';
import type { Division } from './data/company';
import { categories, projects } from './data/projects';
import type { Project } from './data/projects';
import { RegionalServices, WebsiteDevelopment } from './Services';
import { CaptionCraft, Software } from './Software';
import { AdminEntry, ChansoAI, ComputeGrid } from './ChansoLabs';
import { breadcrumbsFor, getRoute, pageTitle, regionalServicesPath, softwarePath, websiteDevelopmentPath } from './routes';

function Home({ base }: { base: string }) {
  return <>
    <section className="hero">
      <div className="wrap hero-inner">
        <DragonArt base={base} />
        <div className="hero-copy">
          <Eyebrow>CHANSO Technology Group</Eyebrow>
          <h1>Build. Play.<br /><span>Sell. Innovate.</span></h1>
          <p className="hero-lead">Web development and digital marketing in Nagpur.</p>
          <p className="hero-description">We build websites and software for businesses across Vidarbha, explore AI and create original games and fiction.</p>
          <div className="button-row"><a className="button button-primary" href={base + 'work/'}>Explore Our Work</a><a className="button button-secondary" href={base + 'contact/'}>Start a Project</a></div>
        </div>
        <div className="hero-location"><MapPin size={15} aria-hidden="true" /> Nagpur, Maharashtra, India <span aria-hidden="true" /> Est. 2026</div>
      </div>
    </section>
    <section className="section-block divisions-home"><div className="wrap">
      <div className="section-top">
        <Heading label="Our divisions" title={<>Five disciplines.<br /><span>One vision.</span></>}>
          Explore <a className="text-link inline-link" href={base + websiteDevelopmentPath}>website development</a>, software, marketing and creative work, or see how we work with <a className="text-link inline-link" href={base + regionalServicesPath}>businesses across Vidarbha</a>.
        </Heading>
        <a className="button button-secondary" href={base + 'divisions/'}>Explore our divisions</a>
      </div>
      <div className="division-grid">{divisions.map((division) => <DivisionCard key={division.id} division={division} base={base} />)}</div>
    </div></section>
    <section className="section-block work-home"><div className="wrap">
      <div className="section-top"><Heading label="Selected work" title={<>From idea <span>to experience.</span></>} /><a className="button button-secondary" href={base + 'work/'}>View all projects</a></div>
      <div className="project-grid featured-projects">{projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} base={base} />)}</div>
    </div></section>
    <section className="section-block"><div className="wrap home-panels">
      <article className="panel split-panel">
        <div><Eyebrow>Research & innovation</Eyebrow><h2>Room to experiment.</h2><p>We explore intelligent automation, machine learning, game technology and independent research.</p><a className="text-link" href={base + 'research/'}>Explore our research</a></div>
        <ResearchIllustration />
      </article>
      <article className="panel collaboration-panel">
        <Handshake className="panel-icon" size={27} strokeWidth={1.6} aria-hidden="true" />
        <h2>Clients & collaborations</h2><p>From business websites and campaign assets to partnerships in games and publishing.</p>
        <a className="text-link" href={base + 'clients/'}>Explore collaboration</a>
      </article>
    </div></section>
    <section className="credential-band"><div className="wrap">
      <div className="credential-brand"><ChansoLogo base={base} width={74} alt="CHANSO Dragon C logo" loading="lazy" /><div><Eyebrow>Enterprise credentials</Eyebrow><h2>Independent. Based in Nagpur.</h2><p>Udyam-registered micro enterprise · {company.registration}</p></div></div>
      <a className="button button-secondary" href={base + 'enterprise/'}>View registration</a>
    </div></section>
    <ContactBanner base={base} />
  </>;
}

function Divisions({ base }: { base: string }) {
  return <>
    <PageIntro label="What we do" title="Our divisions">Five disciplines bring together software, marketing, applied research, independent games and publishing under the CHANSO brand.</PageIntro>
    <section className="wrap content-section" aria-labelledby="division-list-heading">
      <h2 className="visually-hidden" id="division-list-heading">CHANSO divisions</h2>
      <div className="division-grid">{divisions.map((division) => <DivisionCard key={division.id} division={division} base={base} />)}</div>
      <div className="division-overview">{divisions.map((division) => <article key={division.id} className={`panel tone-${division.tone}`}>
        <h2>CHANSO {division.name}</h2><p>{division.summary}</p><a className="text-link" href={`${base}divisions/${division.id}/`}>Explore {division.name}</a>
      </article>)}</div>
      <article className="panel ancillary"><h2>{captioncraft.division}</h2><p>Our product division develops desktop software, including CaptionCraft for Windows.</p><a className="text-link" href={base + softwarePath}>Explore CHANSO Software</a></article>
    </section>
    <ContactBanner base={base} />
  </>;
}

function DivisionPage({ division, base }: { division: Division; base: string }) {
  const Icon = divisionIcons[division.id];
  const examples = {
    technologies: { path: websiteDevelopmentPath, label: 'Explore website development' },
    digital: { path: 'work/digital-marketing/', label: 'View the social media marketing showcase' },
    'ai-labs': { path: 'work/ai-exploration/', label: 'Read about applied AI exploration' },
    'game-studios': { path: 'work/wild-pact/', label: 'See the Wild Pact prototype' },
    publications: { path: 'work/darkside/', label: 'Explore DARKSIDE Volume 1' },
  }[division.id];
  return <>
    <PageIntro label={`CHANSO ${division.name}`} title={division.title}>{division.summary}</PageIntro>
    <section className={`wrap content-section tone-${division.tone}`}>
      <div className="panel detail-panel">
        <span className="icon-tile"><Icon size={24} aria-hidden="true" /></span>
        <h2>{'exploratory' in division ? 'Research interests and proposed capabilities' : 'Areas of focus'}</h2>
        <ul className="detail-list detail-columns">{division.services.map((service) => <li key={service}>{service}</li>)}</ul>
        <div className="button-row"><a className="button button-primary" href={`${base}contact/?service=${division.id}`}>Discuss a project</a><a className="button button-secondary" href={base + ('exploratory' in division ? 'research/' : 'work/')}>{'exploratory' in division ? 'Explore research' : 'View portfolio'}</a></div>
      </div>
      <section className="panel ancillary">
        <h2>{division.approach.title}</h2><p>{division.approach.text}</p>
        <a className="text-link" href={base + examples.path}>{examples.label}</a>
      </section>
    </section>
  </>;
}

function Work({ base }: { base: string }) {
  const [category, setCategory] = useState<(typeof categories)[number]>('All Projects');
  const shown = category === 'All Projects' ? projects : projects.filter((project) => project.categories.includes(category));
  return <>
    <PageIntro label="Portfolio" title="Work across disciplines.">Explore our websites, campaign practice, game prototypes, original fiction and research.</PageIntro>
    <section className="wrap content-section" aria-labelledby="projects-heading">
      <h2 className="visually-hidden" id="projects-heading">Projects and case studies</h2>
      <div className="filter-list" role="group" aria-label="Filter projects">{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <p className="filter-status" aria-live="polite">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
      <div className="project-grid">{shown.map((project) => <ProjectCard key={project.id} project={project} base={base} />)}</div>
    </section>
    <ContactBanner base={base} />
  </>;
}

function ProjectPage({ project, base }: { project: Project; base: string }) {
  const relatedLinks: Record<string, { path: string; label: string }[]> = {
    demonklin: [{ path: websiteDevelopmentPath, label: 'Explore website development' }, { path: 'divisions/game-studios/', label: 'Explore CHANSO Game Studios' }],
    darkside: [{ path: 'divisions/publications/', label: 'Explore CHANSO Publications' }],
    'wild-pact': [{ path: 'divisions/game-studios/', label: 'Explore CHANSO Game Studios' }],
    'web-development': [{ path: 'work/demonklin/', label: 'See the DemonKlin website case study' }, { path: websiteDevelopmentPath, label: 'Explore website development' }],
    'digital-marketing': [{ path: 'divisions/digital/', label: 'Explore digital and social media marketing' }],
    'ai-exploration': [{ path: 'divisions/ai-labs/', label: 'Explore CHANSO AI Labs' }],
  };
  return <>
    <PageIntro label={project.categories.join(' · ')} title={project.title}>{project.summary}</PageIntro>
    <div className="wrap content-section">
      <div className={`detail-grid tone-${project.tone}`}>
        <figure className={`case-cover case-${project.id}`}>
          {project.cover ? <><ProjectImage visual={project.cover} base={base} eager /><figcaption>{project.cover.caption}</figcaption></> : <><AbstractArt /><figcaption>Abstract CHANSO brand artwork</figcaption></>}
        </figure>
        <section className="panel detail-panel">
          <h2>Project overview</h2><p>{project.description}</p>
          <dl className="stacked-definitions">
            <div><dt>Status</dt><dd>{project.status}</dd></div>
            {project.creator && <div><dt>Creator</dt><dd>{project.creator}</dd></div>}
            {project.technologies && <div><dt>Technologies</dt><dd>{project.technologies.join(' · ')}</dd></div>}
            {project.book && <div><dt>Format</dt><dd>{project.book.format}</dd></div>}
          </dl>
          {(project.website || project.repository || project.purchase) && <div className="button-row">
            {project.website && <a className="button button-primary" href={project.website}>Visit live website</a>}
            {project.repository && <a className="button button-secondary" href={project.repository}>GitHub repository</a>}
            {project.purchase && <a className="button button-primary" href={project.purchase}>Find on Kindle</a>}
          </div>}
          {relatedLinks[project.id] && <div className="button-row">{relatedLinks[project.id].map((link) => <a key={link.path} className="text-link" href={base + link.path}>{link.label}</a>)}</div>}
        </section>
      </div>
      {(project.objectives.length > 0 || project.deliverables) && <div className="two-col ancillary">
        {project.objectives.length > 0 && <section className="panel"><h2>Objectives</h2><ul className="detail-list">{project.objectives.map((item) => <li key={item}>{item}</li>)}</ul></section>}
        {project.deliverables && <section className="panel"><h2>Deliverables</h2><ul className="detail-list">{project.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      </div>}
      {project.gallery && <section className="gallery ancillary"><Heading title="Project gallery" /><div className="two-col">
        {project.gallery.map((visual) => <figure key={visual.file}><ProjectImage visual={visual} base={base} /><figcaption>{visual.caption}</figcaption></figure>)}
      </div></section>}
      {project.book && <div className="two-col ancillary">
        <section className="panel"><h2>About the author</h2><p><strong>{project.book.author}</strong></p><p>{project.book.bio}</p></section>
        <section className="panel"><h2>Kindle availability</h2><p>{project.book.availability}</p><h3>Future adaptation</h3><p>{project.book.adaptation}</p></section>
      </div>}
    </div>
  </>;
}

function Research({ base }: { base: string }) {
  return <>
    <PageIntro label="Research & innovation" title="Exploration before implementation.">CHANSO investigates emerging technologies through prototypes, experiments and independent conceptual work.</PageIntro>
    <section className="wrap content-section" aria-label="Research areas">
      <div className="panel research-feature"><div><Eyebrow>CHANSO AI Labs</Eyebrow><h2>Applied AI and automation</h2><p>Our current focus is identifying specific workflows that would benefit from research into generative AI, data analysis and automation.</p><a className="text-link" href={base + 'work/ai-exploration/'}>Explore applied AI research</a></div><ResearchIllustration /></div>
      <div className="button-row ancillary"><a className="button button-secondary" href={base + 'ai/'}>CHANSO AI</a><a className="button button-secondary" href={base + 'computegrid/'}>CHANSO ComputeGrid</a></div>
      <div className="research-grid">{researchAreas.map(([title, description]) => <article className="panel" key={title}><FlaskConical className="panel-icon" size={24} aria-hidden="true" /><h2>{title}</h2><p>{description}</p></article>)}</div>
      <div className="panel ancillary"><h2>Conceptual research</h2><p>Philosophical hypotheses are speculative frameworks. Scientific findings require evidence, testing and independent review.</p></div>
    </section>
  </>;
}

const clientIcons = [Handshake, CodeXml, Sparkles];

function Clients({ base }: { base: string }) {
  return <>
    <PageIntro label="Working together" title="Clients & collaborations">CHANSO works across business software, digital marketing, independent games and original publishing.</PageIntro>
    <div className="wrap content-section">
      <div className="three-col">{clientGroups.map((group, index) => {
        const Icon = clientIcons[index];
        const entries = clients.filter((client) => client.group === group.id);
        return <section className="panel" key={group.id}>
          <Icon className="panel-icon" size={27} strokeWidth={1.6} aria-hidden="true" /><h2>{group.title}</h2><p>{group.description}</p>
          {'href' in group && <a className="text-link" href={base + group.href}>{group.id === 'completed' ? 'View the portfolio' : 'Discuss a collaboration'}</a>}
          {entries.map((client) => <ClientCard key={client.name} client={client} base={base} />)}
        </section>;
      })}</div>
      <section className="ancillary"><Heading title="Ways to work with us" />
        <div className="three-col">{[
          { Icon: Radio, title: 'Brand & campaign creative', description: 'Promotional design, social content and campaign planning.' },
          { Icon: Gamepad2, title: 'Independent games', description: 'Prototype development, world-building and interactive storytelling.' },
          { Icon: BookOpen, title: 'Publishing partnerships', description: 'Original fiction, digital editions and adaptation discussions.' },
        ].map(({ Icon, title, description }) => <article className="panel" key={title}><Icon className="panel-icon" size={24} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
    </div>
    <ContactBanner base={base} />
  </>;
}

function About({ base }: { base: string }) {
  return <>
    <PageIntro label="About us" title="Technology with a creative practice.">CHANSO is an emerging Indian enterprise building digital products and developing original creative work from Nagpur.</PageIntro>
    <div className="wrap content-section">
      <section className="panel about-profile">
        <div><Eyebrow>Our story</Eyebrow><h2>Independent by design.</h2><p>Led by {company.proprietor}, CHANSO is a sole proprietorship working across software, digital marketing, artificial intelligence, game development and publishing. Its divisions cover services for businesses, original games and fiction, and desktop software products.</p><a className="text-link" href={base + regionalServicesPath}>See how we work across Vidarbha</a></div>
        <ChansoLogo base={base} width={180} alt="CHANSO Dragon C logo" />
      </section>
      <div className="two-col ancillary"><section className="panel"><h2>Vision</h2><p>{company.vision}</p></section><section className="panel"><h2>Mission</h2><p>{company.mission}</p></section></div>
      <section className="panel ancillary"><h2>Core values</h2><ul className="detail-list detail-columns">{company.values.map((value) => <li key={value}>{value}</li>)}</ul></section>
      <section className="panel ancillary"><h2>Enterprise timeline</h2>
        <ol className="timeline"><li><time dateTime="2026-11-11">{company.established}</time><p>CHANSO established in Nagpur, Maharashtra.</p></li><li><time dateTime="2026-11-19">{company.registered}</time><p>Udyam registration as a micro enterprise.</p></li></ol>
        <a className="text-link" href={base + 'enterprise/'}>View enterprise credentials</a>
      </section>
    </div>
  </>;
}

function Credentials() {
  const fields = [
    ['Registered enterprise', company.legalName], ['Udyam registration number', company.registration],
    ['Enterprise classification', company.classification], ['Udyam registration date', company.registered],
    ['Organisation type', company.organisation], ['Major business activity', company.activity],
    ['Headquarters', company.location],
  ];
  return <>
    <PageIntro label="Company information" title="Enterprise Credentials">Public registration information for CHANSO, a micro enterprise operating in Nagpur, Maharashtra.</PageIntro>
    <div className="wrap content-section">
      <section className="panel detail-panel">
        <BadgeCheck className="panel-icon" size={28} aria-hidden="true" /><h2>Udyam registration</h2>
        <dl className="stacked-definitions definition-grid">{fields.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        <p>Use the official Udyam portal to independently verify this registration.</p>
        <a className="button button-secondary" href={company.udyamUrl}>Official Udyam portal</a>
      </section>
      <section className="panel detail-panel ancillary">
        <h2>Registered NIC activities</h2>
        <table className="nic-table"><thead><tr><th scope="col">NIC code</th><th scope="col">Activity</th></tr></thead>
          <tbody>{nicActivities.map(([code, activity]) => <tr key={code}><th scope="row">{code}</th><td>{activity}</td></tr>)}</tbody>
        </table>
      </section>
    </div>
  </>;
}

function enquiryService(search: string) {
  const serviceId = new URLSearchParams(search).get('service');
  return serviceId === captioncraft.supportKey ? captioncraft.supportLabel : divisions.find((division) => division.id === serviceId)?.name;
}

function Contact({ base, search }: { base: string; search: string }) {
  const [service, setService] = useState(() => enquiryService(search));
  useEffect(() => {
    const selected = enquiryService(window.location.search);
    if (selected) requestAnimationFrame(() => setService(selected));
  }, []);

  return <>
    {service === captioncraft.supportLabel
      ? <PageIntro label="CHANSO Assistant" title="Contact CaptionCraft support">Include your version, Windows version and the steps that led to the issue.</PageIntro>
      : <PageIntro label="Business enquiries" title="Start a project.">Tell us what you’re working on, the kind of support you need and what you’d like to achieve.</PageIntro>}
    <div className="wrap content-section contact-layout">
      <EnquiryForm key={service} defaultService={service} />
      <aside className="panel contact-sidebar" aria-label="Business information">
        <MapPin className="panel-icon" size={28} aria-hidden="true" /><h2>Based in Nagpur</h2><p>{company.location}. <a className="text-link inline-link" href={base + regionalServicesPath}>Available for remote work across Vidarbha.</a></p>
        {(contact.email || contact.whatsapp || contact.links.length > 0) && <div className="contact-links">
          {contact.email && <a href={`mailto:${contact.email}`}><Mail size={18} aria-hidden="true" />Email CHANSO</a>}
          {contact.whatsapp && <a href={`https://wa.me/${contact.whatsapp}`}><MessageCircle size={18} aria-hidden="true" />WhatsApp Business</a>}
          {contact.links.map((link) => <a key={link.url} href={link.url}>{link.label === 'GitHub' && <Github size={18} aria-hidden="true" />}{link.label}</a>)}
        </div>}
      </aside>
    </div>
  </>;
}

export default function App({ pathname, base, search = '' }: { pathname: string; base: string; search?: string }) {
  const route = getRoute(pathname, base);
  useEffect(() => { document.title = pageTitle(route); }, [route]);
  let content;

  switch (route.kind) {
    case 'home': content = <Home base={base} />; break;
    case 'divisions': content = <Divisions base={base} />; break;
    case 'website-development': content = <WebsiteDevelopment base={base} />; break;
    case 'regional-services': content = <RegionalServices base={base} />; break;
    case 'software': content = <Software base={base} />; break;
    case 'captioncraft': content = <CaptionCraft base={base} />; break;
    case 'division': {
      const division = divisions.find((item) => route.path === `divisions/${item.id}/`)!;
      content = <DivisionPage division={division} base={base} />;
      break;
    }
    case 'work': content = <Work base={base} />; break;
    case 'project': {
      const project = projects.find((item) => route.path === `work/${item.id}/`)!;
      content = <ProjectPage project={project} base={base} />;
      break;
    }
    case 'research': content = <Research base={base} />; break;
    case 'ai': content = <ChansoAI base={base} />; break;
    case 'computegrid': content = <ComputeGrid base={base} />; break;
    case 'admin': content = <AdminEntry base={base} computegrid={route.path === 'admin/computegrid/'} />; break;
    case 'clients': content = <Clients base={base} />; break;
    case 'about': content = <About base={base} />; break;
    case 'credentials': content = <Credentials />; break;
    case 'contact': content = <Contact base={base} search={search} />; break;
    case 'missing': content = <><PageIntro label="404" title="Page unavailable">The requested page may have moved.</PageIntro><div className="wrap content-section"><a className="button button-primary" href={base}>Return home</a></div></>; break;
  }

  return <><Header base={base} path={route.path} /><main id="main" tabIndex={-1}>
    {route.kind !== 'home' && route.kind !== 'missing' && <nav className="wrap breadcrumbs" aria-label="Breadcrumb">
      <ol>{breadcrumbsFor(route).map((crumb) => <li key={crumb.path}>{crumb === route
        ? <span aria-current="page">{crumb.name}</span>
        : <a className="text-link" href={base + crumb.path}>{crumb.name}</a>}</li>)}</ol>
    </nav>}
    {content}
  </main><Footer base={base} /></>;
}
