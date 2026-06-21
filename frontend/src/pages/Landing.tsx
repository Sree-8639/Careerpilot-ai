import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  FileText,
  MessageSquare,
  BarChart3,
  Map,
  Briefcase,
  TrendingUp,
  ArrowRight,
  Star,
  Zap,
  CheckCircle,
  Users,
  Award,
  Building2,
  ChevronRight,
  Sparkles,
  Target,
  BookOpen,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const features = [
  {
    icon: FileText,
    title: 'AI Resume Builder',
    desc: 'Generate ATS-optimized resumes tailored to your target role. Real-time keyword scoring and formatting checks.',
    color: 'from-indigo-500 to-blue-500',
    glow: 'rgba(99,102,241,0.3)',
    badge: 'Most Popular',
  },
  {
    icon: MessageSquare,
    title: 'Interview Simulator',
    desc: 'Practice with an AI interviewer that gives STAR-method feedback, scores your answers, and suggests improvements.',
    color: 'from-violet-500 to-purple-600',
    glow: 'rgba(139,92,246,0.3)',
    badge: 'AI Powered',
  },
  {
    icon: BarChart3,
    title: 'Skill Gap Analyzer',
    desc: 'Compare your skills against requirements at Google, Amazon, Microsoft, and 200+ top companies.',
    color: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16,185,129,0.3)',
    badge: 'Actionable',
  },
  {
    icon: Map,
    title: 'Career Roadmap',
    desc: 'Get a personalized month-by-month learning plan with curated courses, projects, and certifications.',
    color: 'from-amber-500 to-orange-500',
    glow: 'rgba(245,158,11,0.3)',
    badge: 'Personalized',
  },
  {
    icon: Target,
    title: 'Job Match Engine',
    desc: 'Paste any job description and get a match score, tailored resume edits, and application strategy.',
    color: 'from-pink-500 to-rose-500',
    glow: 'rgba(236,72,153,0.3)',
    badge: 'Intelligent',
  },
  {
    icon: TrendingUp,
    title: 'Analytics Dashboard',
    desc: 'Track your placement readiness score, application pipeline, and career growth with beautiful visualizations.',
    color: 'from-cyan-500 to-blue-500',
    glow: 'rgba(6,182,212,0.3)',
    badge: 'Insights',
  },
];

const stats = [
  { value: '50K+', label: 'Students Placed', icon: Users },
  { value: '95%', label: 'Placement Rate', icon: Award },
  { value: '200+', label: 'Partner Companies', icon: Building2 },
  { value: '4.9/5', label: 'Average Rating', icon: Star },
];

const steps = [
  {
    step: '01',
    title: 'Create Your Profile',
    desc: 'Upload your existing resume or build one from scratch. Our AI analyzes your experience and skills instantly.',
    icon: FileText,
  },
  {
    step: '02',
    title: 'Get AI-Powered Insights',
    desc: 'Receive your placement readiness score, skill gap analysis, and personalized career roadmap in minutes.',
    icon: Zap,
  },
  {
    step: '03',
    title: 'Land Your Dream Job',
    desc: 'Practice interviews, apply with confidence, and track your applications to secure your target role.',
    icon: Target,
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'SDE-2 at Google',
    avatar: 'PS',
    rating: 5,
    text: "CareerPilot's resume analyzer helped me increase my ATS score from 42 to 91. Got my Google offer within 3 months of using the platform!",
    company: 'Google',
  },
  {
    name: 'Arjun Mehta',
    role: 'Product Manager at Microsoft',
    avatar: 'AM',
    rating: 5,
    text: 'The interview simulator is incredible. Practiced over 200 behavioral questions, and the STAR-method feedback was exactly what I needed to clear my PM interviews.',
    company: 'Microsoft',
  },
  {
    name: 'Sneha Gupta',
    role: 'Data Scientist at Amazon',
    avatar: 'SG',
    rating: 5,
    text: "The skill gap analyzer told me exactly what I was missing for my dream role. Followed the roadmap, completed 4 certifications, and cracked Amazon's Data Science team!",
    company: 'Amazon',
  },
];

