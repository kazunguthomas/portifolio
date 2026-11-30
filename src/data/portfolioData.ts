import awsCloudImage from '../assets/images/showcase_aws_cloud_1794822706262.jpg';
import backgroundImage from '../assets/images/background.jpeg';
import brandDesignImage from '../assets/images/showcase_brand_design_1794822708870.jpg';
import fullstackImage from '../assets/images/showcase_fullstack_mern_1794822705637.jpg';
import bootcampImage from '../assets/images/showcase_bootcamp_mentorship_1794822707102.jpg';
import portraitImage from '../assets/images/kazungu.jpeg';

export const RESUME_PDF_PATH = '/assets/aistudio/kazungu_cv-1__1__65678af7.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Thomas_Kazungu_Kenga_CV.pdf';

export const IMAGES = {
  heroBackdrop: backgroundImage,
  portrait: portraitImage,
  fullstack: fullstackImage,
  awsCloud: awsCloudImage,
  bootcamp: backgroundImage,
  brandDesign: brandDesignImage,
} as const;

export interface ProfileInfo {
  fullName: string;
  shortBrand: string;
  headlineRoles: string[];
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  educationShort: string;
  certificationShort: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  focus: string;
  type: string;
}

export interface SkillMetric {
  id: string;
  name: string;
  proficiency: number;
  category: 'languages' | 'cloud' | 'design';
  items: string[];
}

export interface ProjectShowcase {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Cloud & AI' | 'Training' | 'Design';
  year: string;
  context: string;
  summary: string;
  architectureHighlights: string[];
  stack: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export const PROFILE: ProfileInfo = {
  fullName: 'Thomas Kazungu Kenga',
  shortBrand: 'Thomas Kenga',
  headlineRoles: [
    'Software Development Trainer',
    'Full-Stack MERN & PERN Engineer',
    'AWS Certified Cloud Practitioner',
    'ICT & Digital Infrastructure Specialist',
  ],
  location: 'Nairobi, Kenya',
  email: 'kazunguthomas702@gmail.com',
  phone: '0743639404',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/in/thomas-kazungu/',
  educationShort: "Murang'a University of Technology — ICT",
  certificationShort: 'AWS Certified Cloud Practitioner (Data Alma)',
  summary:
    'Dynamic ICT Professional and Software Development Trainer with a robust foundation in full-stack engineering, computer application skills, and digital infrastructure. Currently spearheading intensive MERN/PERN stack curricula, I bridge the gap between academic theory and industry demands by mentoring developers through the end-to-end deployment of production-ready applications. Expert in standardizing CI/CD workflows and Clean Code principles, I combine technical instruction with versatile expertise in system maintenance, network security, AI automation, and visual branding solutions.',
};

export const HERO_HIGHLIGHTS = [
  {
    value: 'MERN / PERN',
    label: 'Full-Stack Curriculum',
    detail: 'End-to-end capstone engineering & API architecture',
  },
  {
    value: 'AWS CCP',
    label: 'Cloud Certified',
    detail: 'Amazon Web Services Cloud Computing via Data Alma',
  },
  {
    value: 'CI/CD',
    label: 'Clean Code Workflows',
    detail: 'Standardized code reviews & production deployment',
  },
  {
    value: '3+ Years',
    label: 'ICT & Technical Leadership',
    detail: 'Bootcamp instruction, literacy & studio production',
  },
];

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Full-Stack Web Engineering',
    description:
      'Building scalable web applications across React, JavaScript, Python, MySQL, PostgreSQL, Tailwind CSS, and RESTful APIs.',
  },
  {
    index: '02',
    title: 'Software Development Mentorship',
    description:
      'Leading intensive MERN/PERN coding bootcamps, rigorous code reviews, and Clean Code standards that accelerate job readiness.',
  },
  {
    index: '03',
    title: 'AWS Cloud & AI Automation',
    description:
      'Applying AWS Cloud Practitioner fundamentals, CI/CD deployment pipelines, and AI automation workflows for modern teams.',
  },
  {
    index: '04',
    title: 'ICT Infrastructure & Brand Design',
    description:
      'Hands-on system maintenance, digital literacy enablement, and visual production in Photoshop, Illustrator, and CorelDRAW.',
  },
];

