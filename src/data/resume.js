// -----------------------------------------------------------------------------
// Facts on this page come from Tejendra_Resume.pdf, plus the live sites and
// GitHub repositories listed under the projects below.
// Anything the resume does not state is marked TODO. Do not replace a TODO with
// a guess.
// -----------------------------------------------------------------------------

export const profile = {
  name: 'Tejendra Jadon',
  role: 'Full Stack Developer',
  focus: 'MERN',
  // TODO: the resume never states a location. Jaipur is inferred from both
  // employers and the university — correct it if that is wrong.
  location: 'India',
  email: 'tejendrathakur061@gmail.com',
  phone: '+91 8000478219',
  phoneHref: 'tel:+918000478219',
  resumeFile: '/resume.pdf',
  headline:
    'MERN stack developer building full-stack web apps with MongoDB, Express.js, React.js and Node.js. From pixel to database, end to end.',
  // Two beats of one line, styled separately in the hero.
  tagline: ['Interfaces that stay clean.', 'APIs that hold up.'],
  availability: 'Immediate joiner',
  experienceYears: '6 months – 1 year',
  focusAreas: 'Full stack development',
  roles: ['MERN stack', 'Full stack', 'Backend', 'Frontend'],
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  paragraphs: [
    "I'm a full-stack MERN developer, currently interning at Vidhema Technologies in Jaipur. My work spans the interface and the API: React and Tailwind on the front, Node, Express and MongoDB behind it.",
    'I trained as a MERN stack developer at AU Future Skill Academy, building responsive apps and REST APIs end to end. I focus on readable code, layouts that hold up on phones, and auth and data flows that stay reliable in production.',
    'On the backend I work with JWT, Google authentication, HttpOnly cookies and role-based access control. I integrate Cloudinary, Multer and Nodemailer, and deploy frontends on Vercel and backends on Render.',
  ],
  softSkills: [
    'Effective communication',
    'Team collaboration',
    'Quick learner',
    'Strong time management',
    'Problem solving',
  ],
}

export const quickFacts = [
  { label: 'Location', value: profile.location },
  { label: 'Experience', value: profile.experienceYears },
  { label: 'Availability', value: profile.availability },
  { label: 'Focus', value: profile.focusAreas },
]

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'code',
    items: [
      { name: 'JavaScript (ES6+)', icon: 'javascript' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'frontend',
    items: [
      { name: 'React.js', icon: 'react' },
      { name: 'Redux Toolkit', icon: 'redux' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Responsive web design', icon: 'responsive' },
    ],
  },
  {
    title: 'Backend & data',
    icon: 'backend',
    items: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'RESTful APIs', icon: 'rest' },
      { name: 'JWT authentication', icon: 'jwt' },
      { name: 'OAuth 2.0', icon: 'oauth' },
      { name: 'HttpOnly cookies', icon: 'cookie' },
      { name: 'Role-based access control', icon: 'rbac' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Mongoose', icon: 'mongoose' },
      { name: 'NoSQL', icon: 'nosql' },
    ],
  },
  {
    title: 'Tools & workflow',
    icon: 'tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
      { name: 'Cloudinary', icon: 'cloudinary' },
      { name: 'Multer', icon: 'upload' },
      { name: 'Nodemailer', icon: 'mail' },
      { name: 'ChatGPT', icon: 'chatgpt' },
      { name: 'Claude', icon: 'claude' },
      { name: 'Gemini', icon: 'gemini' },
    ],
  },
]

