import { company, divisions } from './data/company';
import { projects } from './data/projects';

type Route = {
  path: string;
  name: string;
  description: string;
  kind: 'home' | 'divisions' | 'work' | 'research' | 'clients' | 'about' | 'credentials' | 'contact' | 'division' | 'project' | 'missing';
};

export const routes: Route[] = [
  { path: '', kind: 'home', name: company.name, description: 'An independent technology and creative enterprise in Nagpur, India. Web development, digital marketing, AI research, gaming and publishing.' },
  { path: 'divisions/', kind: 'divisions', name: 'Divisions', description: 'Explore the five CHANSO divisions, from web development and digital marketing in Nagpur to AI research, independent games and publishing.' },
  { path: 'work/', kind: 'work', name: 'Portfolio', description: 'Browse CHANSO projects in web development, digital marketing, independent games, AI research and original fiction.' },
  { path: 'research/', kind: 'research', name: 'Research & Innovation', description: 'Explore CHANSO’s research interests in artificial intelligence, machine learning, automation, game technology and conceptual research.' },
  { path: 'clients/', kind: 'clients', name: 'Clients & Collaborations', description: 'Discover the ways CHANSO works with businesses, independent creators and publishing partners.' },
  { path: 'about/', kind: 'about', name: 'About CHANSO', description: 'Meet the Nagpur enterprise bringing together technology, creative publishing, independent game development and entrepreneurship.' },
  { path: 'enterprise/', kind: 'credentials', name: 'Enterprise Credentials', description: 'View CHANSO’s public Udyam registration information and registered business activities in Maharashtra, India.' },
  { path: 'contact/', kind: 'contact', name: 'Contact', description: 'Prepare a business enquiry for CHANSO Technology Group in Nagpur, Maharashtra, India.' },
  ...divisions.map((division): Route => ({
    path: `divisions/${division.id}/`, kind: 'division', name: `CHANSO ${division.name}`, description: division.summary,
  })),
  ...projects.map((project): Route => ({
    path: `work/${project.id}/`, kind: 'project', name: project.title, description: project.summary,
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
  return route.kind === 'home' ? `${company.name} | ${company.tagline}` : `${route.name} | ${company.name}`;
}
