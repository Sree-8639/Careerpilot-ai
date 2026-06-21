import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // ─── Skills ───────────────────────────────────────────────────────────────

  const skillsData = [
    // Languages
    { name: 'JavaScript', category: 'Language' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Python', category: 'Language' },
    { name: 'Java', category: 'Language' },
    { name: 'Go', category: 'Language' },
    { name: 'Rust', category: 'Language' },
    { name: 'C++', category: 'Language' },
    { name: 'C#', category: 'Language' },
    // Frontend
    { name: 'React', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Redux', category: 'Frontend' },
    // Backend
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express', category: 'Backend' },
    { name: 'FastAPI', category: 'Backend' },
    { name: 'Django', category: 'Backend' },
    { name: 'Spring Boot', category: 'Backend' },
    { name: 'GraphQL', category: 'Backend' },
    { name: 'REST API', category: 'Backend' },
    // Database
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
    { name: 'Redis', category: 'Database' },
    { name: 'Elasticsearch', category: 'Database' },
    { name: 'Prisma', category: 'Database' },
    // Cloud & DevOps
    { name: 'AWS', category: 'Cloud' },
    { name: 'GCP', category: 'Cloud' },
    { name: 'Azure', category: 'Cloud' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'CI/CD', category: 'DevOps' },
    { name: 'Terraform', category: 'DevOps' },
    { name: 'Linux', category: 'DevOps' },
    // Architecture
    { name: 'System Design', category: 'Architecture' },
    { name: 'Microservices', category: 'Architecture' },
    { name: 'Distributed Systems', category: 'Architecture' },
    { name: 'Event-Driven Architecture', category: 'Architecture' },
    // Tools
    { name: 'Git', category: 'Tools' },
    { name: 'GitHub Actions', category: 'Tools' },
    { name: 'Jira', category: 'Tools' },
    { name: 'Figma', category: 'Tools' },
    // Soft Skills
    { name: 'Team Leadership', category: 'Soft Skills' },
    { name: 'Communication', category: 'Soft Skills' },
    { name: 'Agile/Scrum', category: 'Soft Skills' },
    { name: 'Problem Solving', category: 'Soft Skills' },
    // Data & ML
    { name: 'Machine Learning', category: 'Data Science' },
    { name: 'Data Analysis', category: 'Data Science' },
    { name: 'TensorFlow', category: 'Data Science' },
    { name: 'PyTorch', category: 'Data Science' },
    { name: 'SQL', category: 'Data Science' },
  ];

  console.log('📚 Seeding skills...');
  const createdSkills: Record<string, string> = {};

  for (const skillData of skillsData) {
    const skill = await prisma.skill.upsert({
      where: { name: skillData.name },
      update: {},
      create: skillData,
    });
    createdSkills[skill.name] = skill.id;
  }

  console.log(`✅ Created ${Object.keys(createdSkills).length} skills`);

  // ─── Companies ────────────────────────────────────────────────────────────

  const companiesData = [
    {
      name: 'Google',
      tier: 'FAANG',
      requirements: [
        { skillName: 'System Design', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Python', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Distributed Systems', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'TypeScript', role: 'Software Engineer', importance: 'important' },
        { skillName: 'Kubernetes', role: 'Software Engineer', importance: 'important' },
        { skillName: 'Problem Solving', role: 'Software Engineer', importance: 'critical' },
      ],
    },
    {
      name: 'Meta',
      tier: 'FAANG',
      requirements: [
        { skillName: 'React', role: 'Frontend Engineer', importance: 'critical' },
        { skillName: 'System Design', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Python', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'GraphQL', role: 'Software Engineer', importance: 'important' },
        { skillName: 'TypeScript', role: 'Frontend Engineer', importance: 'critical' },
      ],
    },
    {
      name: 'Amazon',
      tier: 'FAANG',
      requirements: [
        { skillName: 'AWS', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'System Design', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Java', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Distributed Systems', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Problem Solving', role: 'Software Engineer', importance: 'critical' },
      ],
    },
    {
      name: 'Microsoft',
      tier: 'FAANG',
      requirements: [
        { skillName: 'TypeScript', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Azure', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'C#', role: 'Software Engineer', importance: 'important' },
        { skillName: 'System Design', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Microservices', role: 'Software Engineer', importance: 'important' },
      ],
    },
    {
      name: 'Apple',
      tier: 'FAANG',
      requirements: [
        { skillName: 'System Design', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Python', role: 'Software Engineer', importance: 'important' },
        { skillName: 'Distributed Systems', role: 'Software Engineer', importance: 'critical' },
      ],
    },
    {
      name: 'Netflix',
      tier: 'Unicorn',
      requirements: [
        { skillName: 'Java', role: 'Backend Engineer', importance: 'critical' },
        { skillName: 'Microservices', role: 'Backend Engineer', importance: 'critical' },
        { skillName: 'AWS', role: 'Backend Engineer', importance: 'important' },
        { skillName: 'System Design', role: 'Backend Engineer', importance: 'critical' },
        { skillName: 'Distributed Systems', role: 'Backend Engineer', importance: 'critical' },
      ],
    },
    {
      name: 'Stripe',
      tier: 'Unicorn',
      requirements: [
        { skillName: 'Ruby', role: 'Software Engineer', importance: 'important' },
        { skillName: 'TypeScript', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Node.js', role: 'Software Engineer', importance: 'important' },
        { skillName: 'PostgreSQL', role: 'Software Engineer', importance: 'important' },
        { skillName: 'System Design', role: 'Software Engineer', importance: 'critical' },
      ],
    },
    {
      name: 'Airbnb',
      tier: 'Unicorn',
      requirements: [
        { skillName: 'React', role: 'Frontend Engineer', importance: 'critical' },
        { skillName: 'TypeScript', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Node.js', role: 'Backend Engineer', importance: 'important' },
        { skillName: 'System Design', role: 'Software Engineer', importance: 'critical' },
      ],
    },
    {
      name: 'Infosys',
      tier: 'MNC',
      requirements: [
        { skillName: 'Java', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'SQL', role: 'Software Engineer', importance: 'important' },
        { skillName: 'REST API', role: 'Software Engineer', importance: 'important' },
        { skillName: 'Agile/Scrum', role: 'Software Engineer', importance: 'important' },
      ],
    },
    {
      name: 'TCS',
      tier: 'MNC',
      requirements: [
        { skillName: 'Java', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'SQL', role: 'Software Engineer', importance: 'critical' },
        { skillName: 'Communication', role: 'Software Engineer', importance: 'important' },
      ],
    },
  ];

  console.log('🏢 Seeding companies...');

  for (const companyData of companiesData) {
    const company = await prisma.company.upsert({
      where: { name: companyData.name },
      update: {},
      create: {
        name: companyData.name,
        tier: companyData.tier,
      },
    });

    for (const req of companyData.requirements) {
      const skillId = createdSkills[req.skillName];
      if (!skillId) continue;

      await prisma.companySkillRequirement.upsert({
        where: {
          id: `${company.id}-${skillId}-${req.role}`,
        },
        update: {},
        create: {
          companyId: company.id,
          skillId,
          role: req.role,
          importance: req.importance,
        },
      }).catch(() => {
        // Ignore duplicate errors
      });
    }
  }

  console.log(`✅ Created ${companiesData.length} companies with requirements`);

  // ─── Demo User ────────────────────────────────────────────────────────────

  console.log('👤 Seeding demo user...');

  const demoPassword = await bcrypt.hash('demo123', 12);

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@careerpilot.ai' },
    update: {},
    create: {
      email: 'demo@careerpilot.ai',
      password: demoPassword,
      fullName: 'Alex Johnson',
      role: 'student',
      bio: 'Full-stack developer passionate about building scalable applications. Looking for opportunities at top tech companies.',
      location: 'San Francisco, CA',
      targetRole: 'Senior Software Engineer',
      targetCompany: 'Google',
      experienceLevel: 'mid',
    },
  });

  // Add skills to demo user
  const demoSkills = [
    { name: 'React', proficiency: 4 },
    { name: 'TypeScript', proficiency: 3 },
    { name: 'Node.js', proficiency: 4 },
    { name: 'PostgreSQL', proficiency: 3 },
    { name: 'Docker', proficiency: 2 },
    { name: 'AWS', proficiency: 2 },
    { name: 'System Design', proficiency: 2 },
    { name: 'Python', proficiency: 3 },
  ];

  for (const skillData of demoSkills) {
    const skillId = createdSkills[skillData.name];
    if (!skillId) continue;

    await prisma.userSkill.upsert({
      where: {
        userId_skillId: { userId: demoUser.id, skillId },
      },
      update: {},
      create: {
        userId: demoUser.id,
        skillId,
        proficiency: skillData.proficiency,
      },
    });
  }

  // Create a demo resume
  const demoResume = await prisma.resume.upsert({
    where: { id: 'demo-resume-id-00000000-0000-0000' },
    update: {},
    create: {
      id: 'demo-resume-id-00000000-0000-0000',
      userId: demoUser.id,
      title: 'Software Engineer Resume',
      template: 'modern',
      isDefault: true,
      atsScore: 74,
      content: {
        personalInfo: {
          name: 'Alex Johnson',
          email: 'demo@careerpilot.ai',
          phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA',
          linkedin: 'linkedin.com/in/alexjohnson',
          github: 'github.com/alexjohnson',
        },
        summary:
          'Full-stack software engineer with 4+ years of experience building scalable web applications using React, Node.js, and TypeScript. Passionate about clean code, performance optimization, and developer experience.',
        experience: [
          {
            company: 'TechStartup Inc.',
            title: 'Senior Frontend Engineer',
            startDate: '2022-01',
            endDate: 'Present',
            bullets: [
              'Built and maintained React component library used by 8 engineering teams',
              'Reduced bundle size by 45% through code splitting and tree shaking',
              'Led migration from JavaScript to TypeScript across 200K+ line codebase',
            ],
          },
          {
            company: 'WebAgency Co.',
            title: 'Full-Stack Developer',
            startDate: '2020-06',
            endDate: '2021-12',
            bullets: [
              'Developed RESTful APIs using Node.js and Express serving 50K daily users',
              'Designed PostgreSQL database schemas for multi-tenant SaaS application',
              'Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes',
            ],
          },
        ],
        education: [
          {
            institution: 'University of California, Berkeley',
            degree: 'B.S. Computer Science',
            year: '2020',
            gpa: '3.7',
          },
        ],
        skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Git'],
      },
    },
  }).catch(() => prisma.resume.findFirst({ where: { userId: demoUser.id } }));

  console.log('✅ Demo user created');
  console.log(`   Email: demo@careerpilot.ai`);
  console.log(`   Password: demo123`);
  console.log(`   Resume ID: ${demoResume?.id}`);

  console.log('\n🎉 Database seeding completed successfully!');
  console.log('\n📝 Summary:');
  console.log(`   • ${skillsData.length} skills seeded`);
  console.log(`   • ${companiesData.length} companies seeded`);
  console.log('   • 1 demo user created (demo@careerpilot.ai / demo123)');
}

main()
  .catch((error) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
