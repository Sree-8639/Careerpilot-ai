import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Code,
  Briefcase,
  Link,
  Palette,
  Download,
  Eye,
  Sparkles,
  CheckCircle,
  Globe,
  Github,
  Linkedin,
  Twitter,
  Plus,
  X,
  ExternalLink,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import toast from 'react-hot-toast';

type TemplateId = 'minimal' | 'developer' | 'creative' | 'executive' | 'academic';

const templates: {
  id: TemplateId;
  name: string;
  desc: string;
  gradient: string;
  tag: string;
  preview: string;
}[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    desc: 'Clean, white-space focused design. Perfect for designers and creatives who want work to speak.',
    gradient: 'from-gray-500 to-slate-600',
    tag: 'Popular',
    preview: 'Clean, typography-first layout',
  },
  {
    id: 'developer',
    name: 'Developer',
    desc: 'Terminal-inspired dark theme with code blocks for projects and GitHub activity visualization.',
    gradient: 'from-indigo-500 to-violet-600',
    tag: 'Tech',
    preview: 'Dark theme, code-focused',
  },
  {
    id: 'creative',
    name: 'Creative',
    desc: 'Bold colors, asymmetric layouts, and dynamic animations. Stand out from the crowd.',
    gradient: 'from-pink-500 to-rose-600',
    tag: 'Bold',
    preview: 'Animated, colorful design',
  },
  {
    id: 'executive',
    name: 'Executive',
    desc: 'Professional, formal layout with business metrics prominently displayed.',
    gradient: 'from-blue-600 to-cyan-500',
    tag: 'Professional',
    preview: 'Corporate, metrics-forward',
  },
  {
    id: 'academic',
    name: 'Academic',
    desc: 'Research-focused layout highlighting publications, projects, and academic achievements.',
    gradient: 'from-emerald-500 to-teal-600',
    tag: 'Academic',
    preview: 'Research & publications layout',
  },
];

interface PortfolioProject {
  id: string;
  name: string;
  desc: string;
  tech: string;
  url: string;
}