export const SKILL_METRICS: SkillMetric[] = [
  {
    id: 'js-react',
    name: 'JavaScript, React & Full-Stack Web',
    proficiency: 95,
    category: 'languages',
    items: ['JavaScript', 'React', 'HTML5', 'CSS3', 'MERN & PERN'],
  },
  {
    id: 'backend-db',
    name: 'Python, Java, C++ & Relational Databases',
    proficiency: 88,
    category: 'languages',
    items: ['Python', 'Java', 'C++', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'ui-frameworks',
    name: 'Modern UI Frameworks & Responsive Design',
    proficiency: 92,
    category: 'languages',
    items: ['Tailwind CSS', 'Materialize', 'Figma', 'Responsive Grids'],
  },
  {
    id: 'aws-cicd',
    name: 'AWS Cloud Computing & CI/CD Pipelines',
    proficiency: 85,
    category: 'cloud',
    items: ['AWS Cloud Practitioner', 'CI/CD Workflows', 'Clean Code Reviews', 'Deployment'],
  },
  {
    id: 'dev-tools-ai',
    name: 'Developer Tooling & AI Automation',
    proficiency: 90,
    category: 'cloud',
    items: ['VS Code', 'Cursor', 'CodePen', 'AI Automation'],
  },
  {
    id: 'ict-systems',
    name: 'ICT Support, Office Suite & Digital Literacy',
    proficiency: 94,
    category: 'cloud',
    items: ['System Maintenance', 'Network Security', 'Word · Excel · PowerPoint', 'Training Labs'],
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design & Print Production',
    proficiency: 86,
    category: 'design',
    items: ['Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW', 'Large-Format Print'],
  },
  {
    id: 'leadership',
    name: 'Technical Instruction & Soft Skills',
    proficiency: 96,
    category: 'design',
    items: ['Analytical Problem-Solving', 'Teamwork', 'Time Management', 'Active Listening'],
  },
];

export const SOFT_SKILLS = [
  'Strong problem-solving & analytical thinking',
  'Clear technical communication & teamwork',
  'Time management, motivation & adaptability',
  'Active listening & learner-focused mentorship',
  'High integrity & engineering professionalism',
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mut',
    institution: "Murang'a University of Technology",
    credential: 'Information & Communication Technology (ICT)',
    focus: 'Core foundation in software systems, computing fundamentals, networking, and digital infrastructure.',
    type: 'University Education',
  },
  {
    id: 'data-alma',
    institution: 'Data Alma',
    credential: 'AWS Certified Cloud Practitioner',
    focus: 'Amazon Web Services Cloud Computing architecture, security best practices, and cloud deployment models.',
    type: 'Cloud Certification',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'israel-dev',
    organization: 'Israel Developers Institute',
    role: 'Software Development Trainer (Full Stack Coding Bootcamp)',
    period: 'Feb 2026 – Present',
    location: 'Nairobi, Kenya',
    achievements: [
      'Spearheads the delivery of an intensive MERN/PERN Full Stack curriculum, mentoring students through end-to-end development and deployment of production-ready capstone applications.',
      'Standardized rigorous code reviews and CI/CD workflows, measurably improving student proficiency and adherence to Clean Code principles.',
      'Collaborates with industry partners to align technical training with 2026 market trends, increasing student placement rates and mastery of complex API integrations and database architectures.',
    ],
  },
  {
    id: 'empower-hope',
    organization: 'Empower Hope Leadership Center',
    role: 'ICT Trainer (Community Based Program)',
    period: 'May 2025 – Nov 2025',
    location: 'Kenya',
    achievements: [
      'Delivered practical ICT training to students and staff focused on core computer skills, digital literacy, and safe, ethical use of technology.',
      'Trained learners on Microsoft Office applications (Word, Excel, PowerPoint), internet navigation, and professional email communication.',
      'Developed structured lesson plans, training materials, and hands-on exercises tailored to diverse learner skill levels with ongoing progress assessments.',
      'Maintained computer lab equipment and ensured hardware and software systems were consistently ready for training sessions.',
    ],
  },
  {
    id: 'dekas-group',
    organization: 'Dekas Group Limited',
    role: 'ICT Intern',
    period: 'May 2024 – Aug 2024',
    location: 'Kenya',
    achievements: [
      'Assisted in producing branding and marketing materials across digital printing, large-format printing, and screen printing workflows.',
      'Supported the design team in crafting advertisements, business cards, and banners using professional graphic design tools.',
      'Collaborated across departments to deliver client orders on schedule while troubleshooting printing errors and optimizing production workflows.',
    ],
  },
];

