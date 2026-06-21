import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Play,
  ExternalLink,
  X,
  Plus,
  Building2,
  TrendingUp,
  Target,
  Code,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { Select } from '../components/ui/Select';
import { ScoreRing } from '../components/ui/ScoreRing';
import toast from 'react-hot-toast';

const companies = [
  { id: 'google', name: 'Google', icon: '🔍', color: 'from-blue-500 to-green-500', tier: 'FAANG' },
  { id: 'microsoft', name: 'Microsoft', icon: '🪟', color: 'from-blue-600 to-blue-400', tier: 'FAANG' },
  { id: 'amazon', name: 'Amazon', icon: '📦', color: 'from-orange-500 to-amber-500', tier: 'FAANG' },
  { id: 'meta', name: 'Meta', icon: '👓', color: 'from-blue-500 to-indigo-600', tier: 'FAANG' },
  { id: 'apple', name: 'Apple', icon: '🍎', color: 'from-gray-600 to-gray-400', tier: 'FAANG' },
  { id: 'netflix', name: 'Netflix', icon: '🎬', color: 'from-red-600 to-red-400', tier: 'Tier-1' },
  { id: 'flipkart', name: 'Flipkart', icon: '🛒', color: 'from-yellow-500 to-orange-500', tier: 'Tier-1' },
  { id: 'startup', name: 'Hot Startup', icon: '🚀', color: 'from-violet-500 to-purple-600', tier: 'Startup' },
];

const rolesByCompany: Record<string, string[]> = {
  google: ['Software Engineer', 'SDE-2', 'SDE-3 (Staff)', 'Product Manager', 'Data Scientist', 'ML Engineer'],
  amazon: ['SDE-1', 'SDE-2', 'Senior SDE', 'Principal Engineer', 'TPM', 'Data Engineer'],
  microsoft: ['SWE', 'SWE-2', 'Senior SWE', 'Principal SWE', 'PM', 'Data Scientist'],
  meta: ['E3 SWE', 'E4 SWE', 'E5 SWE', 'E6 Staff', 'PM', 'Research Scientist'],
  apple: ['ICT2', 'ICT3', 'ICT4', 'ICT5', 'PM', 'Data Scientist'],
  netflix: ['Mid-level', 'Senior', 'Staff', 'Principal', 'L5 PM'],
  flipkart: ['SDE-1', 'SDE-2', 'SDE-3', 'PM', 'Data Analyst'],
  startup: ['Full Stack', 'Backend', 'Frontend', 'ML Engineer', 'DevOps', 'Founding Engineer'],
};

const mockGapAnalysis = {
  matchPercentage: 67,
  strongSkills: [
    { skill: 'React', level: 85, required: 80, category: 'Frontend' },
    { skill: 'Python', level: 80, required: 75, category: 'Backend' },
    { skill: 'SQL', level: 75, required: 70, category: 'Database' },
    { skill: 'Git', level: 90, required: 80, category: 'DevTools' },
    { skill: 'REST APIs', level: 82, required: 75, category: 'Backend' },
  ],
  developingSkills: [
    { skill: 'AWS', level: 45, required: 70, category: 'Cloud' },
    { skill: 'TypeScript', level: 55, required: 75, category: 'Frontend' },
    { skill: 'Node.js', level: 60, required: 80, category: 'Backend' },
  ],
  missingSkills: [
    {
      skill: 'Kubernetes', level: 10, required: 65, category: 'DevOps',
      priority: 'critical' as const,
      resources: [
        { title: 'Kubernetes for Developers', platform: 'Udemy', duration: '12h', type: 'course' as const, free: false, rating: 4.7 },
        { title: 'Kubernetes Docs', platform: 'Official Docs', duration: 'Self-paced', type: 'article' as const, free: true },
      ],
    },
    {
      skill: 'Docker', level: 20, required: 70, category: 'DevOps',
      priority: 'critical' as const,
      resources: [
        { title: 'Docker Mastery', platform: 'Udemy', duration: '19h', type: 'course' as const, free: false, rating: 4.8 },
        { title: 'Play with Docker', platform: 'Docker', duration: '2h', type: 'project' as const, free: true },
      ],
    },
    {
      skill: 'System Design', level: 35, required: 80, category: 'Architecture',
      priority: 'high' as const,
      resources: [
        { title: 'Grokking System Design', platform: 'Educative', duration: '30h', type: 'course' as const, free: false, rating: 4.9 },
        { title: 'System Design Primer', platform: 'GitHub', duration: 'Self-paced', type: 'article' as const, free: true },
      ],
    },
    {
      skill: 'GraphQL', level: 0, required: 60, category: 'API',
      priority: 'medium' as const,
      resources: [
        { title: 'GraphQL with React', platform: 'Pluralsight', duration: '8h', type: 'course' as const, free: false, rating: 4.5 },
      ],
    },
  ],
};

