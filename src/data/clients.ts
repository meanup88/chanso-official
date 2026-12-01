export const clientGroups = [
  {
    id: 'current',
    title: 'Current clients',
    description: 'CHANSO works with businesses on web applications, digital presence and ongoing content.',
  },
  {
    id: 'completed',
    title: 'Completed engagements',
    description: 'Explore website delivery and campaign formats in the work portfolio.',
    href: 'work/',
  },
  {
    id: 'creative',
    title: 'Creative collaborations',
    description: 'We welcome conversations with independent creators, development partners and publishers.',
    href: 'contact/',
  },
] as const;

export type Client = {
  name: string;
  group: (typeof clientGroups)[number]['id'];
  summary: string;
  deliverables: string[];
  logo?: { file: string; alt: string };
  website?: string;
};

// Add entries here once the named engagement and its publication rights are confirmed.
export const clients: Client[] = [];
