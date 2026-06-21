/**
 * CareerPilot AI Service
 * Smart mock AI service that returns realistic, detailed responses
 * simulating real AI-powered career tools.
 */

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ResumeAnalysis {
  overallScore: number;
  formatScore: number;
  keywordsScore: number;
  impactScore: number;
  readabilityScore: number;
  atsCompatibility: string;
  foundKeywords: string[];
  missingKeywords: string[];
  suggestions: Suggestion[];
  strengths: string[];
  weaknesses: string[];
  summary: string;
}

export interface Suggestion {
  category: string;
  priority: 'high' | 'medium' | 'low';
  issue: string;
  recommendation: string;
  example?: string;
}

export interface InterviewQuestion {
  question: string;
  category: string;
  difficulty: string;
  hints?: string[];
  followUp?: string;
}

export interface AnswerScore {
  score: number;
  starBreakdown: {
    situation: number;
    task: number;
    action: number;
    result: number;
  };
  feedback: string;
  strengths: string[];
  improvements: string[];
  idealAnswer: string;
  keywordsUsed: string[];
  missedKeywords: string[];
}

export interface SkillGapAnalysis {
  overallReadiness: number;
  criticalGaps: SkillGap[];
  importantGaps: SkillGap[];
  niceToHaveGaps: SkillGap[];
  strengths: string[];
  estimatedLearningTime: string;
  topRecommendations: string[];
}

export interface SkillGap {
  skill: string;
  currentLevel: number;
  requiredLevel: number;
  gap: number;
  resources: string[];
  priority: string;
}

export interface RoadmapData {
  title: string;
  description: string;
  totalDurationWeeks: number;
  milestones: Milestone[];
  resources: Resource[];
  tips: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  weekStart: number;
  weekEnd: number;
  skills: string[];
  tasks: string[];
  completed: boolean;
  progress: number;
}

export interface Resource {
  title: string;
  type: string;
  url?: string;
  duration?: string;
}

export interface JobMatchResult {
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  keywordsFound: string[];
  keywordsMissing: string[];
  experienceMatch: string;
  recommendation: string;
  breakdown: {
    skills: number;
    experience: number;
    keywords: number;
    education: number;
  };
}

export interface LinkedInPost {
  content: string;
  hashtags: string[];
  characterCount: number;
  engagementTips: string[];
  alternativeVersions: string[];
}

export interface Achievement {
  text: string;
  metrics: string[];
  impact: string;
  category: string;
}

// ─── Helper Utilities ────────────────────────────────────────────────────────

