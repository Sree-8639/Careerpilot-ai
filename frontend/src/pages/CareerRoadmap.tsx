import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Map,
  Sparkles,
  CheckCircle,
  Circle,
  BookOpen,
  Award,
  Code,
  ChevronRight,
  Linkedin,
  Copy,
  Check,
  Plus,
  Target,
  Clock,
  TrendingUp,
  Calendar,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { Modal } from '../components/ui/Modal';
import toast from 'react-hot-toast';

const roleOptions = [
  { value: 'sde2', label: 'SDE-2 (Mid-level)' },
  { value: 'sde3', label: 'SDE-3 (Senior)' },
  { value: 'pm', label: 'Product Manager' },
  { value: 'ml', label: 'ML Engineer' },
  { value: 'devops', label: 'DevOps Engineer' },
  { value: 'frontend', label: 'Senior Frontend' },
  { value: 'fullstack', label: 'Full Stack Developer' },
];

const timelineOptions = [
  { value: '3', label: '3 months (Intensive)' },
  { value: '6', label: '6 months (Balanced)' },
  { value: '9', label: '9 months (Relaxed)' },
  { value: '12', label: '12 months (Part-time)' },
];

const currentLevelOptions = [
  { value: 'fresher', label: 'Fresher (0-1 year)' },
  { value: 'junior', label: 'Junior (1-2 years)' },
  { value: 'mid', label: 'Mid-level (2-4 years)' },
  { value: 'senior', label: 'Senior (4+ years)' },
];

interface Milestone {
  id: string;
  month: number;
  week?: number;
  title: string;
  description: string;
  skills: string[];
  resources: { title: string; platform: string; type: string; free: boolean }[];
  deliverables: string[];
  completed: boolean;
  linkedinPost?: string;
}

const mockMilestones: Milestone[] = [
  {
    id: '1',
    month: 1,
    title: 'Foundation & Core DSA',
    description: 'Build solid fundamentals in data structures, algorithms, and problem-solving patterns.',
    skills: ['Arrays', 'Linked Lists', 'Binary Search', 'Sorting', 'Time Complexity'],
    resources: [
      { title: 'LeetCode 75 Problem Set', platform: 'LeetCode', type: 'practice', free: true },
      { title: 'Neetcode.io DSA Course', platform: 'Neetcode', type: 'course', free: true },
    ],
    deliverables: ['Complete 75 LeetCode problems', 'Solve 3 problems daily', 'Understand Big-O notation'],
    completed: true,
    linkedinPost: "🎉 Month 1 done! Just completed the LeetCode 75 challenge. Mastered arrays, binary search, and two-pointer techniques. The journey to SDE-2 continues! #CodingJourney #LeetCode",
  },
  {
    id: '2',
    month: 2,
    title: 'System Design Basics',
    description: 'Learn distributed systems concepts, scalability patterns, and design trade-offs.',
    skills: ['Load Balancing', 'Caching', 'Database Design', 'API Design', 'CAP Theorem'],
    resources: [
      { title: 'Grokking System Design', platform: 'Educative', type: 'course', free: false },
      { title: 'System Design Primer', platform: 'GitHub', type: 'article', free: true },
    ],
    deliverables: ['Design 5 real-world systems', 'Write 2 system design documents', 'Mock 3 system design interviews'],
    completed: true,
    linkedinPost: "Month 2 ✅ Dived deep into System Design. Learned how Netflix, Uber, and Twitter are architected at scale. Key takeaway: there's no perfect design, only trade-offs! #SystemDesign",
  },
  {
    id: '3',
    month: 3,
    title: 'Cloud & DevOps',
    description: 'Get hands-on with AWS, Docker, and CI/CD pipelines that companies use in production.',
    skills: ['AWS EC2/S3', 'Docker', 'Kubernetes Basics', 'CI/CD', 'Terraform'],
    resources: [
      { title: 'AWS Solutions Architect Associate', platform: 'AWS', type: 'certification', free: false },
      { title: 'Docker Mastery', platform: 'Udemy', type: 'course', free: false },
    ],
    deliverables: ['Deploy 2 projects to AWS', 'Containerize an existing app', 'Set up CI/CD pipeline'],
    completed: false,
    linkedinPost: "Month 3 🚀 Deployed my first Kubernetes cluster on AWS! Also earned my AWS Solutions Architect certification. Cloud is no longer scary! #AWS #DevOps #K8s",
  },
  {
    id: '4',
    month: 4,
    title: 'Portfolio Projects',
    description: 'Build 2 impressive, production-quality projects that demonstrate system design skills.',
    skills: ['Full Stack Dev', 'Database Optimization', 'Monitoring', 'Performance'],
    resources: [
      { title: 'Build a Scalable Chat App', platform: 'Self-guided', type: 'project', free: true },
      { title: 'Real-time Analytics Dashboard', platform: 'Self-guided', type: 'project', free: true },
    ],
    deliverables: ['Build 2 full-stack projects', 'Add detailed README files', 'Deploy to production', 'Write technical blog posts'],
    completed: false,
    linkedinPost: "Month 4 💻 Shipped 2 production projects! Built a real-time chat app with 10k+ concurrent connections and a live analytics dashboard. Links in comments! #BuildInPublic",
  },
  {
    id: '5',
    month: 5,
    title: 'Interview Preparation',
    description: 'Intensive mock interviews, behavioral prep, and application strategy.',
    skills: ['Mock Interviews', 'STAR Method', 'Negotiation', 'Networking'],
    resources: [
      { title: 'Mock Interviews - CareerPilot AI', platform: 'CareerPilot', type: 'practice', free: false },
      { title: 'Cracking the Coding Interview', platform: 'Book', type: 'book', free: false },
    ],
    deliverables: ['Complete 10 mock interviews', 'Apply to 20+ companies', 'Practice 5 system design rounds'],
    completed: false,
    linkedinPost: "Month 5 🎯 Deep in interview prep mode! Completed 10 mock interviews on CareerPilot AI. My behavioral storytelling has improved massively. #InterviewPrep",
  },
  {
    id: '6',
    month: 6,
    title: 'Land the Offer',
    description: 'Active applications, networking, and offer negotiation.',
    skills: ['Networking', 'Offer Negotiation', 'Company Research'],
    resources: [],
    deliverables: ['Get 3+ interview calls', 'Negotiate your offer', 'Join your dream company!'],
    completed: false,
    linkedinPost: "🎉 Excited to announce I'm joining [Company] as SDE-2! After 6 months of dedicated preparation with CareerPilot AI, I finally made it. DM me if you want tips! #NewJob #SDE2",
  },
];

