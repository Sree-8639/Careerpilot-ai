import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FileText,
  MessageSquare,
  BarChart3,
  Map,
  Target,
  TrendingUp,
  Zap,
  ArrowRight,
  Clock,
  CheckCircle,
  Calendar,
  Award,
  Briefcase,
  BookOpen,
  Star,
  ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { ScoreRing } from '../components/ui/ScoreRing';
import { Card } from '../components/ui/Card';
import { Progress } from '../components/ui/Progress';
import { Badge } from '../components/ui/Badge';
import { RadarChart } from '../components/charts/RadarChart';
import { format } from 'date-fns';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const statCards = [
  { label: 'Resume Score', value: 82, suffix: '%', icon: FileText, color: 'text-indigo-400', bg: 'bg-indigo-500/15', change: '+8' },
  { label: 'Interview Score', value: 7.8, suffix: '/10', icon: MessageSquare, color: 'text-violet-400', bg: 'bg-violet-500/15', change: '+0.4' },
  { label: 'Skills Matched', value: 73, suffix: '%', icon: BarChart3, color: 'text-emerald-400', bg: 'bg-emerald-500/15', change: '+12' },
  { label: 'Applications', value: 14, suffix: '', icon: Briefcase, color: 'text-amber-400', bg: 'bg-amber-500/15', change: '+3' },
];

const quickActions = [
  { label: 'Build Resume', icon: FileText, path: '/resume-builder', gradient: 'from-indigo-500 to-blue-600', desc: 'AI-powered builder' },
  { label: 'Analyze Resume', icon: Target, path: '/resume-analyzer', gradient: 'from-violet-500 to-purple-600', desc: 'Get ATS score' },
  { label: 'Mock Interview', icon: MessageSquare, path: '/interview', gradient: 'from-cyan-500 to-blue-500', desc: 'Practice with AI' },
  { label: 'Skill Analysis', icon: BarChart3, path: '/skills', gradient: 'from-emerald-500 to-teal-500', desc: 'Find gaps' },
  { label: 'Career Roadmap', icon: Map, path: '/roadmap', gradient: 'from-amber-500 to-orange-500', desc: 'Plan your path' },
  { label: 'Analytics', icon: TrendingUp, path: '/analytics', gradient: 'from-pink-500 to-rose-500', desc: 'Track progress' },
];

const recentActivity = [
  { action: 'Resume updated', detail: 'Software Engineer v3', time: '2 hours ago', icon: FileText, color: 'text-indigo-400' },
  { action: 'Interview completed', detail: 'Behavioral — Score: 8.2/10', time: '1 day ago', icon: MessageSquare, color: 'text-violet-400' },
  { action: 'Skill gap analyzed', detail: 'vs. Google SWE requirements', time: '2 days ago', icon: BarChart3, color: 'text-emerald-400' },
  { action: 'Job matched', detail: 'SDE-2 at Amazon — 84% match', time: '3 days ago', icon: Briefcase, color: 'text-amber-400' },
  { action: 'Course completed', detail: 'System Design Fundamentals', time: '4 days ago', icon: BookOpen, color: 'text-cyan-400' },
];

const milestones = [
  { title: 'Complete System Design module', due: '2 days', done: false, priority: 'high' as const },
  { title: 'Finish 3 LeetCode problems', due: '3 days', done: false, priority: 'medium' as const },
  { title: 'Update LinkedIn profile', due: '5 days', done: false, priority: 'low' as const },
  { title: 'Record mock interview video', due: '1 week', done: true, priority: 'high' as const },
  { title: 'Apply to 5 target companies', due: '1 week', done: false, priority: 'high' as const },
];

const aiInsights = [
  { tip: 'Add quantifiable achievements to your Work Experience section — your resume currently lacks metrics.', priority: 'high' },
  { tip: 'Practice more system design questions — it\'s the primary weakness area for your target companies.', priority: 'high' },
  { tip: 'Your LinkedIn profile has a 34% lower connection rate than similar candidates. Add a professional photo.', priority: 'medium' },
  { tip: 'You\'re 91% ready for a Data Structures & Algorithms interview. Just 2 more practice sessions!', priority: 'low' },
];

const radarData = [
  { subject: 'Resume', score: 82 },
  { subject: 'DSA', score: 71 },
  { subject: 'System Design', score: 55 },
  { subject: 'Behavioral', score: 78 },
  { subject: 'Communication', score: 80 },
  { subject: 'Projects', score: 88 },
];

