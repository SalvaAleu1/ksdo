// Single source of truth for KSDO website content.
// Source: KSDO Organizational Profile 2025–2026.
// To update donation details, edit `donation` below. To add or change projects, edit `projects`.

export const org = {
  name: 'Knowledge Spear Development Organization',
  short: 'KSDO',
  motto: 'Knowledge is Freedom',
  established: 'December 2023',
  registration: 'Registered with the Relief and Rehabilitation Commission (RRC) as a National Non-Governmental Organization under Chapter 3, Section 10 of the NGOs Act 2016, Republic of South Sudan. Reg. No. 5219.',
  address: 'Agoth-Chithiik Building, Hai Referendum, Juba, South Sudan',
  phones: ['+211 921 300937', '+211 925 252174'],
  email: 'info@ksdoss.org',
  website: 'www.ksdoss.org',
  siteUrl: 'https://ksdoss.org',
  logo: '/logo.jpg',
  vision: 'Aspiring to accelerate the number of beneficiaries with optimum outcomes regarding their literacy potentials in continuity.',
  mission: 'To sponsor the best performing students for secondary and higher studies while mobilizing, enlisting and developing graduates who are promising future leaders to serve as teachers for schools of low-income communities in the country and to establish educational facilities.',
};

export const contacts = [
  { name: 'John Tier Bak', role: 'Executive Director', tel: '+211 921 300937', email: 'info@ksdoss.org' },
  { name: 'Marko Yak Manut', role: 'HR and Admin Officer', tel: '+211 924 223522', email: 'tierbak@ksdoss.org' },
  { name: 'Deng Akech Deng', role: 'Project Manager', tel: '+211 925 252174', email: 'info@ksdoss.org' },
];

// Donation settings. Fill in the bank details (or an external donation link) and they appear on /donate.
// Anything left empty is shown as "To be confirmed" and the page directs people to contact KSDO.
export const donation = {
  externalUrl: '', // e.g. 'https://www.paypal.com/...' or a donation platform link. Leave '' to hide the button.
  externalLabel: 'Donate online',
  bank: {
    accountName: '',
    bankName: '',
    accountNumber: '',
    branch: '',
    swiftCode: '',
    currency: '',
    reference: 'Please include your name and “KSDO donation” as the payment reference.',
  },
  note: 'Every contribution supports scholarships, learning materials and community programmes. KSDO will confirm receipt of donations on request.',
};

// Team: names, titles and roles exactly as stated in the organizational profile.
export type Person = { name: string; role: string; photo: string; bio: string; phone?: string; email?: string };

export const team: Person[] = [
  { name: 'John Tier Bak', role: 'Executive Director', photo: '/team/john-tier-bak.jpg', bio: 'Leads KSDO’s strategic direction, institutional leadership and overall programme delivery, and heads the Secretariat.', phone: '+211 921 300937', email: 'tierbak@ksdoss.org' },
  { name: 'Deng Akech Deng', role: 'Project Manager', photo: '/team/deng-akech-deng.jpg', bio: 'Leads day-to-day project delivery, including workplans, timelines, implementation teams, risk management, partner coordination, monitoring and project reporting.', phone: '+211 925 252174', email: 'dengthonpiny@gmail.com' },
  { name: 'Salva Aleu Wol Aleu', role: 'Program Coordinator', photo: '/IMG_7967.JPG', bio: 'Coordinates programme design and alignment across KSDO’s thematic areas, supports programme quality and integration, and ensures education, youth and community development priorities are reflected in programme plans.', phone: '+211922507799', email: 'programs@ksdoss.org' },
  { name: 'Apiny Ruop Deng', role: 'Finance Manager', photo: '/team/apiny-ruop-deng.jpg', bio: 'Oversees financial management, planning and accountability, so that resources are used responsibly.' },
  { name: 'Marko Yak Manut', role: 'HR and Admin Officer', photo: '/team/marko-yak-manut.jpg', bio: 'Leads human resources and administration, supporting staff, volunteers and the Secretariat’s records.', phone: '+211924223522', email: 'markoyakmanut@gmail.com' },
  { name: 'Dr. Madut Ngot Aniin', role: 'Health Coordinator', photo: '/team/madut-ngot-aniin.jpg', bio: 'Coordinates KSDO’s health work, including health supplies for rural health facilities and mental and reproductive health support.' },
  { name: 'Simon Majok', role: 'Agriculture Coordinator', photo: '/team/simon-majok.jpg', bio: 'Coordinates agriculture and food security work, promoting modern farming methods and livelihood support for women and youth.' },
  { name: 'Eng. Monica Adut', role: 'Field Assistant', photo: '/team/monica-adut.jpg', bio: 'Supports KSDO’s field activities and engagement with communities, students and partner schools.' },
  { name: 'Kuel Ajang Kuel', role: 'Finance Assistant', photo: '/team/kuel-ajang-kuel.jpg', bio: 'Supports the finance team with day-to-day financial administration and record-keeping.' },
];

