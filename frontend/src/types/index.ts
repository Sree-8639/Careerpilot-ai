// ─── User & Auth ───────────────────────────────────────────────────────────────

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'student' | 'professional';
  avatar?: string;
  bio?: string;
  location?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  targetRole?: string;
  targetCompany?: string;
  currentRole?: string;
  college?: string;
  graduationYear?: number;
  experienceLevel: string;
  createdAt: string;
  updatedAt: string;
}


export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'professional';
}

// ─── Resume ────────────────────────────────────────────────────────────────────

export type ResumeSectionType =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'awards'
  | 'languages'
  | 'volunteer';

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  title?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | 'Present';
  location?: string;
  bullets: string[];
  technologies?: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements?: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  expiryDate?: string;
}

export interface AwardEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
}

export interface ResumeSection {
  id: string;
  type: ResumeSectionType;
  order: number;
  visible: boolean;
  data: unknown;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  template: 'modern' | 'classic' | 'creative' | 'minimal';
  personal: PersonalInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: string[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  awards: AwardEntry[];
  sectionOrder: ResumeSectionType[];
  atsScore?: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Resume Analysis ───────────────────────────────────────────────────────────

export interface Keyword {
  word: string;
  found: boolean;
  frequency?: number;
  importance: 'high' | 'medium' | 'low';
}

export interface ImprovementSuggestion {
  id: string;
  section: string;
  priority: 'high' | 'medium' | 'low';
  issue: string;
  suggestion: string;
  before?: string;
  after?: string;
}

export interface Analysis {
  id: string;
  resumeId?: string;
  jobDescription?: string;
  overallScore: number;
  formatScore: number;
  keywordScore: number;
  impactScore: number;
  readabilityScore: number;
  keywords: Keyword[];
  suggestions: ImprovementSuggestion[];
  strengths: string[];
  weaknesses: string[];
  createdAt: string;
}

// ─── Interview ─────────────────────────────────────────────────────────────────

export type QuestionType = 'behavioral' | 'technical' | 'situational' | 'cultural';
export type InterviewDifficulty = 'easy' | 'medium' | 'hard';
export type InterviewType = 'behavioral' | 'technical' | 'mixed';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  difficulty: InterviewDifficulty;
  category: string;
  tips?: string[];
  followUps?: string[];
}

export interface StarBreakdown {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface Answer {
  id: string;
  questionId: string;
  text: string;
  score: number;
  starBreakdown?: StarBreakdown;
  strengths: string[];
  improvements: string[];
  idealAnswer?: string;
  duration?: number;
}

export interface Interview {
  id: string;
  userId: string;
  role: string;
  company: string;
  type: InterviewType;
  difficulty: InterviewDifficulty;
  questions: Question[];
  answers: Answer[];
  overallScore?: number;
  overallFeedback?: string;
  status: 'pending' | 'in-progress' | 'completed';
  duration?: number;
  createdAt: string;
  completedAt?: string;
}

// ─── Skills ────────────────────────────────────────────────────────────────────

export type SkillStatus = 'strong' | 'developing' | 'missing';

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number; // 0-100
  yearsOfExperience?: number;
  verified?: boolean;
}

export interface SkillGap {
  skill: string;
  category: string;
  status: SkillStatus;
  requiredLevel: number;
  currentLevel: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  resources: LearningResource[];
}

export interface LearningResource {
  title: string;
  platform: string;
  url?: string;
  duration?: string;
  type: 'course' | 'book' | 'project' | 'certification' | 'article';
  free: boolean;
  rating?: number;
}

// ─── Roadmap ───────────────────────────────────────────────────────────────────

export interface Milestone {
  id: string;
  title: string;
  description: string;
  month: number;
  week?: number;
  completed: boolean;
  skills: string[];
  resources: LearningResource[];
  deliverables: string[];
  linkedinPost?: string;
}

export interface Roadmap {
  id: string;
  userId: string;
  targetRole: string;
  currentRole: string;
  timeline: number; // months
  milestones: Milestone[];
  overview: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Job Match ─────────────────────────────────────────────────────────────────

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'internship' | 'contract';
  salary?: { min: number; max: number; currency: string };
  description: string;
  requirements: string[];
  postedAt: string;
  applicationUrl?: string;
}

export interface JobMatch {
  job: JobListing;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  resumeStrengths: string[];
  tailoredSummary?: string;
}

// ─── Analytics ─────────────────────────────────────────────────────────────────

export interface CareerStats {
  placementReadiness: number;
  resumeScore: number;
  interviewScore: number;
  skillsMatched: number;
  totalApplications: number;
  interviewRate: number;
  offerRate: number;
  avgResponseDays: number;
  profileViews: number;
  resumeDownloads: number;
}

export interface ApplicationRecord {
  id: string;
  company: string;
  role: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' | 'withdrawn';
  appliedDate: string;
  lastUpdate: string;
  notes?: string;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface Analytics {
  stats: CareerStats;
  applicationTrend: ChartDataPoint[];
  skillProficiency: { skill: string; level: number; category: string }[];
  readinessBreakdown: { subject: string; score: number; fullMark: number }[];
  applicationStatus: { name: string; value: number; color: string }[];
  recentApplications: ApplicationRecord[];
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: string;
  category: string;
}

// ─── Notification ──────────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// ─── Portfolio ─────────────────────────────────────────────────────────────────

export interface PortfolioProfile {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone?: string;
  location?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  websiteUrl?: string;
  skills: string[];
  projects: PortfolioProject[];
  experience: ExperienceEntry[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export type PortfolioTemplate =
  | 'minimal'
  | 'developer'
  | 'creative'
  | 'executive'
  | 'academic';

// ─── API Response ──────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
