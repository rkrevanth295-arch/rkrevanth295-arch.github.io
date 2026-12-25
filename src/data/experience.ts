import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'kgrcet-intern',
    role: 'Software Developer Intern',
    organization: 'K.G. Reddy College of Engineering & Technology',
    location: 'Hyderabad',
    period: 'June 2026 – Present',
    projectTitle: 'Institutional Accreditation Automation Platform — NAAC / OBE',
    bullets: [
      'Developing an institutional accreditation and academic-outcomes platform.',
      'Working on dashboards and review workflows for NAAC / OBE documentation.',
      'Building backend services and data workflows using NestJS, Prisma and PostgreSQL.',
      'Implementing JWT authentication, role-based access control and password-reset flows.',
      'Collaborating across frontend, backend and AI integration.',
    ],
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'JWT', 'RBAC', 'TypeScript'],
  },
  {
    id: 'cbit-research',
    role: 'Research Intern',
    organization: 'Chaitanya Bharathi Institute of Technology (CBIT)',
    location: 'Hyderabad',
    period: 'May 2025 – September 2025',
    projectTitle: 'Multimodal Prescription Translator — NLP and Computer Vision',
    bullets: [
      'Worked on a multimodal prescription translation project.',
      'Explored Natural Language Processing and Computer Vision.',
      'Worked under the mentorship of Dr. Ramakrishna Kolikipogu.',
      'Completed a 100-hour internship.',
    ],
    technologies: ['Python', 'NLP', 'Computer Vision'],
  },
];
