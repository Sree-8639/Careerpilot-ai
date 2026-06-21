import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  TrendingUp,
  Award,
  Eye,
  Download,
  Clock,
  Send,
  Filter,
  Calendar,
  ExternalLink,
  Trophy,
  Zap,
  Target,
  Users,
  FileText,
  Star,
  ChevronRight,
  BarChart3,
  PieChart as PieIcon,
  Radar,
  Medal,
  Flame,
  Shield,
  Rocket,
  Crown,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { ScoreRing } from '../components/ui/ScoreRing';
import { LineChart } from '../components/charts/LineChart';
import { PieChart } from '../components/charts/PieChart';
import { BarChart } from '../components/charts/BarChart';
import { RadarChart } from '../components/charts/RadarChart';

/* ─── Animations ─── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35 } },
};

/* ─── Date range options ─── */
type DateRange = '7d' | '30d' | '90d' | '6m' | '1y';

const dateRanges: { label: string; value: DateRange }[] = [
  { label: '7D', value: '7d' },
  { label: '30D', value: '30d' },
  { label: '90D', value: '90d' },
  { label: '6M', value: '6m' },
  { label: '1Y', value: '1y' },
];

/* ─── Stat cards data ─── */
const statCards = [
  {
    label: 'Total Applications',
    value: 47,
    suffix: '',
    icon: Briefcase,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/15',
    gradient: 'from-indigo-500 to-violet-600',
    change: '+12',
    changeLabel: 'this month',
  },
  {
    label: 'Interview Rate',
    value: 34,
    suffix: '%',
    icon: Users,
    color: 'text-violet-400',
    bg: 'bg-violet-500/15',
    gradient: 'from-violet-500 to-purple-600',
    change: '+5.2%',
    changeLabel: 'vs last month',
  },
  {
    label: 'Offer Rate',
    value: 12,
    suffix: '%',
    icon: Trophy,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15',
    gradient: 'from-emerald-500 to-teal-500',
    change: '+3.1%',
    changeLabel: 'vs last month',
  },
  {
    label: 'Avg Response',
    value: 4.2,
    suffix: ' days',
    icon: Clock,
    color: 'text-amber-400',
    bg: 'bg-amber-500/15',
    gradient: 'from-amber-500 to-orange-500',
    change: '-1.3',
    changeLabel: 'days faster',
  },
  {
    label: 'Profile Views',
    value: 284,
    suffix: '',
    icon: Eye,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/15',
    gradient: 'from-cyan-500 to-blue-500',
    change: '+38',
    changeLabel: 'this week',
  },
  {
    label: 'Resume Downloads',
    value: 63,
    suffix: '',
    icon: Download,
    color: 'text-pink-400',
    bg: 'bg-pink-500/15',
    gradient: 'from-pink-500 to-rose-500',
    change: '+9',
    changeLabel: 'this week',
  },
];

/* ─── Application trend data (per range) ─── */
const trendData: Record<DateRange, Array<{ date: string; applications: number; interviews: number }>> = {
  '7d': [
    { date: 'Mon', applications: 3, interviews: 1 },
    { date: 'Tue', applications: 5, interviews: 2 },
    { date: 'Wed', applications: 2, interviews: 1 },
    { date: 'Thu', applications: 7, interviews: 3 },
    { date: 'Fri', applications: 4, interviews: 2 },
    { date: 'Sat', applications: 1, interviews: 0 },
    { date: 'Sun', applications: 3, interviews: 1 },
  ],
  '30d': [
    { date: 'Week 1', applications: 12, interviews: 4 },
    { date: 'Week 2', applications: 15, interviews: 6 },
    { date: 'Week 3', applications: 8, interviews: 3 },
    { date: 'Week 4', applications: 18, interviews: 7 },
  ],
  '90d': [
    { date: 'Jan', applications: 22, interviews: 8 },
    { date: 'Feb', applications: 31, interviews: 12 },
    { date: 'Mar', applications: 27, interviews: 10 },
  ],
  '6m': [
    { date: 'Oct', applications: 14, interviews: 5 },
    { date: 'Nov', applications: 19, interviews: 7 },
    { date: 'Dec', applications: 10, interviews: 4 },
    { date: 'Jan', applications: 22, interviews: 8 },
    { date: 'Feb', applications: 31, interviews: 12 },
    { date: 'Mar', applications: 27, interviews: 10 },
  ],
  '1y': [
    { date: 'Apr', applications: 8, interviews: 2 },
    { date: 'May', applications: 11, interviews: 4 },
    { date: 'Jun', applications: 15, interviews: 5 },
    { date: 'Jul', applications: 13, interviews: 4 },
    { date: 'Aug', applications: 17, interviews: 6 },
    { date: 'Sep', applications: 12, interviews: 5 },
    { date: 'Oct', applications: 14, interviews: 5 },
    { date: 'Nov', applications: 19, interviews: 7 },
    { date: 'Dec', applications: 10, interviews: 4 },
    { date: 'Jan', applications: 22, interviews: 8 },
    { date: 'Feb', applications: 31, interviews: 12 },
    { date: 'Mar', applications: 27, interviews: 10 },
  ],
};

