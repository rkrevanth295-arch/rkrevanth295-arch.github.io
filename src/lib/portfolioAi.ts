import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '@/data/credentials';
import { EXPERIENCES } from '@/data/experience';
import { PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { SKILL_CATEGORIES } from '@/data/skills';

export interface AiActionLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AiResponse {
  answer: string;
  sources: string[];
  actions: AiActionLink[];
  followUps: string[];
}

interface KnowledgeChunk {
  id: string;
  source: string;
  keywords: string[];
  href: string;
  actionLabel: string;
  buildAnswer: () => string;
}

const CHUNKS: KnowledgeChunk[] = [
  ...PROJECTS.map((project) => ({
    id: `project-${project.id}`,
    source: `Projects -> ${project.name}`,
    keywords: [
      project.name.toLowerCase(),
      project.category.toLowerCase(),
      project.highlight.toLowerCase(),
      project.status.toLowerCase(),
      ...project.technologies.map((t) => t.toLowerCase()),
      ...project.features.map((f) => f.toLowerCase()),
      ...(project.agents ?? []).map((a) => a.toLowerCase()),
    ],
    href: `#project-${project.id}`,
    actionLabel: `Inspect ${project.name}`,
    buildAnswer: () => {
      const agentsLine = project.agents?.length
        ? `\nCoordinated agents: ${project.agents.join(', ')}.`
        : '';
      return `${project.name} (${project.status}) — ${project.category}.\n\n${project.description}\n\nProblem solved: ${project.problemSolved}${agentsLine}\n\nStack: ${project.technologies.join(', ')}.`;
    },
  })),
  ...EXPERIENCES.map((exp) => ({
    id: `exp-${exp.id}`,
    source: `Experience -> ${exp.organization}`,
    keywords: [
      'experience',
      'intern',
      'internship',
      'work',
      exp.role.toLowerCase(),
      exp.organization.toLowerCase(),
      exp.projectTitle.toLowerCase(),
      ...exp.technologies.map((t) => t.toLowerCase()),
      ...exp.bullets.map((b) => b.toLowerCase()),
    ],
    href: '#experience',
    actionLabel: 'View Experience',
    buildAnswer: () =>
      `${exp.role} at ${exp.organization} (${exp.period}, ${exp.location}).\nFocus: ${exp.projectTitle}\n\nKey work:\n${exp.bullets.map((b) => `• ${b}`).join('\n')}\n\nTechnologies: ${exp.technologies.join(', ')}.`,
  })),
  ...SKILL_CATEGORIES.map((cat) => ({
    id: `skill-${cat.id}`,
    source: `Skills -> ${cat.title}`,
    keywords: [
      'skill',
      'skills',
      'stack',
      'tech',
      'technology',
      'tools',
      cat.title.toLowerCase(),
      ...cat.items.map((i) => i.name.toLowerCase()),
    ],
    href: '#skills',
    actionLabel: `View ${cat.title}`,
    buildAnswer: () => {
      const core = cat.items.filter((i) => i.tier === 'core').map((i) => i.name);
      const supporting = cat.items.filter((i) => i.tier === 'supporting').map((i) => i.name);
      return `${cat.title}: ${cat.description}\n\n• Core Stack: ${core.length ? core.join(', ') : 'None listed'}\n• Additional Tools: ${supporting.length ? supporting.join(', ') : 'None listed'}`;
    },
  })),
  {
    id: 'credentials-achievements',
    source: 'Achievements & Certifications',
    keywords: [
      'achievement',
      'achievements',
      'hackathon',
      'award',
      'prize',
      'icarus',
      'neuroverse',
      'sudhee',
      'certificate',
      'certification',
      'certifications',
      'ef set',
      'c1',
      'isro',
      'iirs',
      'microsoft',
    ],
    href: '#achievements',
    actionLabel: 'View Credentials',
    buildAnswer: () =>
      `Achievements:\n${ACHIEVEMENTS.map((a) => `• ${a.placement} — ${a.event}${a.organization ? ` (${a.organization})` : ''}`).join('\n')}\n\nCertifications:\n${CERTIFICATIONS.map((c) => `• ${c.title} — ${c.issuer}${c.credentialDetail ? ` (${c.credentialDetail})` : ''}`).join('\n')}`,
  },
  {
    id: 'education',
    source: 'Education',
    keywords: ['education', 'degree', 'btech', 'college', 'cgpa', 'gpa', 'university', '2024', '2028', 'kgrcet', 'year'],
    href: '#achievements',
    actionLabel: 'View Education',
    buildAnswer: () =>
      `${EDUCATION.degree} at ${EDUCATION.institution} (${EDUCATION.period}, ${EDUCATION.location}).\nCurrent CGPA: ${EDUCATION.cgpa}.`,
  },
  {
    id: 'contact-availability',
    source: 'Contact & Availability',
    keywords: [
      'contact',
      'email',
      'reach',
      'hire',
      'hiring',
      'internship',
      'available',
      'availability',
      'opportunity',
      'resume',
      'cv',
      'github',
      'linkedin',
      'location',
      'hyderabad',
    ],
    href: '#contact',
    actionLabel: 'Open Contact',
    buildAnswer: () =>
      `Revanth is currently ${PROFILE.availabilityText.toLowerCase()} (based in ${PROFILE.location}).\n\n• Email: ${PROFILE.email}\n• GitHub: ${PROFILE.githubUrl || 'Not configured'}\n• LinkedIn: ${PROFILE.linkedinUrl || 'Not configured'}`,
  },
];

function scoreChunk(query: string, chunk: KnowledgeChunk): number {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return 0;

  const terms = normalized
    .replace(/[^a-z0-9.\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);

  let score = 0;
  for (const kw of chunk.keywords) {
    if (normalized.includes(kw)) {
      score += kw.length > 5 ? 6 : 4;
    }
    for (const term of terms) {
      if (kw === term) score += 5;
      else if (kw.includes(term) && term.length >= 3) score += 2;
    }
  }
  return score;
}

export const STARTER_PROMPTS = [
  'Tell me about AgentOS and its multi-agent setup',
  'What is Revanth’s backend and AI security stack?',
  'Summarize his internship and research experience',
  'Compare Wobble, Sunvai, and PersonalRAG',
  'Is Revanth open to internships and how to contact him?',
];

export function queryPortfolioAI(rawQuery: string): AiResponse {
  const query = rawQuery.trim();
  const lower = query.toLowerCase();

  // Direct broad intent shortcuts
  if (/^(hi|hello|hey|who|about|intro|summary|revanth)\b/.test(lower) && lower.split(/\s+/).length <= 5) {
    return {
      answer: `${PROFILE.name} is a third-year Computer Science Engineering student (${EDUCATION.period}, ${PROFILE.location}) focused on backend architecture, full-stack development, and applied AI.\n\nCurrently: Software Developer Intern at K.G. Reddy College of Engineering & Technology (NAAC/OBE platform with NestJS, Prisma, PostgreSQL) and former Research Intern at CBIT.\nStatus: ${PROFILE.availabilityText}.`,
      sources: ['Profile -> About', 'Experience -> KGRCET'],
      actions: [
        { label: 'View Projects', href: '#projects' },
        { label: 'View Experience', href: '#experience' },
        { label: 'Contact Revanth', href: '#contact' },
      ],
      followUps: [
        'What projects has Revanth built?',
        'What is his backend & AI stack?',
        'Show hackathon achievements',
      ],
    };
  }

  if (lower.includes('compare') || (lower.includes('all') && lower.includes('project'))) {
    return {
      answer: `Here is an overview of Revanth's 4 featured projects:\n\n${PROJECTS.map(
        (p) => `• ${p.name} (${p.status}) — ${p.highlight}. Stack: ${p.technologies.slice(0, 4).join(', ')}.`
      ).join('\n')}`,
      sources: PROJECTS.map((p) => `Projects -> ${p.name}`),
      actions: [{ label: 'Explore Projects', href: '#projects' }],
      followUps: [
        'Deep dive into Wobble',
        'How does AgentOS orchestrate agents?',
        'How does PersonalRAG work?',
      ],
    };
  }

  if ((lower.includes('stack') || lower.includes('skill')) && !SKILL_CATEGORIES.some((c) => lower.includes(c.title.toLowerCase()))) {
    const coreHighlights = SKILL_CATEGORIES.map((c) => {
      const core = c.items.filter((i) => i.tier === 'core').map((i) => i.name);
      return `• ${c.title}: ${core.join(', ')}`;
    }).join('\n');

    return {
      answer: `Revanth's core technical stack across engineering layers:\n\n${coreHighlights}`,
      sources: ['Skills -> Core Stack'],
      actions: [{ label: 'Open Skills Grid', href: '#skills' }],
      followUps: [
        'What AI Security tools does he use?',
        'Tell me about his backend & database stack',
        'What testing & DevOps tools are in his stack?',
      ],
    };
  }

  const ranked = CHUNKS.map((chunk) => ({ chunk, score: scoreChunk(query, chunk) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (ranked.length === 0) {
    return {
      answer: `I only answer using verified information from Revanth's portfolio (projects, technical stack, internships, achievements, certifications, education, and contact info). Try asking about a specific project like Wobble, Sunvai, AgentOS, or PersonalRAG, or ask about his backend/AI skills or internship experience.`,
      sources: ['Portfolio Index'],
      actions: [
        { label: 'View Projects', href: '#projects' },
        { label: 'View Skills', href: '#skills' },
        { label: 'Contact', href: '#contact' },
      ],
      followUps: STARTER_PROMPTS.slice(0, 3),
    };
  }

  const topMatches = ranked.slice(0, 2);
  const answer = topMatches.map((m) => m.chunk.buildAnswer()).join('\n\n---\n\n');
  const sources = topMatches.map((m) => m.chunk.source);
  const actions: AiActionLink[] = topMatches.map((m) => ({
    label: m.chunk.actionLabel,
    href: m.chunk.href,
  }));

  if (lower.includes('github') && PROFILE.githubUrl) {
    actions.push({ label: 'Open GitHub', href: PROFILE.githubUrl, external: true });
  }
  if (lower.includes('linkedin') && PROFILE.linkedinUrl) {
    actions.push({ label: 'Open LinkedIn', href: PROFILE.linkedinUrl, external: true });
  }

  return {
    answer,
    sources,
    actions,
    followUps: STARTER_PROMPTS.filter((p) => !p.toLowerCase().includes(lower)).slice(0, 3),
  };
}