export const PortfolioGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'template'>('profile');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>('developer');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const [profile, setProfile] = useState({
    name: 'Priya Sharma',
    title: 'Full Stack Developer',
    bio: 'Passionate software engineer with expertise in React, Node.js, and cloud technologies. Building products that scale.',
    email: 'priya@example.com',
    location: 'Bangalore, India',
    github: 'github.com/priyasharma',
    linkedin: 'linkedin.com/in/priyasharma',
    twitter: '',
    website: '',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'PostgreSQL'],
  });

  const [projects, setProjects] = useState<PortfolioProject[]>([
    { id: '1', name: 'AskMyPDF', desc: 'AI-powered PDF Q&A system using RAG and GPT-4', tech: 'Python, LangChain, FastAPI, React', url: 'github.com/priya/askmypdf' },
    { id: '2', name: 'DevFlow', desc: 'Real-time collaborative code editor with WebSocket support', tech: 'React, Node.js, Socket.IO, Redis', url: 'devflow.app' },
  ]);

  const addSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      setProfile(p => ({ ...p, skills: [...p.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setProfile(p => ({ ...p, skills: p.skills.filter(s => s !== skill) }));
  };

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 2200));
    setGenerating(false);
    setGenerated(true);
    toast.success('Portfolio generated successfully! 🎉');
  };

  const uid = () => Math.random().toString(36).slice(2, 9);

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'projects' as const, label: 'Projects', icon: Briefcase },
    { id: 'template' as const, label: 'Template', icon: Palette },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Portfolio Generator</h1>
          <p className="text-white/50 text-sm mt-1">Create a stunning developer portfolio in minutes with AI.</p>
        </div>
        {generated && (
          <div className="flex gap-2">
            <Button variant="secondary" icon={<Eye size={15} />} onClick={() => toast.success('Opening preview...')}>
              Preview
            </Button>
            <Button variant="gradient" icon={<Download size={15} />} onClick={() => toast.success('Downloading HTML...')}>
              Download HTML
            </Button>
            <Button variant="secondary" icon={<Globe size={15} />} onClick={() => setShowDeployModal(true)}>
              Deploy
            </Button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left — form */}
        <div className="lg:col-span-2 space-y-4">
          {/* Tab nav */}
          <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1 gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === id
                    ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Full Name" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
                  <Input label="Professional Title" value={profile.title} onChange={e => setProfile(p => ({ ...p, title: e.target.value }))} />
                </div>
                <Textarea label="Bio" value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} rows={3} hint="Write 2-3 sentences about yourself and what you build." />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
                  <Input label="Location" value={profile.location} onChange={e => setProfile(p => ({ ...p, location: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="GitHub" placeholder="github.com/username" value={profile.github} onChange={e => setProfile(p => ({ ...p, github: e.target.value }))} icon={<Github size={15} />} />
                  <Input label="LinkedIn" placeholder="linkedin.com/in/username" value={profile.linkedin} onChange={e => setProfile(p => ({ ...p, linkedin: e.target.value }))} icon={<Linkedin size={15} />} />
                  <Input label="Twitter / X" placeholder="twitter.com/username" value={profile.twitter} onChange={e => setProfile(p => ({ ...p, twitter: e.target.value }))} icon={<Twitter size={15} />} />
                  <Input label="Personal Website" placeholder="yoursite.com" value={profile.website} onChange={e => setProfile(p => ({ ...p, website: e.target.value }))} icon={<Globe size={15} />} />
                </div>

                {/* Skills */}
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Skills</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {profile.skills.map(skill => (
                      <span key={skill} className="inline-flex items-center gap-1.5 bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 px-3 py-1 rounded-full text-sm">
                        {skill}
                        <button onClick={() => removeSkill(skill)} className="text-indigo-400/50 hover:text-red-400"><X size={12} /></button>
                      </span>
                    ))}
                  </div>
                  <Input placeholder="Type skill and press Enter..." value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyDown={addSkill} hint="E.g. React, Docker, Machine Learning" />
                </div>
              </motion.div>
            )}

            {activeTab === 'projects' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-white/60">{projects.length} project(s) added</p>
                  <Button variant="secondary" size="sm" icon={<Plus size={14} />}
                    onClick={() => setProjects(p => [...p, { id: uid(), name: '', desc: '', tech: '', url: '' }])}>
                    Add Project
                  </Button>
                </div>
                {projects.map(proj => (
                  <div key={proj.id} className="border border-white/10 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">{proj.name || 'Untitled Project'}</p>
                      <button onClick={() => setProjects(p => p.filter(x => x.id !== proj.id))} className="text-red-400/50 hover:text-red-400 transition-colors">
                        <X size={15} />
                      </button>
                    </div>
                    <Input label="Project Name" value={proj.name} onChange={e => setProjects(p => p.map(x => x.id === proj.id ? { ...x, name: e.target.value } : x))} />
                    <Textarea label="Description" value={proj.desc} rows={2} onChange={e => setProjects(p => p.map(x => x.id === proj.id ? { ...x, desc: e.target.value } : x))} />
                    <Input label="Technologies" value={proj.tech} placeholder="React, Node.js, MongoDB" onChange={e => setProjects(p => p.map(x => x.id === proj.id ? { ...x, tech: e.target.value } : x))} />
                    <Input label="GitHub / Live URL" value={proj.url} onChange={e => setProjects(p => p.map(x => x.id === proj.id ? { ...x, url: e.target.value } : x))} icon={<Link size={14} />} />
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'template' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 gap-4">
                {templates.map(t => (
                  <motion.button
                    key={t.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedTemplate(t.id)}
                    className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                      selectedTemplate === t.id
                        ? 'border-indigo-500/50 bg-indigo-500/8'
                        : 'border-white/10 bg-white/3 hover:border-white/20'
                    }`}
                  >
                    <div className={`w-16 h-20 rounded-xl bg-gradient-to-br ${t.gradient} flex-shrink-0 flex items-end p-2`}>
                      <div className="w-full space-y-1">
                        <div className="h-1 bg-white/60 rounded-full w-3/4" />
                        <div className="h-0.5 bg-white/30 rounded-full" />
                        <div className="h-0.5 bg-white/30 rounded-full w-2/3" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-base font-bold text-white">{t.name}</p>
                        <Badge variant={selectedTemplate === t.id ? 'indigo' : 'gray'} size="xs">{t.tag}</Badge>
                      </div>
                      <p className="text-sm text-white/50 leading-relaxed">{t.desc}</p>
                      <p className="text-xs text-white/30 mt-1.5 italic">{t.preview}</p>
                    </div>
                    {selectedTemplate === t.id && (
                      <CheckCircle size={20} className="text-indigo-400 flex-shrink-0" />
                    )}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </div>

          <div className="flex justify-center">
            <Button
              variant="gradient"
              size="lg"
              icon={<Sparkles size={18} />}
              loading={generating}
              onClick={handleGenerate}
              className="px-12"
            >
              {generating ? 'Generating Portfolio...' : 'Generate Portfolio'}
            </Button>
          </div>
        </div>

        {/* Right — preview / info */}
        <div className="space-y-4">
          {generated ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle size={18} className="text-emerald-400" />
                <h3 className="font-semibold text-white">Portfolio Ready!</h3>
              </div>
              <div className={`h-40 rounded-xl bg-gradient-to-br ${templates.find(t => t.id === selectedTemplate)?.gradient} mb-4 relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-end p-4">
                  <div className="text-white">
                    <p className="font-black text-lg">{profile.name}</p>
                    <p className="text-sm opacity-80">{profile.title}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Button variant="gradient" fullWidth icon={<Eye size={14} />} onClick={() => toast.success('Opening live preview...')}>
                  Preview Portfolio
                </Button>
                <Button variant="secondary" fullWidth icon={<Download size={14} />} onClick={() => toast.success('Downloading portfolio HTML...')}>
                  Download HTML
                </Button>
                <Button variant="ghost" fullWidth icon={<Globe size={14} />} onClick={() => setShowDeployModal(true)}>
                  Deploy to GitHub Pages
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <h3 className="font-semibold text-white mb-3">Preview</h3>
              <div className="h-48 rounded-xl bg-white/3 border border-white/8 flex items-center justify-center">
                <div className="text-center text-white/30">
                  <Palette size={32} className="mx-auto mb-2" />
                  <p className="text-sm">Fill in your details and generate to see a preview</p>
                </div>
              </div>
            </div>
          )}

          {/* Selected template info */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">Selected Template</h3>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-14 rounded-xl bg-gradient-to-br ${templates.find(t => t.id === selectedTemplate)?.gradient}`} />
              <div>
                <p className="font-bold text-white">{templates.find(t => t.id === selectedTemplate)?.name}</p>
                <p className="text-xs text-white/40">{templates.find(t => t.id === selectedTemplate)?.preview}</p>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} className="text-indigo-400" />
              <h3 className="text-sm font-semibold text-white">Pro Tips</h3>
            </div>
            <ul className="space-y-2">
              {[
                'Add 3–5 real projects with live demos',
                'Include quantifiable metrics in descriptions',
                'Keep bio under 3 sentences',
                'List only skills you can discuss in interviews',
              ].map((tip, i) => (
                <li key={i} className="text-xs text-white/50 flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Deploy Modal */}
      <Modal
        isOpen={showDeployModal}
        onClose={() => setShowDeployModal(false)}
        title="Deploy to GitHub Pages"
        description="Follow these steps to publish your portfolio online for free."
        size="lg"
      >
        <div className="space-y-4">
          {[
            { step: '1', title: 'Download your portfolio HTML', desc: 'Click "Download HTML" to get your portfolio files.' },
            { step: '2', title: 'Create a GitHub repository', desc: 'Create a new repo named username.github.io (replace username with your GitHub username).' },
            { step: '3', title: 'Upload files', desc: 'Upload the downloaded HTML, CSS, and JS files to the repository root.' },
            { step: '4', title: 'Enable GitHub Pages', desc: 'Go to Settings → Pages → Source: Deploy from a branch → Select main branch.' },
            { step: '5', title: 'Your site is live!', desc: 'Visit https://username.github.io — it may take 2-3 minutes to go live.' },
          ].map((s) => (
            <div key={s.step} className="flex gap-4 items-start">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {s.step}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{s.title}</p>
                <p className="text-sm text-white/50 mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
          <div className="mt-4 flex gap-3">
            <Button variant="gradient" icon={<ExternalLink size={14} />} onClick={() => window.open('https://github.com', '_blank')}>
              Open GitHub
            </Button>
            <Button variant="secondary" icon={<Download size={14} />} onClick={() => toast.success('Downloading portfolio...')}>
              Download Files
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