/* ─── Radar data ─── */
const radarData = [
  { subject: 'Resume', score: 82 },
  { subject: 'Interview', score: 71 },
  { subject: 'Skills', score: 78 },
  { subject: 'Projects', score: 88 },
  { subject: 'Networking', score: 55 },
];

/* ─── Pie data ─── */
const statusDistribution = [
  { name: 'Applied', value: 18, color: '#6366f1' },
  { name: 'Screening', value: 10, color: '#8b5cf6' },
  { name: 'Interview', value: 8, color: '#06b6d4' },
  { name: 'Offer', value: 4, color: '#10b981' },
  { name: 'Rejected', value: 7, color: '#ef4444' },
];

/* ─── Skill proficiency data ─── */
const skillProficiency = [
  { name: 'React', value: 92 },
  { name: 'TypeScript', value: 87 },
  { name: 'Node.js', value: 78 },
  { name: 'Python', value: 74 },
  { name: 'System Design', value: 65 },
  { name: 'SQL', value: 81 },
  { name: 'AWS', value: 58 },
  { name: 'Docker', value: 62 },
];

/* ─── Recent applications ─── */
interface Application {
  id: string;
  company: string;
  role: string;
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';
  appliedDate: string;
  lastUpdate: string;
  logo: string;
}

const recentApplications: Application[] = [
  { id: '1', company: 'Google', role: 'Software Engineer L4', status: 'interview', appliedDate: 'Mar 12, 2026', lastUpdate: '2 days ago', logo: 'G' },
  { id: '2', company: 'Meta', role: 'Frontend Engineer', status: 'screening', appliedDate: 'Mar 10, 2026', lastUpdate: '4 days ago', logo: 'M' },
  { id: '3', company: 'Amazon', role: 'SDE-2', status: 'offer', appliedDate: 'Feb 28, 2026', lastUpdate: '1 day ago', logo: 'A' },
  { id: '4', company: 'Microsoft', role: 'Software Engineer II', status: 'applied', appliedDate: 'Mar 14, 2026', lastUpdate: '12 hours ago', logo: 'M' },
  { id: '5', company: 'Apple', role: 'iOS Developer', status: 'rejected', appliedDate: 'Feb 20, 2026', lastUpdate: '1 week ago', logo: 'A' },
  { id: '6', company: 'Stripe', role: 'Full-Stack Engineer', status: 'interview', appliedDate: 'Mar 8, 2026', lastUpdate: '3 days ago', logo: 'S' },
];

const statusBadgeMap: Record<Application['status'], { variant: 'indigo' | 'violet' | 'blue' | 'green' | 'red'; label: string }> = {
  applied: { variant: 'indigo', label: 'Applied' },
  screening: { variant: 'violet', label: 'Screening' },
  interview: { variant: 'blue', label: 'Interview' },
  offer: { variant: 'green', label: 'Offer' },
  rejected: { variant: 'red', label: 'Rejected' },
};

/* ─── Achievements ─── */
interface AchievementItem {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  earned: boolean;
  gradient: string;
  earnedDate?: string;
}

const achievements: AchievementItem[] = [
  { id: '1', title: 'First Application', description: 'Submit your first job application', icon: Send, earned: true, gradient: 'from-indigo-500 to-violet-600', earnedDate: 'Jan 15' },
  { id: '2', title: 'Interview Ace', description: 'Score 8+ on a mock interview', icon: Star, earned: true, gradient: 'from-amber-500 to-orange-500', earnedDate: 'Feb 3' },
  { id: '3', title: 'Streak Master', description: 'Maintain a 7-day learning streak', icon: Flame, earned: true, gradient: 'from-red-500 to-pink-500', earnedDate: 'Feb 18' },
  { id: '4', title: 'Skill Hunter', description: 'Reach proficiency in 5+ skills', icon: Target, earned: true, gradient: 'from-emerald-500 to-teal-500', earnedDate: 'Mar 1' },
  { id: '5', title: 'Resume Pro', description: 'Score 90+ on resume analysis', icon: FileText, earned: false, gradient: 'from-cyan-500 to-blue-500' },
  { id: '6', title: 'Networker', description: 'Connect LinkedIn to 50+ contacts', icon: Users, earned: false, gradient: 'from-violet-500 to-purple-600' },
  { id: '7', title: 'Unstoppable', description: 'Apply to 50 positions', icon: Rocket, earned: false, gradient: 'from-pink-500 to-rose-500' },
  { id: '8', title: 'Elite Status', description: 'Receive 5 job offers', icon: Crown, earned: false, gradient: 'from-amber-400 to-yellow-500' },
];

