export const company = {
  name: 'CHANSO Technology Group',
  legalName: 'CHANSO',
  proprietor: 'Anup Arun Meshram',
  tagline: 'Build, Play, Sell and Innovate.',
  location: 'Nagpur, Maharashtra, India',
  established: '11 November 2026',
  registered: '19 November 2026',
  registration: 'UDYAM-MH-20-0383369',
  classification: 'Micro Enterprise',
  organisation: 'Sole Proprietorship',
  activity: 'Services',
  udyamUrl: 'https://udyamregistration.gov.in/',
  vision: 'To create an ecosystem where technology, creativity and innovation work together to build meaningful digital products, experiences and intellectual property.',
  mission: 'To deliver practical digital solutions, explore emerging technologies, develop original creative works and help businesses establish stronger digital identities.',
  values: ['Innovation', 'Creativity', 'Integrity', 'Quality', 'Continuous learning', 'Entrepreneurial thinking'],
  copyright: '© 2026 CHANSO Technology Group. All rights reserved.',
};

export const contact: {
  email?: string;
  whatsapp?: string;
  links: { label: string; url: string }[];
} = {
  email: 'meanup88@gmail.com',
  whatsapp: '919145060747',
  links: [
    { label: 'GitHub', url: 'https://github.com/meanup88' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/chanso-technology-group/home/' },
  ],
};

export const nicActivities = [
  ['62011', 'Custom computer programming'],
  ['62012', 'Web-page designing'],
  ['62013', 'Software support and maintenance'],
  ['58203', 'Publishing of computer games for all platforms'],
  ['58111', 'Book publishing'],
  ['58113', 'Audiobook publishing'],
];

export const divisions = [
  {
    id: 'technologies', name: 'Technologies', short: 'Web & software', tone: 'cyan',
    title: 'Web application development & software solutions',
    summary: 'Custom web applications and responsive sites that support real business workflows.',
    services: ['Custom web application development', 'Corporate websites', 'Responsive website development', 'Business management applications', 'Progressive web applications', 'Frontend and backend development', 'API integrations', 'Database solutions', 'Business process automation', 'Website maintenance and technical support'],
  },
  {
    id: 'digital', name: 'Digital', short: 'Marketing & branding', tone: 'pink',
    title: 'Social media marketing & creative branding',
    summary: 'Brand identity, social content and campaigns that give businesses a clear digital presence.',
    services: ['Social media account management', 'Facebook and Instagram marketing', 'Digital advertising', 'Campaign planning', 'Brand identity development', 'Logo design', 'Content strategy', 'Promotional creatives', 'Business profile optimization', 'Digital presence management', 'Marketing analytics'],
  },
  {
    id: 'ai-labs', name: 'AI Labs', short: 'AI & exploration', tone: 'teal',
    title: 'Artificial intelligence, machine learning & emerging technologies',
    summary: 'Exploratory work in machine learning, generative AI and intelligent automation.',
    services: ['AI-powered applications', 'Machine learning experimentation', 'Intelligent automation', 'Generative AI integrations', 'AI-assisted business solutions', 'Data analysis', 'AI agents', 'Emerging technology research', 'Experimental digital products'],
    exploratory: true,
  },
  {
    id: 'game-studios', name: 'Game Studios', short: 'Games & interactive media', tone: 'violet',
    title: 'Independent gaming & interactive entertainment',
    summary: 'Original game concepts, playable prototypes and worlds built around interactive storytelling.',
    services: ['Independent video game development', 'Game concepts and prototyping', 'Interactive storytelling', 'World-building', 'Character development', 'Game mechanics', 'Experimental gaming experiences', 'Original gaming intellectual property', 'Computer game publishing'],
  },
  {
    id: 'publications', name: 'Publications', short: 'Books & literature', tone: 'gold',
    title: 'Books, novels & creative literature',
    summary: 'Original fiction and digital publishing, with ideas for audio and screen adaptations.',
    services: ['Original novels', 'Fiction writing', 'Digital books', 'Kindle publishing', 'Audiobook publishing', 'Creative storytelling', 'Screen adaptation concepts', 'Original fictional universes', 'Philosophical and conceptual writing'],
  },
] as const;

export type Division = (typeof divisions)[number];

export const researchAreas = [
  ['Artificial intelligence', 'Explore where generative models and AI agents can support clearly defined tasks.'],
  ['Machine learning', 'Experiment with datasets and evaluation to understand how models behave before applying them.'],
  ['Experimental software', 'Prototype interfaces and tools to test whether an idea is useful in practice.'],
  ['Gaming technology', 'Explore gameplay systems, procedural environments and tools for interactive storytelling.'],
  ['Digital automation', 'Map manual processes and test ways to reduce repetitive work.'],
  ['Original conceptual research', 'Develop independent questions and frameworks across technology and creative practice.'],
  ['Philosophy and scientific hypotheses', 'Examine speculative ideas and identify where open questions could be tested.'],
] as const;