export const CareerRoadmap: React.FC = () => {
  const [targetRole, setTargetRole] = useState('sde2');
  const [timeline, setTimeline] = useState('6');
  const [currentLevel, setCurrentLevel] = useState('junior');
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [milestones, setMilestones] = useState<Milestone[]>(mockMilestones);
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 2000));
    setGenerating(false);
    setGenerated(true);
    toast.success('Your personalized career roadmap is ready! 🗺️');
  };

  const toggleMilestone = (id: string) => {
    setMilestones(m => m.map(x => x.id === id ? { ...x, completed: !x.completed } : x));
  };

  const copyPost = async () => {
    await navigator.clipboard.writeText(selectedPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Copied to clipboard!');
  };

  const completedCount = milestones.filter(m => m.completed).length;
  const progress = (completedCount / milestones.length) * 100;

  const resourceIcon: Record<string, string> = {
    course: '🎓',
    article: '📄',
    practice: '💻',
    certification: '🏆',
    project: '🛠️',
    book: '📚',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Career Roadmap</h1>
        <p className="text-white/50 text-sm mt-1">Get a personalized, month-by-month plan to reach your target role.</p>
      </div>

      {!generated ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Map size={22} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Set Your Goals</h2>
                <p className="text-white/50 text-sm">We'll build a personalized roadmap just for you</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <Select label="Target Role" options={roleOptions} value={targetRole} onChange={setTargetRole}
                hint="What role do you want to land?" />
              <Select label="Timeline" options={timelineOptions} value={timeline} onChange={setTimeline}
                hint="How long do you have for preparation?" />
              <Select label="Current Level" options={currentLevelOptions} value={currentLevel} onChange={setCurrentLevel}
                hint="Where are you starting from?" />
            </div>

            <div className="bg-indigo-500/8 border border-indigo-500/20 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-2">
                <Sparkles size={16} className="text-indigo-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white mb-1">What you'll get:</p>
                  <ul className="text-xs text-white/60 space-y-1">
                    <li>• Month-by-month learning milestones</li>
                    <li>• Curated courses, projects & certifications</li>
                    <li>• Progress tracking with checkboxes</li>
                    <li>• Auto-generated LinkedIn posts for each milestone</li>
                  </ul>
                </div>
              </div>
            </div>

            <Button variant="gradient" fullWidth size="lg" icon={<Map size={18} />} loading={generating} onClick={handleGenerate}>
              {generating ? 'Generating your roadmap...' : 'Generate My Roadmap'}
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          {/* Progress overview */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {roleOptions.find(r => r.value === targetRole)?.label} Roadmap
                </h2>
                <p className="text-white/50 text-sm">{timeline} months · {currentLevelOptions.find(l => l.value === currentLevel)?.label}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-2xl font-black text-white">{completedCount}/{milestones.length}</p>
                  <p className="text-xs text-white/40">milestones done</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setGenerated(false)}>Edit Goals</Button>
              </div>
            </div>
            <Progress value={progress} size="md" showValue label="Overall Progress" />
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'On Track', value: '67%', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/15' },
              { label: 'Months Remaining', value: parseInt(timeline) - completedCount, icon: Calendar, color: 'text-indigo-400', bg: 'bg-indigo-500/15' },
              { label: 'Skills to Learn', value: milestones.filter(m => !m.completed).reduce((acc, m) => acc + m.skills.length, 0), icon: Target, color: 'text-violet-400', bg: 'bg-violet-500/15' },
            ].map(item => (
              <div key={item.label} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center mb-2`}>
                  <item.icon size={16} className={item.color} />
                </div>
                <p className="text-xl font-black text-white">{item.value}</p>
                <p className="text-xs text-white/50">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-white/10" />

            <div className="space-y-6">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="relative pl-14"
                >
                  {/* Timeline node */}
                  <button
                    onClick={() => toggleMilestone(m.id)}
                    className={`absolute left-2 top-4 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all z-10 ${
                      m.completed
                        ? 'bg-emerald-500 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                        : i === completedCount
                        ? 'bg-indigo-500/20 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                        : 'bg-white/5 border-white/20'
                    }`}
                  >
                    {m.completed ? (
                      <CheckCircle size={16} className="text-white" />
                    ) : (
                      <span className="text-xs font-bold text-white/60">{m.month}</span>
                    )}
                  </button>

                  {/* Milestone card */}
                  <div className={`bg-white/5 backdrop-blur-xl border rounded-2xl p-5 transition-all ${
                    m.completed ? 'border-emerald-500/20 bg-emerald-500/5' :
                    i === completedCount ? 'border-indigo-500/30 bg-indigo-500/5' :
                    'border-white/10'
                  }`}>
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="gray" size="xs">Month {m.month}</Badge>
                          {m.completed && <Badge variant="green" size="xs" dot>Complete</Badge>}
                          {i === completedCount && !m.completed && <Badge variant="indigo" size="xs" dot>In Progress</Badge>}
                        </div>
                        <h3 className={`text-base font-bold mb-1 ${m.completed ? 'text-white/50 line-through' : 'text-white'}`}>
                          {m.title}
                        </h3>
                        <p className="text-sm text-white/50">{m.description}</p>
                      </div>
                      {m.linkedinPost && (
                        <Button
                          variant="ghost"
                          size="xs"
                          icon={<Linkedin size={12} />}
                          onClick={() => { setSelectedPost(m.linkedinPost!); setShowPostModal(true); }}
                        >
                          Post
                        </Button>
                      )}
                    </div>

                    {/* Skills tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {m.skills.map(skill => (
                        <span key={skill} className="text-xs bg-white/8 text-white/60 px-2 py-0.5 rounded-full border border-white/10">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Resources and Deliverables */}
                    <div className="mt-4 grid md:grid-cols-2 gap-4">
                      {m.resources.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-white/40 mb-2">Resources</p>
                          <div className="space-y-1.5">
                            {m.resources.map((r, ri) => (
                              <div key={ri} className="flex items-center gap-2 text-xs text-white/60">
                                <span>{resourceIcon[r.type] || '📌'}</span>
                                <span>{r.title}</span>
                                <span className="text-white/30">·</span>
                                <span>{r.platform}</span>
                                {r.free && <Badge variant="green" size="xs">Free</Badge>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-semibold text-white/40 mb-2">Deliverables</p>
                        <div className="space-y-1.5">
                          {m.deliverables.map((d, di) => (
                            <div key={di} className="flex items-start gap-1.5 text-xs text-white/60">
                              <CheckCircle size={11} className={`mt-0.5 flex-shrink-0 ${m.completed ? 'text-emerald-400' : 'text-white/20'}`} />
                              {d}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* LinkedIn Post Modal */}
      <Modal
        isOpen={showPostModal}
        onClose={() => setShowPostModal(false)}
        title="LinkedIn Post"
        description="Share your milestone achievement on LinkedIn to build your personal brand."
        size="md"
        footer={
          <div className="flex gap-3">
            <Button variant="gradient" icon={<Linkedin size={15} />} fullWidth onClick={() => { toast.success('Opening LinkedIn...'); window.open('https://linkedin.com', '_blank'); }}>
              Post to LinkedIn
            </Button>
            <Button variant="secondary" icon={copied ? <Check size={15} /> : <Copy size={15} />} onClick={copyPost}>
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
        }
      >
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <p className="text-sm text-white/80 leading-relaxed whitespace-pre-line">{selectedPost}</p>
        </div>
        <p className="text-xs text-white/30 mt-3">
          💡 Tip: Posts about learning milestones get 3x more engagement than generic job posts.
        </p>
      </Modal>
    </div>
  );
};