const FloatingCard: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({
  children,
  className = '',
  delay = 0,
}) => (
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 3 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    className={`bg-white/8 backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-glass-lg ${className}`}
  >
    {children}
  </motion.div>
);

export const Landing: React.FC = () => {
  const featuresRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);

  const featuresInView = useInView(featuresRef, { once: true, margin: '-100px' });
  const stepsInView = useInView(stepsRef, { once: true, margin: '-100px' });
  const testimonialsInView = useInView(testimonialsRef, { once: true, margin: '-100px' });
  const statsInView = useInView(statsRef, { once: true, margin: '-100px' });

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      {/* ─── Navigation ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-gray-950/80 backdrop-blur-xl border-b border-white/8">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg">
              Career<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Pilot</span>
              <span className="ml-1 text-[10px] font-bold text-indigo-400 bg-indigo-500/15 rounded px-1.5 py-0.5">AI</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Success Stories</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/auth"
              className="text-sm text-white/70 hover:text-white transition-colors px-4 py-2"
            >
              Log In
            </Link>
            <Link
              to="/auth?mode=register"
              className="bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold px-5 py-2 rounded-xl hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ─── */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 dot-pattern opacity-40" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-sm text-indigo-300 font-medium mb-6">
                <Sparkles size={14} />
                Powered by Advanced AI · Trusted by 50K+ students
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-6"
            >
              Your AI{' '}
              <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                Career Operating
              </span>
              System
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-xl text-white/60 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Build ATS-beating resumes, ace interviews with AI coaching, close skill gaps, 
              and land your dream job at top companies — all in one platform.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                to="/auth?mode=register"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold px-8 py-4 rounded-2xl text-lg hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] transition-all duration-300"
              >
                Start for Free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 bg-white/8 border border-white/15 text-white font-semibold px-8 py-4 rounded-2xl text-lg hover:bg-white/12 transition-all duration-300"
              >
                See How It Works
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              {['No credit card required', 'Free forever plan', 'Setup in 2 minutes'].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-sm text-white/50">
                  <CheckCircle size={14} className="text-emerald-400 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — floating cards */}
          <div className="relative hidden lg:block">
            <div className="relative h-[500px]">
              {/* Main card */}
              <FloatingCard className="absolute top-0 left-8 right-8 z-20" delay={0}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                    <Zap size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Placement Readiness</p>
                    <p className="text-xs text-white/40">Updated just now</p>
                  </div>
                  <div className="ml-auto text-2xl font-black text-indigo-400">87%</div>
                </div>
                <div className="w-full h-2 bg-white/8 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '87%' }}
                    transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  />
                </div>
                <div className="flex gap-2 mt-3">
                  {['Resume ✅', 'Skills ✅', 'Interview 🔥'].map((tag) => (
                    <span key={tag} className="text-xs bg-white/8 rounded-lg px-2 py-1 text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>
              </FloatingCard>

              {/* Interview feedback card */}
              <FloatingCard className="absolute top-48 -left-4 w-64 z-10" delay={0.5}>
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare size={16} className="text-violet-400" />
                  <span className="text-xs font-semibold text-white">Interview Score</span>
                </div>
                <p className="text-3xl font-black text-white mb-1">8.4<span className="text-sm text-white/40">/10</span></p>
                <p className="text-xs text-emerald-400 flex items-center gap-1">
                  <TrendingUp size={11} /> +1.2 from last session
                </p>
              </FloatingCard>

              {/* Job match card */}
              <FloatingCard className="absolute top-52 right-0 w-60 z-10" delay={1}>
                <div className="flex items-center gap-2 mb-2">
                  <Building2 size={16} className="text-blue-400" />
                  <span className="text-xs font-semibold text-white">New Job Match</span>
                </div>
                <p className="text-sm font-bold text-white">Software Engineer</p>
                <p className="text-xs text-white/50">Google · Mountain View, CA</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/8 rounded-full overflow-hidden">
                    <div className="h-full w-[89%] bg-gradient-to-r from-emerald-500 to-green-400 rounded-full" />
                  </div>
                  <span className="text-xs font-bold text-emerald-400">89%</span>
                </div>
              </FloatingCard>

              {/* Skill card */}
              <FloatingCard className="absolute bottom-16 left-4 right-4 z-20" delay={1.5}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen size={15} className="text-amber-400" />
                    <span className="text-xs font-semibold text-white">This Week's Milestone</span>
                  </div>
                  <span className="text-xs text-white/40">2 days left</span>
                </div>
                <p className="text-sm text-white font-medium">Complete System Design Basics</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/8 rounded-full">
                    <div className="h-full w-3/4 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full" />
                  </div>
                  <span className="text-xs text-white/50">75%</span>
                </div>
              </FloatingCard>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats Section ─── */}
      <section ref={statsRef} className="py-16 border-y border-white/8 relative">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial="hidden"
            animate={statsInView ? 'visible' : 'hidden'}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 flex items-center justify-center mx-auto mb-3">
                    <Icon size={22} className="text-indigo-400" />
                  </div>
                  <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
                  <p className="text-sm text-white/50">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── Features Section ─── */}
      <section id="features" ref={featuresRef} className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            animate={featuresInView ? 'visible' : 'hidden'}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-sm text-indigo-300 font-medium mb-4">
                Everything you need
              </span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-4">
              Your complete{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                career toolkit
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-xl text-white/50 max-w-2xl mx-auto">
              Six powerful AI modules working together to take you from job seeker to offer holder.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={featuresInView ? 'visible' : 'hidden'}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:bg-white/8 transition-all duration-300 cursor-pointer"
                  style={{
                    boxShadow: `0 0 0 rgba(0,0,0,0)`,
                  }}
                >
                  {feature.badge && (
                    <span className={`absolute top-4 right-4 text-[10px] font-bold bg-gradient-to-r ${feature.color} text-white px-2 py-0.5 rounded-md`}>
                      {feature.badge}
                    </span>
                  )}
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
                    style={{ boxShadow: `0 8px 20px ${feature.glow}` }}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{feature.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-indigo-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Try it now <ChevronRight size={14} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" ref={stepsRef} className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent" />
        <div className="max-w-5xl mx-auto px-6 relative">
          <motion.div
            initial="hidden"
            animate={stepsInView ? 'visible' : 'hidden'}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-4">
              Get hired in{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                3 simple steps
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-xl text-white/50">
              From profile setup to job offer in weeks, not months.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={stepsInView ? 'visible' : 'hidden'}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8 relative"
          >
            {/* Connector lines */}
            <div className="absolute top-8 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-indigo-500/30 to-violet-500/30 hidden md:block" />

            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.step} variants={fadeUp} className="text-center relative">
                  <div className="relative inline-flex mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-[0_0_25px_rgba(99,102,241,0.4)]">
                      <Icon size={28} className="text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-900 border-2 border-indigo-500 flex items-center justify-center text-xs font-black text-indigo-400">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/50 leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section id="testimonials" ref={testimonialsRef} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            animate={testimonialsInView ? 'visible' : 'hidden'}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-4">
              Students who{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                made it
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-xl text-white/50">
              Real stories from real placements at top companies.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={testimonialsInView ? 'visible' : 'hidden'}
            variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/50 via-violet-950/50 to-indigo-950/50" />
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(99,102,241,0.5)]">
              <Zap size={32} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Ready to launch your{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                dream career?
              </span>
            </h2>
            <p className="text-xl text-white/50 mb-8 max-w-2xl mx-auto">
              Join 50,000+ students who are already using CareerPilot AI to secure their dream jobs.
              Start for free — no credit card needed.
            </p>
            <Link
              to="/auth?mode=register"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold px-10 py-4 rounded-2xl text-lg hover:shadow-[0_0_50px_rgba(99,102,241,0.6)] transition-all duration-300"
            >
              Create Free Account
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="py-12 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <Zap size={14} className="text-white" />
              </div>
              <span className="font-bold text-white">
                Career<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Pilot</span> AI
              </span>
            </div>
            <p className="text-white/30 text-sm text-center">
              © 2025 CareerPilot AI. Built for the next generation of tech professionals.
            </p>
            <div className="flex gap-6 text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
