import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE: ProfileData = {
  name: 'Revanth Kaushik Raskas',
  shortBrand: 'RK.',
  eyebrow: 'THIRD-YEAR COMPUTER SCIENCE ENGINEERING STUDENT',
  headlineLines: ['Building Software.', 'Engineering Intelligence.'],
  subheadline:
    "I'm Revanth Kaushik — a developer interested in backend engineering, AI-powered applications and building practical software products.",
  availabilityText: 'Open to Internship Opportunities',
  location: 'Hyderabad, India',
  email: 'rkrevanth295@gmail.com',
  resumeUrl: `${import.meta.env.BASE_URL}Revanth_Kaushik_Raskas_Resume.pdf`,
  // Set your live profile URLs below to automatically activate external link buttons across the site.
  githubUsername: 'rkrevanth295-arch',
  githubUrl: 'https://github.com/rkrevanth295-arch',
  linkedinUrl: 'https://www.linkedin.com/in/revanth-kaushik-raskas-ab1542324/',
  // Optional: Add a Formspree or Web3Forms endpoint to submit via POST; otherwise uses a pre-filled mailto fallback.
  contactFormEndpoint: '',
  about: {
    heading: 'Engineering with curiosity. Building with purpose.',
    paragraphs: [
      "I'm a Computer Science undergraduate focused on developing practical software systems across backend engineering, full-stack development and applied AI.",
      'I enjoy understanding how applications work internally — from API architecture and database design to authentication, deployment and AI integration.',
      'My approach is build-first learning: understanding concepts, implementing them in real projects and continuously improving the systems I create.',
    ],
    highlights: [
      { label: 'Degree', value: 'Computer Science Engineering' },
      { label: 'Timeline', value: '2024–2028' },
      { label: 'Location', value: 'Hyderabad, India' },
      { label: 'Primary Focus', value: 'Backend Engineering' },
      { label: 'Applied Focus', value: 'AI Engineering' },
    ],
    interests: [
      {
        title: 'Backend Architecture',
        detail: 'Modular services, clean REST contracts, and predictable data flows.',
      },
      {
        title: 'AI Agents',
        detail: 'Stateful multi-agent orchestration with human-in-the-loop checkpoints.',
      },
      {
        title: 'Retrieval-Augmented Generation',
        detail: 'Chunking pipelines, vector indexing, and grounded LLM synthesis.',
      },
      {
        title: 'API Security',
        detail: 'JWT validation, RBAC enforcement, and prompt-injection defense.',
      },
      {
        title: 'Database Systems',
        detail: 'Relational modeling in PostgreSQL alongside PostGIS and vector stores.',
      },
      {
        title: 'Cloud Deployment',
        detail: 'Containerized Docker workflows, CI pipelines, and cloud-hosted services.',
      },
    ],
  },
  contact: {
    heading: 'Have an interesting opportunity or idea?',
    description:
      "I'm open to software engineering internships, collaborative projects and conversations around backend engineering and AI.",
  },
};