export const experience = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Vidhema Technologies',
    location: 'Jaipur',
    period: 'Sep 2026 – Present',
    start: '2026-09',
    current: true,
    bullets: [
      'Contributing to full-stack web development using the MERN stack (MongoDB, Express.js, React.js and Node.js).',
      'Working on the development of PowerFit India, a company fitness website.',
      'Developing responsive and reusable user interfaces using React.js and Tailwind CSS.',
      'Contributing to backend development, RESTful API integration and MongoDB database operations using Node.js, Express.js and MongoDB.',
    ],
  },
  {
    role: 'MERN Stack Developer Trainee',
    company: 'AU Future Skill Academy',
    location: 'Jaipur',
    period: 'Apr 2026 – Jul 2026',
    start: '2026-04',
    current: false,
    bullets: [
      'Completed three-month practical training in MongoDB, Express.js, React.js and Node.js (MERN stack).',
      'Practiced developing responsive web applications and RESTful APIs.',
      'Gained practical knowledge of frontend–backend integration and MongoDB database management.',
    ],
  },
  {
    role: 'React Developer Intern',
    company: 'Celebal Technologies',
    location: 'Jaipur (Remote)',
    period: 'May 2025 – Jul 2025',
    start: '2025-05',
    current: false,
    bullets: [
      'Built responsive React components for the summer internship project.',
      'Connected the interface to REST APIs and handled loading and error states.',
      'Worked with the team on code reviews and bug fixes.',
    ],
  },
]

export const projects = [
  {
    slug: 'plotvista',
    title: 'PlotVista',
    badge: 'Real estate',
    summary:
      'A full-stack real-estate platform with buyer, seller and admin workflows. Property listings move through draft, pending review and active states with seller verification and admin approval, and users get secure sign-in plus multi-device session management. React and Vite on the front, Node, Express, MongoDB and Mongoose behind it.',
    image: '/images/plotvista.jpg',
    imageAlt: 'Interior of a listed luxury apartment from the PlotVista project',
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'OAuth 2.0',
      'Cloudinary',
      'Multer',
      'Nodemailer',
    ],
    links: [
      { label: 'Live demo', href: 'https://plot-vista.vercel.app', icon: 'external' },
      { label: 'GitHub', href: 'https://github.com/tejendrathakur061/PlotVista', icon: 'github' },
    ],
  },
  {
    slug: 'powerfit-india',
    title: 'PowerFit India',
    badge: 'Company project',
    summary:
      'A live fitness company site I work on at Vidhema Technologies: memberships, training programmes, gym setup and franchise enquiries. I build the React and Tailwind interfaces and the Node, Express and MongoDB APIs behind them.',
    image: '/images/powerfit-india.png',
    imageAlt: 'PowerFit India brand card from the live website',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    links: [
      { label: 'Live site', href: 'https://powerfitindia.com/', icon: 'external' },
    ],
  },
  {
    slug: 'devtinder',
    title: 'DevTinder',
    summary:
      'A developer networking app: find other developers, share a profile, and turn mutual interest into connections.',
    image: '/images/devtinder.jpg',
    imageAlt: 'Interface mockup of the DevTinder developer networking app',
    tech: ['React', 'Vite', 'Express', 'MongoDB', 'Mongoose'],
    links: [
      { label: 'GitHub', href: 'https://github.com/tejendrathakur061/DevTinder', icon: 'github' },
    ],
  },
  {
    slug: 'ecommerce-mern',
    title: 'E-Commerce Platform',
    summary:
      'A full-stack MERN store with JWT cookie authentication, role-based admin tools and a complete cart-to-order flow.',
    image: '/images/ecommerce-mern.jpg',
    imageAlt: 'Interface mockup of the MERN e-commerce storefront',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Context API', 'Tailwind CSS'],
    links: [
      { label: 'GitHub', href: 'https://github.com/tejendrathakur061/myStore-ecommerce', icon: 'github' },
    ],
  },
]

export const education = [
  {
    degree: 'Bachelor in Computer Application (BCA)',
    school: 'University of Rajasthan, Jaipur',
    period: '2023 – 2026',
  },
  {
    degree: 'Senior Secondary (12th)',
    school: 'Rajasthan Board of Secondary Education',
    period: '2022 – 2023',
  },
  {
    degree: 'High School (10th)',
    school: 'Rajasthan Board of Secondary Education',
    period: '2020 – 2021',
  },
]

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tejendra-jadon', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/tejendrathakur061', icon: 'github' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
]

export const contactLinks = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: 'mail',
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: profile.phoneHref,
    icon: 'phone',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/tejendra-jadon',
    href: 'https://www.linkedin.com/in/tejendra-jadon',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    value: 'github.com/tejendrathakur061',
    href: 'https://github.com/tejendrathakur061',
    icon: 'github',
  },
]