const logoColors: Record<string, string> = {
  G: 'bg-blue-500/20 text-blue-400',
  M: 'bg-indigo-500/20 text-indigo-400',
  A: 'bg-amber-500/20 text-amber-400',
  S: 'bg-violet-500/20 text-violet-400',
};

/* ═════════════════════════ Component ═════════════════════════ */

export const Analytics: React.FC = () => {
  const { user } = useAuthStore();
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [appFilter, setAppFilter] = useState<Application['status'] | 'all'>('all');

  const filteredApplications = appFilter === 'all'
    ? recentApplications
    : recentApplications.filter((a) => a.status === appFilter);

  const earnedCount = achievements.filter((a) => a.earned).length;

  return (
    <div className="space-y-6">
      {/* ── Page header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-6 overflow-hidden"
      >
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 size={20} className="text-indigo-400" />
              <h1 className="text-2xl font-black text-white">Career Analytics</h1>
            </div>
            <p className="text-white/50 text-sm">
              Track your job search performance, {user?.fullName?.split(' ')[0] || 'there'}. Data-driven insights for your career.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2 flex items-center gap-2">
              <TrendingUp size={16} className="text-emerald-400" />
              <div>
                <p className="text-xs text-white/50">Success Rate</p>
                <p className="text-sm font-bold text-white">34% ↑</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── 1. Stats Overview Row ── */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
      >
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              whileHover={{ y: -3 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-all group"
            >
              <div className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon size={16} className={stat.color} />
              </div>
              <p className="text-2xl font-black text-white">
                {stat.value}
                <span className="text-sm text-white/40">{stat.suffix}</span>
              </p>
              <p className="text-xs text-white/50 mt-0.5">{stat.label}</p>
              <p className="text-xs text-emerald-400 mt-1 flex items-center gap-0.5">
                <TrendingUp size={10} /> {stat.change} {stat.changeLabel}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ── Main grid ── */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column — 2 col span */}
        <div className="lg:col-span-2 space-y-6">
          {/* ── 2. Application Trend Chart ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div>
                <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Application Trend</h2>
                <p className="text-xs text-white/30 mt-0.5">Applications vs Interviews over time</p>
              </div>
              <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/8">
                {dateRanges.map((r) => (
                  <button
                    key={r.value}
                    onClick={() => setDateRange(r.value)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      dateRange === r.value
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        : 'text-white/40 hover:text-white/60 border border-transparent'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <LineChart
              data={trendData[dateRange]}
              lines={[
                { key: 'applications', label: 'Applications', color: '#6366f1' },
                { key: 'interviews', label: 'Interviews', color: '#10b981' },
              ]}
              xKey="date"
              height={280}
              areaFill
            />
          </motion.div>

          {/* ── 5. Skill Proficiency Bars ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Skill Proficiency</h2>
                <p className="text-xs text-white/30 mt-0.5">Your top technical skills ranked by proficiency</p>
              </div>
              <Badge variant="indigo" size="xs" icon={<Zap size={10} />}>Top 8</Badge>
            </div>
            <BarChart
              data={skillProficiency}
              bars={[{ key: 'value', label: 'Proficiency', color: '#6366f1' }]}
              height={300}
              horizontal
              colorful
              yDomain={[0, 100]}
            />
          </motion.div>

          {/* ── 6. Recent Applications Table ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 pb-4 flex-wrap gap-3">
              <div>
                <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Recent Applications</h2>
                <p className="text-xs text-white/30 mt-0.5">{filteredApplications.length} applications</p>
              </div>
              <div className="flex items-center gap-2">
                <Filter size={13} className="text-white/30" />
                <div className="flex items-center gap-1 bg-white/5 rounded-xl p-0.5 border border-white/8">
                  {(['all', 'applied', 'screening', 'interview', 'offer', 'rejected'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setAppFilter(f)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-lg transition-all capitalize ${
                        appFilter === f
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                          : 'text-white/40 hover:text-white/60 border border-transparent'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Table header */}
            <div className="hidden md:grid grid-cols-12 gap-3 px-6 py-2.5 text-xs text-white/30 font-semibold uppercase tracking-wider border-b border-white/5">
              <div className="col-span-4">Company & Role</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Applied</div>
              <div className="col-span-2">Last Update</div>
              <div className="col-span-2 text-right">Action</div>
            </div>

            {/* Table rows */}
            <div className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {filteredApplications.map((app, i) => {
                  const badge = statusBadgeMap[app.status];
                  return (
                    <motion.div
                      key={app.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ delay: i * 0.04 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-4 items-center hover:bg-white/3 transition-colors"
                    >
                      {/* Company + Role */}
                      <div className="col-span-4 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${logoColors[app.logo] || 'bg-white/10 text-white/50'}`}>
                          {app.logo}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{app.company}</p>
                          <p className="text-xs text-white/40 truncate">{app.role}</p>
                        </div>
                      </div>
                      {/* Status */}
                      <div className="col-span-2">
                        <Badge variant={badge.variant} size="xs" dot>
                          {badge.label}
                        </Badge>
                      </div>
                      {/* Applied Date */}
                      <div className="col-span-2 flex items-center gap-1 text-xs text-white/40">
                        <Calendar size={11} /> {app.appliedDate}
                      </div>
                      {/* Last Update */}
                      <div className="col-span-2 flex items-center gap-1 text-xs text-white/40">
                        <Clock size={11} /> {app.lastUpdate}
                      </div>
                      {/* Action */}
                      <div className="col-span-2 flex justify-end">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
                        >
                          View <ExternalLink size={11} />
                        </motion.button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {filteredApplications.length === 0 && (
                <div className="px-6 py-12 text-center">
                  <Briefcase size={24} className="text-white/15 mx-auto mb-2" />
                  <p className="text-sm text-white/30">No applications match this filter.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* ── 3. Placement Readiness Radar ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Radar size={14} className="text-indigo-400" />
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Placement Readiness</h2>
            </div>
            <div className="flex justify-center mb-4">
              <ScoreRing
                score={75}
                size={130}
                strokeWidth={10}
                label="Readiness Score"
                sublabel="Top 28% of users"
                colorScheme="dynamic"
              />
            </div>
            <RadarChart data={radarData} height={220} />
            <div className="mt-4 space-y-2">
              {radarData.map((item) => (
                <div key={item.subject} className="flex items-center gap-2">
                  <span className="text-xs text-white/50 w-20 text-left">{item.subject}</span>
                  <Progress value={item.score} size="xs" className="flex-1" />
                  <span className="text-xs font-semibold text-white/70 w-8 text-right">{item.score}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── 4. Application Status Distribution ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <PieIcon size={14} className="text-violet-400" />
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Status Distribution</h2>
            </div>
            <PieChart
              data={statusDistribution}
              height={260}
              innerRadius={55}
              outerRadius={90}
              showLegend
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              {statusDistribution.map((s) => (
                <div key={s.name} className="flex items-center gap-2 bg-white/3 rounded-lg px-2.5 py-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-xs text-white/50">{s.name}</span>
                  <span className="text-xs font-bold text-white ml-auto">{s.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── 7. Achievements Section ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award size={16} className="text-amber-400" />
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">Achievements</h2>
          </div>
          <Badge variant="yellow" size="xs" icon={<Medal size={10} />}>
            {earnedCount}/{achievements.length} Earned
          </Badge>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.id}
                variants={fadeUp}
                whileHover={{ y: -3, scale: 1.02 }}
                className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-4 transition-all group overflow-hidden ${
                  achievement.earned
                    ? 'border-white/15 hover:border-white/25'
                    : 'border-white/5 opacity-50 grayscale'
                }`}
              >
                {achievement.earned && (
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-full" />
                )}
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${achievement.gradient} flex items-center justify-center mb-3 shadow-lg ${
                    achievement.earned ? '' : 'opacity-40'
                  }`}
                >
                  <Icon size={18} className="text-white" />
                </div>
                <p className="text-sm font-semibold text-white">{achievement.title}</p>
                <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{achievement.description}</p>
                {achievement.earned && achievement.earnedDate && (
                  <div className="mt-2 flex items-center gap-1">
                    <Shield size={10} className="text-emerald-400" />
                    <span className="text-[10px] text-emerald-400 font-medium">Earned {achievement.earnedDate}</span>
                  </div>
                )}
                {!achievement.earned && (
                  <div className="mt-2">
                    <span className="text-[10px] text-white/25 font-medium">Locked</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Analytics;