const priorityColor: Record<string, string> = {
  critical: 'red',
  high: 'yellow',
  medium: 'indigo',
  low: 'gray',
};

export const SkillAnalysis: React.FC = () => {
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState('');
  const [currentSkillInput, setCurrentSkillInput] = useState('');
  const [currentSkills, setCurrentSkills] = useState([
    'React', 'Python', 'SQL', 'Git', 'REST APIs', 'TypeScript', 'Node.js', 'AWS',
  ]);
  const [analyzed, setAnalyzed] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!selectedCompany || !selectedRole) {
      toast.error('Please select a company and role first');
      return;
    }
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 2000));
    setAnalyzed(true);
    setAnalyzing(false);
    toast.success('Skill gap analysis complete!');
  };

  const addSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentSkillInput.trim()) {
      setCurrentSkills(s => [...s, currentSkillInput.trim()]);
      setCurrentSkillInput('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Skill Gap Analyzer</h1>
        <p className="text-white/50 text-sm mt-1">See exactly what skills you need for your dream role at any company.</p>
      </div>

      {!analyzed ? (
        <div className="space-y-6">
          {/* Company selector */}
          <div>
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">
              1. Select Target Company
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {companies.map(c => (
                <motion.button
                  key={c.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { setSelectedCompany(c.id); setSelectedRole(''); }}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedCompany === c.id
                      ? 'border-indigo-500/50 bg-indigo-500/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-xl mb-2`}>
                    {c.icon}
                  </div>
                  <p className="text-sm font-semibold text-white">{c.name}</p>
                  <Badge variant="gray" size="xs" className="mt-1">{c.tier}</Badge>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Role selector */}
          <AnimatePresence>
            {selectedCompany && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">
                  2. Select Target Role
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(rolesByCompany[selectedCompany] || []).map(role => (
                    <button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                        selectedRole === role
                          ? 'bg-indigo-500/15 border-indigo-500/40 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Current skills */}
          <div>
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">
              3. Add Your Current Skills
            </h2>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <div className="flex flex-wrap gap-2 mb-4">
                {currentSkills.map(skill => (
                  <span key={skill} className="inline-flex items-center gap-1.5 bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 px-3 py-1 rounded-full text-sm">
                    {skill}
                    <button onClick={() => setCurrentSkills(s => s.filter(x => x !== skill))} className="text-indigo-400/50 hover:text-red-400 transition-colors">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={currentSkillInput}
                onChange={e => setCurrentSkillInput(e.target.value)}
                onKeyDown={addSkill}
                placeholder="Type a skill and press Enter to add..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/90 placeholder:text-white/25 focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              variant="gradient"
              size="lg"
              icon={<BarChart3 size={18} />}
              loading={analyzing}
              onClick={handleAnalyze}
              className="px-12"
            >
              {analyzing ? 'Analyzing skill gaps...' : 'Analyze Skill Gaps'}
            </Button>
          </div>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${companies.find(c => c.id === selectedCompany)?.color} flex items-center justify-center text-xl`}>
                {companies.find(c => c.id === selectedCompany)?.icon}
              </div>
              <div>
                <p className="text-sm text-white/50">Analyzing for</p>
                <p className="text-lg font-bold text-white">
                  {selectedRole} at {companies.find(c => c.id === selectedCompany)?.name}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => { setAnalyzed(false); setSelectedCompany(null); setSelectedRole(''); }}>
              Change Target
            </Button>
          </div>

          {/* Match overview */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-8 flex-wrap">
              <ScoreRing score={mockGapAnalysis.matchPercentage} size={140} strokeWidth={10} label="Skill Match" colorScheme="dynamic" />
              <div className="flex-1 space-y-3 min-w-[200px]">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
                  <span className="text-sm text-white">{mockGapAnalysis.strongSkills.length} skills already strong</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle size={16} className="text-amber-400 flex-shrink-0" />
                  <span className="text-sm text-white">{mockGapAnalysis.developingSkills.length} skills need improvement</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle size={16} className="text-red-400 flex-shrink-0" />
                  <span className="text-sm text-white">{mockGapAnalysis.missingSkills.length} critical skills missing</span>
                </div>
                <p className="text-xs text-white/40 mt-2">
                  At this pace, you could be job-ready in approximately <span className="text-white font-semibold">3-4 months</span>
                </p>
              </div>
            </div>
          </div>

          {/* Skills breakdown */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Strong */}
            <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/15 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                <CheckCircle size={14} /> Strong Skills
              </h3>
              <div className="space-y-3">
                {mockGapAnalysis.strongSkills.map(s => (
                  <div key={s.skill}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-medium text-white/70">{s.skill}</span>
                      <span className="text-xs text-emerald-400">{s.level}%</span>
                    </div>
                    <Progress value={s.level} variant="green" size="xs" />
                  </div>
                ))}
              </div>
            </div>

            {/* Developing */}
            <div className="bg-white/5 backdrop-blur-xl border border-amber-500/15 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
                <AlertTriangle size={14} /> Needs Improvement
              </h3>
              <div className="space-y-3">
                {mockGapAnalysis.developingSkills.map(s => (
                  <div key={s.skill}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-medium text-white/70">{s.skill}</span>
                      <span className="text-xs text-amber-400">{s.level}% / {s.required}%</span>
                    </div>
                    <div className="relative">
                      <Progress value={s.level} variant="yellow" size="xs" />
                      <div className="absolute top-0 h-full border-r-2 border-dashed border-white/30" style={{ left: `${s.required}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Missing */}
            <div className="bg-white/5 backdrop-blur-xl border border-red-500/15 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
                <XCircle size={14} /> Missing Skills
              </h3>
              <div className="space-y-2">
                {mockGapAnalysis.missingSkills.map(s => (
                  <div key={s.skill} className="flex items-center justify-between">
                    <span className="text-xs font-medium text-white/70">{s.skill}</span>
                    <Badge variant={priorityColor[s.priority] as 'red' | 'yellow' | 'indigo' | 'gray'} size="xs">
                      {s.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning roadmap */}
          <div>
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">
              Priority Learning Plan
            </h2>
            <div className="space-y-3">
              {mockGapAnalysis.missingSkills.map((skill, i) => (
                <div key={skill.skill} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setExpandedSkill(expandedSkill === skill.skill ? null : skill.skill)}
                    className="w-full flex items-center gap-3 p-4 hover:bg-white/4 transition-colors text-left"
                  >
                    <div className={`w-8 h-8 rounded-lg ${i === 0 ? 'bg-red-500/20' : i === 1 ? 'bg-amber-500/20' : 'bg-indigo-500/20'} flex items-center justify-center flex-shrink-0`}>
                      <Code size={14} className={i === 0 ? 'text-red-400' : i === 1 ? 'text-amber-400' : 'text-indigo-400'} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-white">{skill.skill}</p>
                        <Badge variant={priorityColor[skill.priority] as 'red' | 'yellow' | 'indigo' | 'gray'} size="xs">{skill.priority}</Badge>
                        <Badge variant="gray" size="xs">{skill.category}</Badge>
                      </div>
                      <p className="text-xs text-white/40 mt-0.5">Current: {skill.level}% → Required: {skill.required}%</p>
                    </div>
                    <TrendingUp size={16} className="text-white/30" />
                  </button>

                  <AnimatePresence>
                    {expandedSkill === skill.skill && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 border-t border-white/8 pt-3">
                          <p className="text-xs font-semibold text-white/50 mb-2">Recommended Resources</p>
                          <div className="space-y-2">
                            {skill.resources.map((r, ri) => (
                              <div key={ri} className="flex items-center gap-3 bg-white/4 rounded-xl p-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                  r.type === 'course' ? 'bg-violet-500/20' :
                                  r.type === 'project' ? 'bg-emerald-500/20' :
                                  'bg-blue-500/20'
                                }`}>
                                  {r.type === 'course' ? <Play size={14} className="text-violet-400" /> :
                                   r.type === 'project' ? <Code size={14} className="text-emerald-400" /> :
                                   <BookOpen size={14} className="text-blue-400" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-white truncate">{r.title}</p>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-xs text-white/40">{r.platform}</span>
                                    <span className="text-xs text-white/30">·</span>
                                    <span className="text-xs text-white/40">{r.duration}</span>
                                    {r.free && <Badge variant="green" size="xs">Free</Badge>}
                                  </div>
                                </div>
                                <button className="text-white/30 hover:text-indigo-400 transition-colors">
                                  <ExternalLink size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Button variant="gradient" icon={<Target size={16} />}>
              Generate Learning Roadmap
            </Button>
            <Button variant="secondary" icon={<BookOpen size={16} />}>
              Save Analysis
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