// Organogram exactly as drawn in the organizational profile.
export const orgChart = {
  board: { role: 'Board of Trustees', note: 'Three-member governing body: overall leadership, policy and vision' },
  auditor: { role: 'Independent Auditor', note: 'Independent oversight' },
  executive: { role: 'Executive Director', holder: 'John Tier Bak', note: 'Leads the Secretariat and programme delivery' },
  coordinators: [
    { role: 'Project Manager', holder: 'Deng Akech Deng' },
    { role: 'Program Coordinator', holder: 'Salva Aleu Wol Aleu' },
    { role: 'Finance Manager', holder: 'Apiny Ruop Deng' },
  ],
  departments: [
    { role: 'HR & Admin Officer', holder: 'Marko Yak Manut', sub: ['Support Staff'] },
    { role: 'Education Coordinator', sub: ['Teachers', 'Assistants'] },
    { role: 'Research & Endowment Officer', sub: [] },
    { role: 'Health Coordinator', holder: 'Dr. Madut Ngot Aniin', sub: [] },
    { role: 'Agriculture Coordinator', holder: 'Simon Majok', sub: [] },
    { role: 'Finance Officer', sub: ['Logistics & Procurement Assistant'] },
  ],
  volunteers: 'Volunteers',
};

export type Project = {
  title: string;
  funding: string;
  status: 'Active' | 'Passive' | 'New';
  description: string;
  images: { src: string; caption: string }[];
};

// Projects from the "Current Projects" table in the organizational profile.
// Descriptions are kept to what the profile states. Edit or add entries here.
export const projects: Project[] = [
  {
    title: 'Sponsorships for high school, vocational and university students',
    funding: 'Member contributions',
    status: 'Active',
    description: 'Merit- and need-based scholarships for students from impoverished backgrounds, orphans and students with disabilities. KSDO aims to offer 20–25 scholarships each year.',
    images: [
      { src: '/projects/scholars-hope-secondary.jpg', caption: 'KSDO scholars at Hope Secondary School, Lietnhom' },
      { src: '/projects/scholars-thiik-mangar.jpg', caption: 'KSDO scholars at Thiik Mangar Secondary School' },
      { src: '/projects/scholars-marol-academy.jpg', caption: 'KSDO scholars at Marol Academy' },
      { src: '/projects/scholars-mayom-biong-2.jpg', caption: 'KSDO scholars at Mayom Biong Secondary School' },
    ],
  },
  {
    title: 'Distribution of learning materials to primary school pupils',
    funding: 'Member contributions',
    status: 'Active',
    description: 'Providing learning materials so that primary pupils can keep learning, especially in low-income communities.',
    images: [{ src: '/projects/scholars-thiik-mangar-3.jpg', caption: 'Pupils in class' }],
  },
  {
    title: 'Teacher support to primary and secondary schools in rural areas',
    funding: 'Member contributions',
    status: 'Active',
    description: 'Supporting teachers and schools in rural areas through recruitment, capacity building and professional development.',
    images: [{ src: '/projects/scholars-thiik-mangar-4.jpg', caption: 'School engagement in rural communities' }],
  },
  {
    title: 'Agricultural materials supply to women and youth in rural areas',
    funding: 'Member and donor contributions',
    status: 'Passive',
    description: 'Supplying agricultural materials to women and youth to support food production and livelihoods.',
    images: [{ src: '/projects/food-security.jpg', caption: 'Food security and livelihoods' }],
  },
  {
    title: 'Medical supply to PHCCs and PHCUs in rural areas',
    funding: 'Member and donor contributions',
    status: 'Passive',
    description: 'Supplying medical materials to Primary Health Care Centres (PHCCs) and Primary Health Care Units (PHCUs) in rural areas.',
    images: [{ src: '/projects/health-services.jpg', caption: 'Health services in rural communities' }],
  },
  {
    title: 'FFA',
    funding: 'Member and donor contributions',
    status: 'Passive',
    description: 'Food security and community support activities.',
    images: [{ src: '/projects/food-security.jpg', caption: 'Community food security' }],
  },
];

export const programmes = [
  { title: 'Education & Scholarships', href: '/programmes/education' },
  { title: 'Teacher Development', href: '/programmes/teacher-development' },
  { title: 'Women’s Economic Empowerment', href: '/programmes/women-empowerment' },
  { title: 'Youth & Vocational Skills', href: '/programmes/youth-empowerment' },
  { title: 'Child Protection & Inclusion', href: '/programmes/child-protection' },
  { title: 'Community Development', href: '/programmes/community-development' },
];

export const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Programmes', '/programmes'],
  ['Projects', '/projects'],
  ['Scholarships', '/scholarships'],
  ['Our Team', '/team'],
  ['Contact', '/contact'],
] as const;

export const slugify = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