const priorityColor: Record<string, string> = {
  high: 'text-red-400',
  medium: 'text-amber-400',
  low: 'text-emerald-400',
};

export const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const today = format(new Date(), 'EEEE, MMMM d');
  const placementScore = 78;

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-6 overflow-hidden"
      >
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-black text-white mb-1">
              Good morning, {user?.fullName?.split(' ')[0] || 'there'} 👋
            </h1>
            <p className="text-white/50 text-sm flex items-center gap-2">
              <Calendar size={13} className="text-indigo-400" />
              {today} · You're on a 5-day learning streak 🔥
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-2 flex items-center gap-2">
              <Zap size={16} className="text-amber-400" />
              <div>
                <p className="text-xs text-white/50">AI Credits</p>
                <p className="text-sm font-bold text-white">248 remaining</p>
              </div>
            </div>
            <Link
              to="/resume-builder"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all"
            >
              Continue Building <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stat cards */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {statCards.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  whileHover={{ y: -2 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-all"
                >
                  <div className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                    <Icon size={16} className={stat.color} />
                  </div>
                  <p className="text-2xl font-black text-white">
                    {stat.value}
                    <span className="text-sm text-white/40">{stat.suffix}</span>
                  </p>
                  <p className="text-xs text-white/50 mt-0.5">{stat.label}</p>
                  <p className="text-xs text-emerald-400 mt-1 flex items-center gap-0.5">
                    <TrendingUp size={10} /> {stat.change} this week
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">Quick Actions</h2>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid grid-cols-2 md:grid-cols-3 gap-3"
            >
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <motion.div key={action.label} variants={fadeUp}>
                    <Link to={action.path}>
                      <motion.div
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-white/20 hover:bg-white/8 transition-all cursor-pointer group"
                      >
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-3 shadow-lg`}>
                          <Icon size={18} className="text-white" />
                        </div>
                        <p className="text-sm font-semibold text-white group-hover:text-white/90">{action.label}</p>
                        <p className="text-xs text-white/40 mt-0.5">{action.desc}</p>
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Recent Activity */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Recent Activity</h2>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
                View all <ChevronRight size={12} />
              </button>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl divide-y divide-white/5">
              {recentActivity.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 px-4 py-3.5 hover:bg-white/4 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className={item.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">{item.action}</p>
                      <p className="text-xs text-white/40 truncate">{item.detail}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-white/30 flex-shrink-0">
                      <Clock size={11} /> {item.time}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Placement Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center"
          >
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Placement Readiness</h2>
            <div className="flex justify-center">
              <ScoreRing
                score={placementScore}
                size={160}
                strokeWidth={12}
                label="Overall Score"
                sublabel="Top 23% of users"
                colorScheme="dynamic"
              />
            </div>
            <div className="mt-4 space-y-2">
              {[
                { label: 'Resume Quality', val: 82 },
                { label: 'Interview Ready', val: 68 },
                { label: 'Skill Match', val: 73 },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="text-xs text-white/50 w-28 text-left">{item.label}</span>
                  <Progress value={item.val} size="xs" className="flex-1" />
                  <span className="text-xs font-semibold text-white/70 w-8 text-right">{item.val}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
          >
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">Skill Radar</h2>
            <RadarChart data={radarData} height={220} />
          </motion.div>

          {/* Milestones */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Upcoming Tasks</h2>
              <Link to="/roadmap" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                View roadmap <ChevronRight size={12} />
              </Link>
            </div>
            <div className="space-y-2">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                    m.done
                      ? 'bg-white/3 border-white/5 opacity-50'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    m.done ? 'bg-emerald-500 border-emerald-500' : 'border-white/20'
                  }`}>
                    {m.done && <CheckCircle size={12} className="text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${m.done ? 'line-through text-white/30' : 'text-white/80'}`}>
                      {m.title}
                    </p>
                    <p className={`text-xs mt-0.5 ${priorityColor[m.priority]}`}>
                      Due in {m.due}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap size={14} className="text-indigo-400" />
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">AI Insights</h2>
            </div>
            <div className="space-y-2">
              {aiInsights.map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2 p-3 bg-white/4 rounded-xl border border-white/8"
                >
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 ${priorityColor[insight.priority]}`} />
                  <p className="text-xs text-white/60 leading-relaxed">{insight.tip}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