const randomBetween = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pickRandom = <T>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const shuffleAndSlice = <T>(arr: T[], count: number): T[] => {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// ─── Resume Analysis ─────────────────────────────────────────────────────────

export const analyzeResume = async (
  content: unknown,
  jobDescription?: string
): Promise<ResumeAnalysis> => {
  await delay(800);

  const hasJobDesc = !!jobDescription;

  const techKeywords = [
    'React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes',
    'GraphQL', 'REST API', 'PostgreSQL', 'MongoDB', 'Redis', 'CI/CD', 'Git',
    'Agile', 'Microservices', 'Next.js', 'Vue.js', 'Express', 'FastAPI',
    'TensorFlow', 'Machine Learning', 'Data Analysis', 'SQL', 'Linux',
  ];

  const softKeywords = [
    'leadership', 'collaboration', 'problem-solving', 'communication',
    'mentorship', 'cross-functional', 'stakeholder management', 'agile',
  ];

  const allKeywords = [...techKeywords, ...softKeywords];
  const foundKeywords = shuffleAndSlice(allKeywords, randomBetween(12, 18));
  const missingKeywords = allKeywords
    .filter((k) => !foundKeywords.includes(k))
    .slice(0, randomBetween(5, 10));

  const overallScore = randomBetween(hasJobDesc ? 58 : 65, 88);
  const formatScore = randomBetween(70, 95);
  const keywordsScore = randomBetween(hasJobDesc ? 50 : 60, 85);
  const impactScore = randomBetween(55, 82);
  const readabilityScore = randomBetween(72, 94);

  const suggestions: Suggestion[] = [
    {
      category: 'Impact',
      priority: 'high',
      issue: 'Weak action verbs detected in bullet points',
      recommendation:
        'Replace passive phrases with strong action verbs like "Architected", "Spearheaded", "Engineered", "Delivered"',
      example:
        '"Led development of..." → "Architected and delivered a microservices platform serving 50K+ users"',
    },
    {
      category: 'Quantification',
      priority: 'high',
      issue: 'Missing measurable achievements',
      recommendation:
        'Add specific metrics: percentages, user counts, time saved, revenue impact, performance improvements',
      example:
        '"Improved application performance" → "Reduced API response time by 67% (from 3s to 1s) serving 100K daily requests"',
    },
    {
      category: 'Keywords',
      priority: 'high',
      issue: `Missing ${missingKeywords.slice(0, 3).join(', ')} from job requirements`,
      recommendation:
        'Incorporate missing keywords naturally within your experience descriptions to improve ATS scoring',
    },
    {
      category: 'Format',
      priority: 'medium',
      issue: 'Inconsistent date formatting across experience sections',
      recommendation: 'Use consistent format: "Month YYYY – Month YYYY" or "MMM YYYY" throughout',
    },
    {
      category: 'Summary',
      priority: 'medium',
      issue: 'Professional summary is too generic',
      recommendation:
        'Tailor your summary to the target role with specific technologies and a compelling value proposition',
      example:
        '"Full-stack engineer with 4+ years building scalable React/Node.js applications for fintech companies, reducing infrastructure costs by 40%"',
    },
    {
      category: 'Skills',
      priority: 'medium',
      issue: 'Skills section lacks proficiency levels',
      recommendation:
        'Organize skills by category (Languages, Frameworks, Cloud, Tools) and consider adding proficiency indicators',
    },
    {
      category: 'Education',
      priority: 'low',
      issue: 'Relevant coursework and projects not highlighted',
      recommendation:
        'Add 3-4 relevant courses or academic projects with technologies used and outcomes achieved',
    },
    {
      category: 'ATS Optimization',
      priority: 'high',
      issue: 'Resume may not parse correctly in ATS systems',
      recommendation:
        'Remove tables, columns, headers/footers and graphics. Use simple formatting with clear section headings',
    },
  ];

  const strengths = [
    'Clear chronological work history with no unexplained gaps',
    'Strong technical skills section covering relevant technologies',
    'Good use of industry-standard terminology',
    'Appropriate length for experience level',
    'Contact information is complete and professional',
  ];

  const weaknesses = [
    'Bullet points lack measurable outcomes and impact metrics',
    'Missing several high-demand keywords for target role',
    'Professional summary could be more role-specific',
    'No mention of team size or scope of projects managed',
  ];

  const atsCompatibilityOptions = ['High', 'Medium', 'Low'];
  const atsScore = overallScore > 80 ? 0 : overallScore > 65 ? 1 : 2;

  return {
    overallScore,
    formatScore,
    keywordsScore,
    impactScore,
    readabilityScore,
    atsCompatibility: atsCompatibilityOptions[atsScore],
    foundKeywords,
    missingKeywords,
    suggestions,
    strengths: shuffleAndSlice(strengths, 3),
    weaknesses: shuffleAndSlice(weaknesses, 3),
    summary: `Your resume scores ${overallScore}/100 overall. ${
      overallScore >= 80
        ? 'Strong foundation with minor optimizations needed.'
        : overallScore >= 65
        ? 'Good start, but several improvements will significantly boost your chances.'
        : 'Significant improvements needed to pass ATS filters and impress recruiters.'
    } Focus on quantifying achievements and adding missing keywords to maximize your interview callback rate.`,
  };
};

// ─── Interview Questions Generation ──────────────────────────────────────────

export const generateInterview = async (
  role: string,
  company: string | undefined,
  type: string,
  difficulty: string
): Promise<InterviewQuestion[]> => {
  await delay(600);

  const companyName = company || 'the company';

  const behavioralQuestions: InterviewQuestion[] = [
    {
      question: `Tell me about a time you had to lead a team through a challenging technical project at ${companyName}. How did you handle disagreements?`,
      category: 'Leadership',
      difficulty: 'medium',
      hints: ['Use STAR method', 'Focus on your specific actions', 'Quantify the outcome'],
      followUp: 'What would you do differently?',
    },
    {
      question: 'Describe a situation where you had to deliver a project with an extremely tight deadline. What steps did you take?',
      category: 'Time Management',
      difficulty: 'medium',
      hints: ['Explain how you prioritized tasks', 'Mention team communication', 'Share the result'],
    },
    {
      question: 'Tell me about a time you identified a significant bug or system failure in production. Walk me through your response.',
      category: 'Problem Solving',
      difficulty: 'hard',
      hints: ['Describe the impact', 'Explain your debugging process', 'Share what you learned'],
    },
    {
      question: 'Give an example of a time you had to push back on unrealistic requirements from a stakeholder. How did you handle it?',
      category: 'Communication',
      difficulty: 'hard',
      hints: ['Focus on empathy and data', 'Explain your alternative proposal', 'Share the outcome'],
    },
    {
      question: 'Describe a time you mentored a junior developer. What approach did you take and what was the result?',
      category: 'Mentorship',
      difficulty: 'medium',
      hints: ['Be specific about your methods', 'Share measurable improvements', 'Discuss challenges'],
    },
    {
      question: 'Tell me about a time you had to learn a new technology quickly to deliver a project. What was your approach?',
      category: 'Learning Agility',
      difficulty: 'medium',
      hints: ['Show structured learning approach', 'Mention resources used', 'Quantify time to productivity'],
    },
    {
      question: 'Describe a situation where your team disagreed with your technical approach. How did you resolve it?',
      category: 'Collaboration',
      difficulty: 'medium',
      hints: ['Show openness to feedback', 'Explain decision-making process', 'Focus on team outcome'],
    },
  ];

  const technicalQuestions: Record<string, InterviewQuestion[]> = {
    'Software Engineer': [
      {
        question: `Design a URL shortening service like bit.ly. How would you handle 100M URLs with 10K read requests per second?`,
        category: 'System Design',
        difficulty: 'hard',
        hints: ['Consider caching strategies', 'Database sharding', 'Load balancing', 'Analytics tracking'],
      },
      {
        question: 'Explain the difference between process and thread. How does Node.js handle concurrency without threads?',
        category: 'Core Concepts',
        difficulty: 'medium',
        hints: ['Event loop', 'Non-blocking I/O', 'Worker threads', 'Cluster module'],
      },
      {
        question: 'How would you optimize a slow React application? Walk me through your debugging process.',
        category: 'Frontend',
        difficulty: 'medium',
        hints: ['React DevTools profiler', 'useMemo/useCallback', 'Code splitting', 'Bundle analysis'],
      },
      {
        question: 'Explain database indexing. When would you NOT add an index?',
        category: 'Database',
        difficulty: 'medium',
        hints: ['Write performance trade-off', 'Index maintenance cost', 'Cardinality considerations'],
      },
      {
        question: 'What is the difference between authentication and authorization? How would you implement JWT-based auth?',
        category: 'Security',
        difficulty: 'medium',
        hints: ['Access vs refresh tokens', 'Token storage', 'CSRF protection', 'Token rotation'],
      },
      {
        question: 'Design a notification system that needs to send 1 million push notifications per hour reliably.',
        category: 'System Design',
        difficulty: 'hard',
        hints: ['Message queues', 'Worker pools', 'Retry logic', 'Dead letter queues', 'Rate limiting'],
      },
    ],
    'Data Scientist': [
      {
        question: 'Explain the bias-variance tradeoff. How do you diagnose and fix each?',
        category: 'ML Concepts',
        difficulty: 'medium',
        hints: ['Overfitting vs underfitting', 'Cross-validation', 'Regularization techniques'],
      },
      {
        question: 'You have a dataset with 40% missing values in a key feature. What are your options?',
        category: 'Data Processing',
        difficulty: 'medium',
        hints: ['MCAR/MAR/MNAR analysis', 'Imputation strategies', 'Feature engineering'],
      },
    ],
    default: [
      {
        question: `How would you approach building a scalable REST API for ${role}? What technologies would you choose and why?`,
        category: 'Architecture',
        difficulty,
        hints: ['Consider scalability from day 1', 'Discuss trade-offs', 'Include monitoring strategy'],
      },
      {
        question: 'Walk me through how you would set up a CI/CD pipeline for a production application.',
        category: 'DevOps',
        difficulty: 'medium',
        hints: ['Testing stages', 'Environment promotion', 'Rollback strategy', 'Monitoring integration'],
      },
      {
        question: 'How do you ensure code quality in a fast-moving team? What processes do you put in place?',
        category: 'Engineering Excellence',
        difficulty: 'medium',
        hints: ['Code reviews', 'Testing strategy', 'Linting/formatting', 'Documentation'],
      },
      {
        question: `If you were joining ${companyName} as a ${role}, what would your 30-60-90 day plan look like?`,
        category: 'Role Fit',
        difficulty: 'medium',
        hints: ['Show curiosity', 'Learning phase', 'Contributing phase', 'Leading phase'],
      },
    ],
  };

  const companySpecificQuestions: InterviewQuestion[] = [
    {
      question: `Why do you want to work at ${companyName} specifically? What excites you about our mission?`,
      category: 'Culture Fit',
      difficulty: 'easy',
      hints: ['Show genuine research', 'Connect to personal values', 'Be specific about products'],
    },
    {
      question: `How do you see the role of ${role} evolving at ${companyName} over the next 2-3 years?`,
      category: 'Vision',
      difficulty: 'medium',
      hints: ['Show industry knowledge', 'Demonstrate strategic thinking', 'Relate to company roadmap'],
    },
    {
      question: `Where do you see yourself in 5 years, and how does this role at ${companyName} fit into that path?`,
      category: 'Career Goals',
      difficulty: 'easy',
      hints: ['Be ambitious but realistic', 'Show commitment', 'Align with company growth'],
    },
  ];

  let questions: InterviewQuestion[] = [];

  if (type === 'behavioral') {
    questions = shuffleAndSlice(behavioralQuestions, 10);
  } else if (type === 'technical') {
    const techPool =
      technicalQuestions[role] || technicalQuestions['default'];
    questions = shuffleAndSlice([...techPool, ...technicalQuestions['default']], 10);
  } else {
    // mixed
    const behavioral = shuffleAndSlice(behavioralQuestions, 4);
    const techPool = technicalQuestions[role] || technicalQuestions['default'];
    const technical = shuffleAndSlice([...techPool, ...technicalQuestions['default']], 4);
    const company = shuffleAndSlice(companySpecificQuestions, 2);
    questions = [...behavioral, ...technical, ...company];
  }

  return questions.slice(0, 10);
};

// ─── Answer Scoring ───────────────────────────────────────────────────────────

export const scoreAnswer = async (
  question: string,
  answer: string,
  category: string
): Promise<AnswerScore> => {
  await delay(700);

  const wordCount = answer.trim().split(/\s+/).length;
  const hasNumbers = /\d+/.test(answer);
  const hasActionVerbs = /(led|built|designed|implemented|improved|reduced|increased|created|managed|delivered)/i.test(answer);
  const hasStar = /(situation|task|action|result|we|team|problem|challenge|outcome)/i.test(answer);

  // Score based on answer quality signals
  let baseScore = 50;
  if (wordCount > 100) baseScore += 10;
  if (wordCount > 200) baseScore += 10;
  if (hasNumbers) baseScore += 12;
  if (hasActionVerbs) baseScore += 8;
  if (hasStar) baseScore += 10;

  const score = Math.min(100, Math.max(30, baseScore + randomBetween(-5, 5)));

  const starSituation = randomBetween(score - 15, score + 5);
  const starTask = randomBetween(score - 10, score + 5);
  const starAction = randomBetween(score - 5, score + 10);
  const starResult = hasNumbers ? randomBetween(score, score + 15) : randomBetween(score - 20, score);

  const clamp = (n: number) => Math.min(100, Math.max(0, n));

  const feedbackPositive = [
    'Good use of the STAR framework to structure your response.',
    'You clearly articulated your role and responsibilities.',
    'Strong action verbs demonstrate ownership of the outcome.',
    'You demonstrated clear problem-solving methodology.',
  ];

  const feedbackImprovements = [
    hasNumbers ? null : 'Quantify your impact with specific metrics (%, $, time saved, users impacted)',
    wordCount < 100 ? 'Expand your answer with more context about the situation and your specific actions' : null,
    !hasActionVerbs ? 'Use stronger action verbs: spearheaded, architected, orchestrated, delivered' : null,
    'End with a clear, measurable result that demonstrates business impact',
    'Mention what you learned and how it influenced your future approach',
  ].filter(Boolean) as string[];

  const idealAnswer = generateIdealAnswer(question, category);

  const techKeywords = ['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker', 'API', 'database', 'performance', 'scalability'];
  const softKeywords = ['collaboration', 'leadership', 'stakeholders', 'team', 'deadline', 'priority', 'communication'];
  const allKws = [...techKeywords, ...softKeywords];

  const keywordsUsed = allKws.filter((kw) =>
    answer.toLowerCase().includes(kw.toLowerCase())
  );
  const missedKeywords = allKws
    .filter((kw) => !keywordsUsed.includes(kw))
    .slice(0, 4);

  return {
    score,
    starBreakdown: {
      situation: clamp(starSituation),
      task: clamp(starTask),
      action: clamp(starAction),
      result: clamp(starResult),
    },
    feedback: pickRandom(feedbackPositive),
    strengths: shuffleAndSlice(feedbackPositive, 2),
    improvements: feedbackImprovements.slice(0, 3),
    idealAnswer,
    keywordsUsed,
    missedKeywords,
  };
};

const generateIdealAnswer = (question: string, category: string): string => {
  const templates: Record<string, string> = {
    Leadership:
      'In my role at [Company], I was tasked with leading a team of 5 engineers to migrate our monolithic application to microservices. The challenge was a tight 3-month deadline with zero downtime. I established weekly syncs, created a risk register, and assigned clear ownership. I resolved conflicts by facilitating data-driven discussions. We delivered on time, reduced deployment time by 80%, and achieved 99.9% uptime. The team velocity increased by 35% in the quarter following the migration.',
    'Problem Solving':
      'We experienced a critical production outage affecting 50,000 users during peak hours. I immediately formed a war room with infrastructure and backend engineers. I led the RCA (root cause analysis) while another engineer monitored metrics. We identified a memory leak in our caching layer introduced 3 hours prior. I rolled back the deployment, confirmed service restoration in 12 minutes, and led a blameless post-mortem. We implemented automated canary deployments to prevent similar incidents, reducing production incidents by 60%.',
    'System Design':
      'I would design this using a layered architecture. At the API layer, I would use a load balancer with auto-scaling. For the core service, I would implement a write-through cache using Redis with a 24-hour TTL. The primary database would be PostgreSQL for consistency, with read replicas for scaling reads. For high-traffic scenarios, I would introduce a message queue (Kafka) to decouple writes. Monitoring via Prometheus/Grafana with alerting on p99 latency. This architecture can handle 10K RPS with horizontal scaling.',
    default:
      'In my previous role, I faced a similar challenge. I started by breaking down the problem into smaller components and identifying dependencies. I collaborated with relevant stakeholders to align on requirements and constraints. I then implemented a solution iteratively, validating at each step. The result was a 40% improvement in efficiency and positive feedback from the team. I documented the process so others could benefit from the approach.',
  };

  return templates[category] || templates.default;
};

// ─── Skill Gap Analysis ───────────────────────────────────────────────────────

export const analyzeSkillGap = async (
  userSkills: Array<{ name: string; proficiency: number }>,
  targetCompany: string,
  targetRole: string
): Promise<SkillGapAnalysis> => {
  await delay(900);

  const companyRequirements: Record<string, Record<string, number>> = {
    Google: { TypeScript: 4, 'System Design': 5, Python: 4, 'Data Structures': 5, Kubernetes: 3, 'Distributed Systems': 4 },
    Meta: { React: 5, 'System Design': 5, Python: 4, 'GraphQL': 3, 'A/B Testing': 4 },
    Microsoft: { TypeScript: 4, Azure: 4, 'C#': 3, 'System Design': 4, 'Microservices': 4 },
    Amazon: { Java: 4, AWS: 5, 'System Design': 5, 'Distributed Systems': 4, Python: 3 },
    default: { JavaScript: 3, TypeScript: 3, React: 3, 'Node.js': 3, 'System Design': 3, Docker: 2, AWS: 3 },
  };

  const requirements = companyRequirements[targetCompany] || companyRequirements['default'];

  const criticalGaps: SkillGap[] = [];
  const importantGaps: SkillGap[] = [];
  const niceToHaveGaps: SkillGap[] = [];

  const userSkillMap = new Map(userSkills.map((s) => [s.name, s.proficiency]));

  Object.entries(requirements).forEach(([skill, required]) => {
    const current = userSkillMap.get(skill) || 0;
    const gap = required - current;

    if (gap <= 0) return;

    const resources = getSkillResources(skill);
    const skillGap: SkillGap = {
      skill,
      currentLevel: current,
      requiredLevel: required,
      gap,
      resources,
      priority: gap >= 3 ? 'critical' : gap >= 2 ? 'important' : 'nice-to-have',
    };

    if (gap >= 3) {
      criticalGaps.push(skillGap);
    } else if (gap >= 2) {
      importantGaps.push(skillGap);
    } else {
      niceToHaveGaps.push(skillGap);
    }
  });

  const totalGap = [...criticalGaps, ...importantGaps, ...niceToHaveGaps].length;
  const overallReadiness = Math.max(20, 100 - totalGap * 8 - criticalGaps.length * 5);

  return {
    overallReadiness,
    criticalGaps,
    importantGaps,
    niceToHaveGaps,
    strengths: userSkills
      .filter((s) => s.proficiency >= 4)
      .map((s) => s.name)
      .slice(0, 5),
    estimatedLearningTime:
      criticalGaps.length > 3
        ? '6-9 months'
        : criticalGaps.length > 1
        ? '3-6 months'
        : '1-3 months',
    topRecommendations: [
      `Focus on ${criticalGaps[0]?.skill || 'System Design'} as it is the most critical gap`,
      `Build 2-3 portfolio projects demonstrating ${targetRole} skills`,
      `Practice LeetCode medium/hard problems for ${targetCompany} interviews`,
      'Contribute to open-source projects to showcase real-world coding ability',
      `Study ${targetCompany}'s engineering blog to understand their technical culture`,
    ],
  };
};

const getSkillResources = (skill: string): string[] => {
  const resources: Record<string, string[]> = {
    'System Design': [
      'Designing Data-Intensive Applications (Book)',
      'System Design Primer (GitHub)',
      'ByteByteGo Newsletter',
    ],
    TypeScript: ['TypeScript Handbook (Official Docs)', 'Matt Pocock TypeScript Tutorials', 'Execute Program'],
    React: ['React Docs (react.dev)', 'Epic React by Kent C. Dodds', 'Josh Comeau CSS for JS'],
    AWS: ['AWS Free Tier + Hands-on Labs', 'AWS Solutions Architect Course', 'Cloud Guru Platform'],
    Python: ['Python.org Official Tutorial', 'Fluent Python (Book)', 'Real Python Website'],
    default: [`${skill} Official Documentation`, `${skill} Udemy Course`, `${skill} on YouTube`],
  };

  return resources[skill] || resources.default;
};

// ─── Roadmap Generation ───────────────────────────────────────────────────────

export const generateRoadmap = async (
  targetRole: string,
  currentLevel: string,
  timelineMonths: number
): Promise<RoadmapData> => {
  await delay(1000);

  const totalWeeks = timelineMonths * 4;

  const milestoneTemplates: Record<string, Milestone[]> = {
    'Software Engineer': [
      {
        id: '1',
        title: 'Foundation & Core Skills',
        description: 'Master the fundamental programming concepts and data structures needed for interviews',
        weekStart: 1,
        weekEnd: Math.floor(totalWeeks * 0.2),
        skills: ['Data Structures', 'Algorithms', 'Time/Space Complexity', 'Git & Version Control'],
        tasks: [
          'Complete 50 LeetCode easy problems',
          'Review array, linked list, tree, graph implementations',
          'Study Big-O notation deeply',
          'Set up GitHub profile with pinned repositories',
        ],
        completed: false,
        progress: 0,
      },
      {
        id: '2',
        title: 'Technical Skills Deep Dive',
        description: 'Build expertise in the core technologies required for the target role',
        weekStart: Math.floor(totalWeeks * 0.2) + 1,
        weekEnd: Math.floor(totalWeeks * 0.5),
        skills: ['React/TypeScript', 'Node.js/Express', 'PostgreSQL', 'REST APIs', 'Testing'],
        tasks: [
          'Build a full-stack project from scratch',
          'Implement JWT authentication system',
          'Write unit and integration tests',
          'Deploy project to AWS or Vercel',
          'Complete 30 LeetCode medium problems',
        ],
        completed: false,
        progress: 0,
      },
      {
        id: '3',
        title: 'System Design & Architecture',
        description: 'Learn how to design scalable distributed systems for senior-level interviews',
        weekStart: Math.floor(totalWeeks * 0.5) + 1,
        weekEnd: Math.floor(totalWeeks * 0.7),
        skills: ['Distributed Systems', 'Caching', 'Load Balancing', 'Microservices', 'Message Queues'],
        tasks: [
          'Study 20 system design problems (URL shortener, Twitter, etc.)',
          'Read "Designing Data-Intensive Applications" chapters 1-6',
          'Practice drawing architecture diagrams',
          'Implement a mini distributed system project',
        ],
        completed: false,
        progress: 0,
      },
      {
        id: '4',
        title: 'Interview Preparation & Portfolio',
        description: 'Polish your interview skills, resume, and professional presence',
        weekStart: Math.floor(totalWeeks * 0.7) + 1,
        weekEnd: Math.floor(totalWeeks * 0.85),
        skills: ['Behavioral Interviews', 'Resume Writing', 'LinkedIn Optimization', 'Mock Interviews'],
        tasks: [
          'Prepare 20 STAR-format behavioral stories',
          'Optimize resume with ATS keywords',
          'Complete 5 mock interviews',
          'Build 2-3 showcase portfolio projects',
          'Reach out to 10 engineers at target companies',
        ],
        completed: false,
        progress: 0,
      },
      {
        id: '5',
        title: 'Active Job Search & Negotiations',
        description: 'Execute job search strategy and negotiate offers confidently',
        weekStart: Math.floor(totalWeeks * 0.85) + 1,
        weekEnd: totalWeeks,
        skills: ['Networking', 'Salary Negotiation', 'Technical Interviews', 'Offer Evaluation'],
        tasks: [
          'Apply to 5-10 companies per week',
          'Schedule informational interviews with engineers',
          'Practice system design with peers',
          'Research market salary ranges',
          'Prepare negotiation talking points',
        ],
        completed: false,
        progress: 0,
      },
    ],
  };

  const milestones = milestoneTemplates[targetRole] || milestoneTemplates['Software Engineer'];

  // Adjust weeks based on timeline
  const adjustedMilestones = milestones.map((m) => ({
    ...m,
    weekStart: Math.max(1, Math.round((m.weekStart / (milestones[milestones.length - 1].weekEnd)) * totalWeeks)),
    weekEnd: Math.round((m.weekEnd / (milestones[milestones.length - 1].weekEnd)) * totalWeeks),
  }));

  return {
    title: `${targetRole} Roadmap: ${currentLevel} to Hired`,
    description: `A structured ${timelineMonths}-month learning path to land your ${targetRole} role. This roadmap is tailored to your current level and adjusts based on your progress.`,
    totalDurationWeeks: totalWeeks,
    milestones: adjustedMilestones,
    resources: [
      { title: 'LeetCode Premium', type: 'Platform', url: 'https://leetcode.com', duration: 'Daily 1-2 hours' },
      { title: 'Designing Data-Intensive Applications', type: 'Book', duration: '4-6 weeks to complete' },
      { title: 'AWS Free Tier', type: 'Cloud Platform', url: 'https://aws.amazon.com/free', duration: 'Project-based' },
      { title: 'System Design Primer', type: 'GitHub Repo', url: 'https://github.com/donnemartin/system-design-primer', duration: '2-3 weeks' },
      { title: 'Pramp Mock Interviews', type: 'Platform', url: 'https://pramp.com', duration: 'Weekly practice' },
    ],
    tips: [
      'Consistency beats intensity — 2 hours daily is better than 14 hours on weekends',
      'Build real projects and deploy them; employers want to see live URLs',
      'Start applying earlier than you feel ready — interviews give you feedback',
      'Track your progress weekly and adjust the plan based on energy and results',
      'Join communities (Discord, Slack, Reddit) for accountability and referrals',
    ],
  };
};

// ─── Job Match ────────────────────────────────────────────────────────────────

export const matchJob = async (
  resumeContent: unknown,
  jobDescription: string
): Promise<JobMatchResult> => {
  await delay(700);

  const jobWords = jobDescription.toLowerCase().split(/\s+/);

  const commonTechSkills = ['react', 'typescript', 'javascript', 'python', 'node', 'aws', 'docker', 'sql', 'git', 'rest', 'graphql', 'kubernetes', 'java', 'postgresql', 'mongodb'];
  const commonSoftSkills = ['communication', 'leadership', 'collaboration', 'agile', 'scrum', 'problem-solving'];

  const allKeywords = [...commonTechSkills, ...commonSoftSkills];
  const jobKeywords = allKeywords.filter((kw) => jobWords.includes(kw));

  const matchedSkills = shuffleAndSlice(jobKeywords, randomBetween(4, Math.max(4, jobKeywords.length)));
  const missingSkills = allKeywords.filter((s) => !matchedSkills.includes(s)).slice(0, randomBetween(3, 6));

  const skillsScore = randomBetween(60, 90);
  const experienceScore = randomBetween(55, 85);
  const keywordsScore = randomBetween(50, 80);
  const educationScore = randomBetween(70, 95);

  const matchPercentage = Math.round(
    skillsScore * 0.4 + experienceScore * 0.3 + keywordsScore * 0.2 + educationScore * 0.1
  );

  return {
    matchPercentage,
    matchedSkills: matchedSkills.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    missingSkills: missingSkills.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    keywordsFound: matchedSkills,
    keywordsMissing: missingSkills,
    experienceMatch: experienceScore >= 75 ? 'Strong Match' : experienceScore >= 60 ? 'Partial Match' : 'Gap Detected',
    recommendation:
      matchPercentage >= 75
        ? 'Excellent match! Apply immediately and highlight your matched skills in the cover letter.'
        : matchPercentage >= 55
        ? 'Good match with room to grow. Address missing skills in your cover letter and show willingness to learn.'
        : 'Partial match. Consider upskilling in the critical gaps before applying, or tailor your resume more aggressively.',
    breakdown: {
      skills: skillsScore,
      experience: experienceScore,
      keywords: keywordsScore,
      education: educationScore,
    },
  };
};

// ─── LinkedIn Post Generator ──────────────────────────────────────────────────

export const generateLinkedInPost = async (
  achievement: string,
  tone: string
): Promise<LinkedInPost> => {
  await delay(600);

  const toneTemplates: Record<string, string[]> = {
    professional: [
      `Excited to share a recent win: ${achievement}\n\nThis accomplishment reinforced a key insight — consistent execution and cross-functional collaboration are the foundation of impactful work.\n\nKey takeaways:\n✅ Set clear, measurable goals from day one\n✅ Communicate blockers early and often\n✅ Celebrate the team, not just the outcome\n\nLooking forward to applying these lessons to the next challenge.\n\nWhat strategies have helped you deliver meaningful results? I'd love to hear your thoughts. 👇`,
      `Milestone achieved: ${achievement}\n\nThe road wasn't linear, but the destination was worth every pivot.\n\nHere's what I learned:\n• Clarity of purpose accelerates decision-making\n• Small, daily actions compound into major outcomes\n• The best teams run toward problems, not away from them\n\nProud of the work. Even prouder of the process.\n\n#Engineering #TechLeadership #GrowthMindset`,
    ],
    casual: [
      `Something cool happened recently — ${achievement} 🎉\n\nHonestly didn't think we'd pull it off at first, but here we are!\n\nBiggest lesson? When you stop waiting for perfect conditions and just start, momentum builds fast.\n\nShoutout to my team for making it happen 🙌\n\nWhat's a recent win you're proud of? Drop it in the comments!`,
      `Real talk: ${achievement} and I'm genuinely pumped about it 🚀\n\nMonths of late nights, pivots, and "are we sure about this?" moments — all worth it.\n\nNot every project goes smoothly, but that's kind of the point, right? Growth lives in the messy middle.\n\nThanks to everyone who supported the journey. You know who you are 💙\n\n#BuildInPublic #TechLife`,
    ],
    inspirational: [
      `${achievement} — and this one means more than the metric.\n\nBecause it started with a problem nobody wanted to solve.\n\nIt required believing the effort was worth it before we had proof.\n\nAnd it demanded that we keep going when the easy path was to stop.\n\nIf you're in the middle of something hard right now, keep going.\nThe milestone is on the other side of persistence.\n\n✨ Dream big. Execute relentlessly. Celebrate together.\n\n#Leadership #Innovation #NeverSettle`,
    ],
    storytelling: [
      `Six months ago, I almost gave up on this.\n\n${achievement} — but the real story started with failure.\n\nWeek 1: The initial approach failed completely.\nWeek 4: We scrapped everything and started over.\nWeek 8: A team member's wild idea changed everything.\nWeek 16: We shipped it. Then it worked. Then it really worked.\n\nThe lesson? The breakthrough rarely comes on a straight line.\n\nWhat's a project that taught you more through failure than success? 👇\n\n#EngineeringLife #LessonsLearned #TechIndustry`,
    ],
  };

  const posts = toneTemplates[tone] || toneTemplates['professional'];
  const content = pickRandom(posts);

  const hashtagPool = [
    '#SoftwareEngineering', '#TechCareer', '#CareerGrowth', '#BuildInPublic',
    '#Leadership', '#Innovation', '#ProductDevelopment', '#OpenToWork',
    '#TechCommunity', '#WebDevelopment', '#FullStack', '#Engineering',
    '#GrowthMindset', '#JobSearch', '#CodeNewbie', '#100DaysOfCode',
  ];

  return {
    content,
    hashtags: shuffleAndSlice(hashtagPool, 5),
    characterCount: content.length,
    engagementTips: [
      'Post between 8-10 AM or 5-7 PM Tuesday-Thursday for maximum reach',
      'Reply to every comment within the first hour to boost algorithm distribution',
      'Use 3-5 hashtags max — LinkedIn penalizes posts with too many',
      'Tag relevant people (with their permission) to extend organic reach',
      'End with a question to drive comments and engagement',
    ],
    alternativeVersions: [
      'Try the "Contrarian take" angle: Start with an assumption most people have wrong about your topic',
      'Try the "Before & After" format: Show exactly what changed and by how much',
      'Try the "Lessons in numbers" format: "5 things I learned from shipping this feature"',
    ],
  };
};

// ─── Extract Achievements ─────────────────────────────────────────────────────

export const extractAchievements = async (
  resumeContent: unknown
): Promise<Achievement[]> => {
  await delay(500);

  return [
    {
      text: 'Reduced API response time by 67% through database query optimization and Redis caching',
      metrics: ['67% performance improvement', '3s → 1s response time', '100K daily requests served'],
      impact: 'High - directly improved user experience and reduced infrastructure costs',
      category: 'Performance',
    },
    {
      text: 'Led migration of monolithic application to microservices architecture serving 500K users',
      metrics: ['500K users impacted', '0 downtime during migration', '40% faster deployments post-migration'],
      impact: 'High - strategic technical initiative with long-term scalability benefits',
      category: 'Architecture',
    },
    {
      text: 'Implemented automated CI/CD pipeline reducing deployment time from 2 hours to 15 minutes',
      metrics: ['87% time reduction', '2 hours → 15 minutes', '30+ deployments per week enabled'],
      impact: 'Medium - increased team velocity and reduced manual error risk',
      category: 'DevOps',
    },
    {
      text: 'Mentored 4 junior developers, 3 of whom were promoted within 12 months',
      metrics: ['4 developers mentored', '75% promotion rate', '12-month timeframe'],
      impact: 'High - talent development and team capability building',
      category: 'Leadership',
    },
    {
      text: 'Built real-time notification system handling 1M+ events daily with 99.9% uptime',
      metrics: ['1M+ daily events', '99.9% uptime SLA', 'P99 latency under 200ms'],
      impact: 'High - critical infrastructure enabling core product feature',
      category: 'Scalability',
    },
  ];
};

// ─── Utility ──────────────────────────────────────────────────────────────────

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
