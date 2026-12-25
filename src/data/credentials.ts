import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
} from '../types/portfolio';

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'icarus',
    placement: '1st Prize',
    event: 'ICARUS Hackathon',
    organization: 'KGRCET',
  },
  {
    id: 'neuroverse',
    placement: '2nd Runner-Up',
    event: 'Neuroverse',
    organization: 'JBIET',
  },
  {
    id: 'tech-sudhee',
    placement: '2nd Runner-Up',
    event: 'Tech Sudhee',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ef-set',
    title: 'EF SET English Certificate',
    issuer: 'EF SET',
    credentialDetail: 'Level: C1 Advanced',
    // Supply the official EF SET verification URL here once ready:
    verificationUrl: '',
  },
  {
    id: 'iirs-isro',
    title: 'AI/ML for Geodata Analysis',
    issuer: 'Indian Institute of Remote Sensing (IIRS), ISRO',
  },
  {
    id: 'ms-ai-hub',
    title: 'Microsoft AI Innovators Hub',
    issuer: 'Microsoft',
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech — Computer Science and Engineering',
  institution: 'K.G. Reddy College of Engineering & Technology',
  period: '2024–2028',
  cgpa: '7.8/10',
  location: 'Hyderabad, India',
};