export const PROJECTS: ProjectShowcase[] = [
  {
    id: 'mern-pern-capstone',
    title: 'MERN & PERN Production Capstone Blueprint',
    category: 'Full-Stack',
    year: '2026',
    context: 'Israel Developers Institute · Full-Stack Engineering',
    summary:
      'A standardized full-stack application blueprint guiding bootcamp cohorts from relational and document schema modeling through REST API integration and production deployment.',
    architectureHighlights: [
      'Modular React + Tailwind CSS client architecture with typed API contracts',
      'Dual database modeling patterns supporting PostgreSQL (PERN) and MongoDB (MERN)',
      'Automated lint, build, and pull-request review gates enforcing Clean Code standards',
    ],
    stack: ['React', 'JavaScript', 'PostgreSQL', 'MySQL', 'Tailwind CSS'],
    imageUrl: IMAGES.fullstack,
    imageAlt: 'Full-stack developer workstation displaying a dark-mode React analytics dashboard and database schema diagram',
  },
  {
    id: 'aws-cicd-automation',
    title: 'AWS Cloud Deployment & AI Dev Workflows',
    category: 'Cloud & AI',
    year: '2025–2026',
    context: 'AWS Certified Cloud Practitioner · Cloud & Automation',
    summary:
      'Cloud architecture blueprints and AI-assisted CI/CD workflows implementing least-privilege IAM boundaries, automated build checks, and cost-aware web hosting.',
    architectureHighlights: [
      'Least-privilege IAM role design and strict environment variable separation',
      'Repeatable refactoring checklists and AI-assisted productivity flows in Cursor & VS Code',
      'Automated CI/CD verification pipelines ensuring reliable production deployments',
    ],
    stack: ['AWS Cloud', 'CI/CD', 'Cursor', 'Python', 'AI Automation'],
    imageUrl: IMAGES.awsCloud,
    imageAlt: 'Dual-monitor cloud infrastructure workstation displaying AWS topology and CI/CD deployment pipeline metrics',
  },
  {
    id: 'coding-bootcamp-ict',
    title: 'Bootcamp Mentorship & Community ICT Lab',
    category: 'Training',
    year: '2025–2026',
    context: 'Israel Developers Institute & Empower Hope Leadership Center',
    summary:
      'Hands-on technical instruction spanning intensive full-stack engineering code reviews and community digital literacy programs across Microsoft Office and safe ICT usage.',
    architectureHighlights: [
      'Structured lesson plans and adaptive exercises tailored to beginner and advanced cohorts',
      'Rigorous live code reviews aligned with 2026 software engineering hiring expectations',
      'Preventive computer lab hardware and network maintenance ensuring zero-downtime workshops',
    ],
    stack: ['Code Review', 'Clean Code', 'MS Office Suite', 'ICT Lab Ops'],
    imageUrl: IMAGES.bootcamp,
    imageAlt: 'Graduates posing together outside a training institution',
  },
  {
    id: 'dekas-brand-print',
    title: 'Commercial Brand & Large-Format Print Suite',
    category: 'Design',
    year: '2024',
    context: 'Dekas Group Limited · Brand & Print Production',
    summary:
      'End-to-end visual communication assets including corporate stationery, promotional banners, and screen-printed collateral engineered for accurate pre-press color output.',
    architectureHighlights: [
      'Print-ready vector layouts prepared in CorelDRAW and Adobe Illustrator',
      'High-resolution photo retouching and campaign compositing in Adobe Photoshop',
      'Pre-press troubleshooting and workflow optimization across print departments',
    ],
    stack: ['Adobe Photoshop', 'Illustrator', 'CorelDRAW', 'Figma'],
    imageUrl: IMAGES.brandDesign,
    imageAlt: 'Overhead studio view of minimalist printed business cards, typography grid sheet, and color swatch fan',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    number: '01',
    title: 'Full-Stack Web Engineering',
    description:
      'Production-ready web applications built with React, JavaScript/TypeScript, Python, Node.js, MySQL, and PostgreSQL with clean responsive interfaces.',
    deliverables: 'MERN & PERN Apps · REST APIs · Database Design',
  },
  {
    number: '02',
    title: 'Technical Training & Mentorship',
    description:
      'Intensive coding bootcamp instruction, curriculum design, live code reviews, and community ICT literacy workshops tailored to learner outcomes.',
    deliverables: 'Bootcamp Delivery · Clean Code Audits · ICT Syllabi',
  },
  {
    number: '03',
    title: 'AWS Cloud & AI Workflow Automation',
    description:
      'Cloud deployment guidance grounded in AWS Cloud Practitioner best practices alongside modern AI tooling and CI/CD workflow standardization.',
    deliverables: 'AWS Setup · CI/CD Pipelines · AI Productivity Flows',
  },
  {
    number: '04',
    title: 'ICT Support & Visual Branding',
    description:
      'Reliable system maintenance, lab readiness, network hygiene, and visual brand assets across Figma, Photoshop, Illustrator, and CorelDRAW.',
    deliverables: 'System Maintenance · UI Mockups · Print & Brand Collateral',
  },
];
