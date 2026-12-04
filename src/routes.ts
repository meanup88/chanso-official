import { divisions } from './data/company';
import { captioncraft } from './data/captioncraft';
import { projects } from './data/projects';

type Route = {
  path: string;
  name: string;
  title?: string;
  description: string;
  kind: 'home' | 'divisions' | 'website-development' | 'regional-services' | 'software' | 'captioncraft' | 'work' | 'research' | 'ai' | 'computegrid' | 'admin' | 'clients' | 'about' | 'credentials' | 'contact' | 'division' | 'project' | 'missing';
  indexable?: false;
  service?: string;
};

export const websiteDevelopmentPath = 'divisions/technologies/web-development/';
export const regionalServicesPath = 'services/';
export const softwarePath = 'software/';
export const captioncraftPath = `${softwarePath}captioncraft/`;

const divisionMetadata: Record<(typeof divisions)[number]['id'], { title: string; service?: string }> = {
  technologies: { title: 'Software & Web App Development in Nagpur', service: 'Custom software and web application development' },
  digital: { title: 'Digital & Social Media Marketing in Nagpur', service: 'Digital and social media marketing' },
  'ai-labs': { title: 'AI, Machine Learning & Automation in Nagpur' },
  'game-studios': { title: 'Independent Game Studio in Maharashtra' },
  publications: { title: 'Books & Digital Publishing' },
};

export const routes: Route[] = [
  { path: '', kind: 'home', name: 'Home', title: 'Web Development & Digital Marketing in Nagpur', description: 'CHANSO Technology Group is an MSME-registered enterprise in Nagpur offering web development, AI/ML, digital marketing, gaming and publishing services across Vidarbha.' },
  { path: 'divisions/', kind: 'divisions', name: 'Divisions', description: 'Explore the five CHANSO divisions, from web development and digital marketing in Nagpur to AI research, independent games and publishing.' },
  { path: websiteDevelopmentPath, kind: 'website-development', name: 'Website development', title: 'Website Development in Nagpur', service: 'Website development', description: 'CHANSO builds responsive business and portfolio websites in Nagpur. Explore what goes into planning, building and maintaining a website for your organisation.' },
  { path: regionalServicesPath, kind: 'regional-services', name: 'Services in Vidarbha', title: 'Digital Services in Nagpur & Vidarbha', description: 'Explore website development, software and digital marketing for businesses across Vidarbha. CHANSO is based in Nagpur and collaborates remotely.' },
  { path: softwarePath, kind: 'software', name: 'Software', title: 'CHANSO Software – Desktop Products', description: 'Explore CHANSO Software, the CHANSO product division behind CaptionCraft desktop caption editing software for Windows.' },
  { path: captioncraftPath, kind: 'captioncraft', name: captioncraft.name, title: 'CaptionCraft – Desktop Caption Editor for Windows', description: captioncraft.description },
  { path: 'work/', kind: 'work', name: 'Portfolio', title: 'Portfolio & Case Studies', description: 'Browse CHANSO projects and practice showcases, including the DemonKlin concept website, the DARKSIDE digital edition and game prototypes.' },
  { path: 'research/', kind: 'research', name: 'Research & Innovation', description: 'Explore CHANSO’s research interests in artificial intelligence, machine learning, automation, game technology and conceptual research.' },
  { path: 'ai/', kind: 'ai', name: 'CHANSO AI', description: 'Explore the local-first CHANSO AI assistant for documents, research, verified calculations and project work.' },
  { path: 'computegrid/', kind: 'computegrid', name: 'CHANSO ComputeGrid', description: 'Read the verified ComputeGrid qualification results for CHANSO’s CPU-based neural training research.' },
  { path: 'admin/', kind: 'admin', name: 'CHANSO administration', description: 'CHANSO administration entry point.', indexable: false },
  { path: 'admin/computegrid/', kind: 'admin', name: 'ComputeGrid administration', description: 'ComputeGrid administration entry point.', indexable: false },
  { path: 'clients/', kind: 'clients', name: 'Clients & Collaborations', description: 'Discover the ways CHANSO works with businesses, independent creators and publishing partners.' },
  { path: 'about/', kind: 'about', name: 'About CHANSO', description: 'Meet the Nagpur enterprise bringing together technology, creative publishing, independent game development and entrepreneurship.' },
  { path: 'enterprise/', kind: 'credentials', name: 'Enterprise Credentials', description: 'View CHANSO’s public Udyam registration information and registered business activities in Maharashtra, India.' },
  { path: 'contact/', kind: 'contact', name: 'Contact', title: 'Contact Our Nagpur Team', description: 'Contact CHANSO Technology Group in Nagpur about website development, software, digital marketing or a creative collaboration. Enquire by email or WhatsApp.' },
  ...divisions.map((division): Route => ({
    path: `divisions/${division.id}/`, kind: 'division', name: `CHANSO ${division.name}`, description: division.summary, ...divisionMetadata[division.id],
  })),
  ...projects.map((project): Route => ({
    path: `work/${project.id}/`, kind: 'project', name: project.title, description: project.summary,
    indexable: project.indexable,
  })),
];

export const notFound: Route = {
  path: '404.html', kind: 'missing', name: 'Page unavailable',
  description: 'The requested page is unavailable. Return to CHANSO Technology Group.',
};

export function getRoute(pathname: string, base: string) {
  const relative = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  const path = relative.replace(/(?:^|\/)index\.html$/, '').replace(/\/?$/, relative ? '/' : '').replace(/^\/$/, '');
  return routes.find((route) => route.path === path) ?? notFound;
}

export function pageTitle(route: Route) {
  return `${route.title ?? route.name} | CHANSO`;
}

export function breadcrumbsFor(route: Route) {
  const crumbs = [route];
  const segments = route.path.split('/').filter(Boolean);
  while (segments.length > 0) {
    segments.pop();
    const parentPath = segments.length ? `${segments.join('/')}/` : '';
    const parent = routes.find((candidate) => candidate.path === parentPath);
    if (parent) crumbs.unshift(parent);
  }
  return crumbs;
}
