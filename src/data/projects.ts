export const categories = [
  'All Projects', 'Web Development', 'Digital Marketing', 'Gaming',
  'Artificial Intelligence', 'Books and Literature', 'Research and Innovation',
] as const;
export type Category = Exclude<(typeof categories)[number], 'All Projects'>;

export type Visual = {
  file: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  title: string;
  cardTitle?: string;
  categories: Category[];
  summary: string;
  description: string;
  status: string;
  tone: string;
  creator?: string;
  technologies?: string[];
  objectives: string[];
  deliverables?: string[];
  cover?: Visual;
  gallery?: Visual[];
  website?: string;
  repository?: string;
  purchase?: string;
  indexable?: false;
  book?: { format: string; author: string; bio: string; availability: string; adaptation: string };
};

export const projects: Project[] = [
  {
    id: 'demonklin', title: 'DemonKlin', categories: ['Gaming', 'Web Development'],
    summary: 'An original dark fantasy MMORPG concept and its dedicated portfolio website.',
    description: 'DemonKlin is an original dark fantasy MMORPG concept by Anup Meshram. Its responsive website gives readers a way to explore the setting, class identities and a proposed PC-first prototype. The live site and source repository show how a dedicated project website can present a creative concept at the pre-production stage.',
    status: 'Concept / pre-production', tone: 'ember', creator: 'Anup Meshram',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    website: 'https://meanup88.github.io/demonklin-game-portfolio/',
    repository: 'https://github.com/meanup88/demonklin-game-portfolio',
    objectives: ['Present the fantasy world and class identities', 'Communicate the feasibility scope for a first playable PC prototype'],
    deliverables: ['Responsive concept portfolio website', 'World and character presentation', 'Prototype roadmap'],
    cover: { file: 'projects/demonklin.webp', alt: 'DemonKlin title with a dark fantasy figure and embers', caption: 'DemonKlin title concept art', width: 1100, height: 619 },
    gallery: [
      { file: 'projects/demonklin-website.webp', alt: 'Published DemonKlin website with the title, navigation and prototype information', caption: 'Screenshot of the live DemonKlin portfolio website', width: 1260, height: 720 },
      { file: 'projects/demonklin-world.webp', alt: 'Dark fantasy landscape from the DemonKlin world concept', caption: 'Environment concept art', width: 1040, height: 585 },
    ],
  },
  {
    id: 'darkside', title: 'DARKSIDE – Volume 1: The College Circuit', cardTitle: 'DARKSIDE',
    categories: ['Books and Literature'],
    summary: 'An original campus novel about ambition, loyalty and the cost of getting ahead.',
    description: 'Yuvan Shastri sets out to surpass one of the most powerful men in the country. At Chauhan International College, that ambition pulls him into a network of competing loyalties, dangerous alliances and a secret agreement that could change where he stands.',
    status: 'Kindle edition', tone: 'gold', creator: 'Anup Arun Meshram',
    objectives: ['Introduce the characters and setting of the DARKSIDE series', 'Develop an original fictional universe across multiple volumes'],
    deliverables: ['Volume 1 manuscript', 'Kindle edition cover'],
    cover: { file: 'books/darkside.webp', alt: 'Cover of DARKSIDE Volume 1: The College Circuit', caption: 'Kindle edition cover', width: 600, height: 960 },
    book: {
      format: 'Amazon Kindle eBook',
      author: 'Anup (Anoop) Meshram',
      bio: 'Anup Arun Meshram is a Nagpur-based writer and the proprietor of CHANSO. His creative work spans original fiction and interactive storytelling.',
      availability: 'The edition was prepared for Amazon Kindle. A public purchase listing is pending verification.',
      adaptation: 'Screen adaptation is a creative concept for future development.',
    },
  },
  {
    id: 'wild-pact', title: 'Wild Pact', categories: ['Gaming', 'Research and Innovation'],
    summary: 'A playable 3D prototype where four animals use different abilities to navigate the savanna.',
    description: 'Wild Pact tests an animal-switching system built around a lion, an eagle, a cheetah and a snake. Each animal changes how players move through the environment and avoid hunters. The opening mission is playable in the project, and the ten-mission campaign is mapped out.',
    status: 'Playable prototype', tone: 'green', creator: 'CHANSO Game Studios',
    technologies: ['Godot 4', 'GDScript', 'Procedural 3D'],
    objectives: ['Test animal switching, movement and stealth', 'Build a playable opening mission and outline the campaign'],
    deliverables: ['Playable first mission', 'Four animal ability sets', 'Ten-mission campaign map'],
    cover: { file: 'projects/wild-pact.webp', alt: 'Wild Pact level one prototype preview', caption: 'Level one prototype preview', width: 1000, height: 562 },
  },
  {
    id: 'loop-shift', title: 'Loop//Shift', categories: ['Gaming'],
    summary: 'An independent creative project in the CHANSO portfolio.',
    description: 'Loop//Shift is an independent creative project. Its design brief and development milestones are under review.',
    status: 'Details in review', tone: 'violet', indexable: false,
    objectives: [],
  },
  {
    id: 'web-development', title: 'Website Development Portfolio', categories: ['Web Development'],
    summary: 'Responsive websites, web applications and digital presentation.',
    description: 'CHANSO Technologies works on web experiences with clear information architecture, practical interfaces and maintainable code. DemonKlin is a documented example of a responsive website for presenting a creative project.',
    status: 'Work showcase', tone: 'cyan',
    objectives: ['Present business or creative information clearly', 'Support mobile and desktop visitors'],
  },
  {
    id: 'digital-marketing', title: 'Social Media Marketing Portfolio', categories: ['Digital Marketing'],
    summary: 'Campaign creative, digital advertising and brand identity across automotive and financial services.',
    description: 'CHANSO Digital’s portfolio areas include automotive promotions, financial services marketing, business branding and social content. Featured formats range from promotional graphics and digital advertisements to logos and ongoing content management.',
    status: 'Practice showcase', tone: 'pink',
    objectives: ['Develop campaign creative around a specific offer or message', 'Keep visual identity consistent across channels'],
    deliverables: ['Social media creatives', 'Promotional campaign assets', 'Digital advertisements', 'Logo and branding work', 'Content management'],
  },
  {
    id: 'ai-exploration', title: 'Applied AI Exploration', categories: ['Artificial Intelligence', 'Research and Innovation'],
    summary: 'Research into AI-assisted workflows, machine learning and automation.',
    description: 'CHANSO AI Labs explores how teams might use generative AI, data analysis and automation for defined business tasks. This portfolio entry describes areas of investigation and proposed experiments.',
    status: 'Research focus', tone: 'teal',
    objectives: ['Identify bounded automation tasks', 'Explore evaluation criteria for AI-assisted workflows'],
  },
];
