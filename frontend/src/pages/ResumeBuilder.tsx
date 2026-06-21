import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Plus,
  Trash2,
  GripVertical,
  Download,
  Save,
  Eye,
  Layers,
  User,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import toast from 'react-hot-toast';

type TemplateName = 'modern' | 'classic' | 'creative' | 'minimal';
type SectionKey = 'personal' | 'summary' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'awards';

interface ResumeData {
  name: string; email: string; phone: string; location: string; title: string;
  linkedin: string; github: string;
  summary: string;
  experience: Array<{ id: string; company: string; role: string; start: string; end: string; bullets: string[] }>;
  education: Array<{ id: string; school: string; degree: string; field: string; gpa: string; year: string }>;
  skills: string[];
  projects: Array<{ id: string; name: string; desc: string; tech: string; link: string }>;
  certifications: Array<{ id: string; name: string; issuer: string; date: string }>;
  awards: Array<{ id: string; title: string; org: string; year: string }>;
}

const templates: { id: TemplateName; name: string; desc: string; accent: string }[] = [
  { id: 'modern', name: 'Modern', desc: 'Clean with sidebar', accent: 'from-indigo-500 to-violet-500' },
  { id: 'classic', name: 'Classic', desc: 'Traditional layout', accent: 'from-blue-500 to-cyan-500' },
  { id: 'creative', name: 'Creative', desc: 'Bold header design', accent: 'from-pink-500 to-rose-500' },
  { id: 'minimal', name: 'Minimal', desc: 'Typography-focused', accent: 'from-gray-500 to-slate-500' },
];

const atsKeywords = {
  matched: ['Python', 'React', 'REST APIs', 'Git', 'Agile', 'AWS', 'SQL', 'TypeScript'],
  missing: ['Kubernetes', 'Docker', 'CI/CD', 'GraphQL', 'Redis', 'Microservices'],
};

const initialData: ResumeData = {
  name: 'Priya Sharma',
  email: 'priya.sharma@example.com',
  phone: '+91 98765 43210',
  location: 'Bangalore, India',
  title: 'Software Engineer',
  linkedin: 'linkedin.com/in/priyasharma',
  github: 'github.com/priyasharma',
  summary: 'Motivated software engineer with 2+ years of experience building scalable web applications. Proficient in React, Node.js, and Python. Passionate about clean code and user-centric design.',
  experience: [
    {
      id: '1',
      company: 'TechCorp Solutions',
      role: 'Junior Software Engineer',
      start: 'Jan 2023',
      end: 'Present',
      bullets: [
        'Developed REST APIs serving 500K+ daily requests using Node.js and Express',
        'Reduced page load time by 40% by optimizing React component rendering',
        'Led migration of legacy codebase to TypeScript, improving code quality by 30%',
      ],
    },
  ],
  education: [
    {
      id: '1',
      school: 'Indian Institute of Technology, Delhi',
      degree: 'B.Tech',
      field: 'Computer Science',
      gpa: '8.7/10',
      year: '2022',
    },
  ],
  skills: ['Python', 'React', 'TypeScript', 'Node.js', 'SQL', 'AWS', 'Git', 'REST APIs', 'Agile'],
  projects: [
    {
      id: '1',
      name: 'AskMyPDF',
      desc: 'AI-powered PDF Q&A app using RAG architecture with LangChain and OpenAI GPT-4',
      tech: 'Python, LangChain, OpenAI, FastAPI, React',
      link: 'github.com/priyasharma/askmypdf',
    },
  ],
  certifications: [
    { id: '1', name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', date: 'Dec 2023' },
  ],
  awards: [
    { id: '1', title: 'Hackathon Winner', org: 'HackIndia 2023', year: '2023' },
  ],
};

const sections: { key: SectionKey; label: string; icon: React.ElementType }[] = [
  { key: 'personal', label: 'Personal Info', icon: User },
  { key: 'summary', label: 'Summary', icon: FileText },
  { key: 'experience', label: 'Experience', icon: Briefcase },
  { key: 'education', label: 'Education', icon: GraduationCap },
  { key: 'skills', label: 'Skills', icon: Code },
  { key: 'projects', label: 'Projects', icon: Layers },
  { key: 'certifications', label: 'Certifications', icon: Award },
  { key: 'awards', label: 'Awards', icon: Award },
];

const uid = () => Math.random().toString(36).slice(2, 9);

export const ResumeBuilder: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionKey>('personal');
  const [template, setTemplate] = useState<TemplateName>('modern');
  const [data, setData] = useState<ResumeData>(initialData);
  const [newSkill, setNewSkill] = useState('');
  const [saving, setSaving] = useState(false);
  const [expandedExp, setExpandedExp] = useState<string | null>('1');
  const atsScore = 72;

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1200));
    setSaving(false);
    toast.success('Resume saved successfully!');
  };

  const addSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      setData(d => ({ ...d, skills: [...d.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setData(d => ({ ...d, skills: d.skills.filter(s => s !== skill) }));
  };

  const addExpEntry = () => {
    const newEntry = { id: uid(), company: '', role: '', start: '', end: 'Present', bullets: [''] };
    setData(d => ({ ...d, experience: [...d.experience, newEntry] }));
    setExpandedExp(newEntry.id);
  };

  const addProject = () => {
    const newP = { id: uid(), name: '', desc: '', tech: '', link: '' };
    setData(d => ({ ...d, projects: [...d.projects, newP] }));
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-7rem)] -mt-2">
      {/* Left panel */}
      <div className="w-80 flex flex-col gap-4 flex-shrink-0 overflow-y-auto">
        {/* ATS Score */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">ATS Score</span>
            <Badge variant={atsScore >= 80 ? 'green' : atsScore >= 60 ? 'yellow' : 'red'}>
              {atsScore}/100
            </Badge>
          </div>
          <Progress value={atsScore} size="md" />
          <p className="text-xs text-white/40 mt-2">Add missing keywords to boost your score</p>
        </div>

        {/* ATS Keywords */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Sparkles size={14} className="text-indigo-400" /> Keywords
          </h3>
          <div>
            <p className="text-xs text-emerald-400 font-medium mb-2">✓ Found ({atsKeywords.matched.length})</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {atsKeywords.matched.map(k => (
                <span key={k} className="text-[10px] bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle size={8} /> {k}
                </span>
              ))}
            </div>
            <p className="text-xs text-red-400 font-medium mb-2">✗ Missing ({atsKeywords.missing.length})</p>
            <div className="flex flex-wrap gap-1.5">
              {atsKeywords.missing.map(k => (
                <span key={k} className="text-[10px] bg-red-500/15 border border-red-500/25 text-red-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <XCircle size={8} /> {k}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Section nav */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-3">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 px-1">Sections</p>
          {sections.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all mb-0.5 ${
                activeSection === key
                  ? 'bg-indigo-500/15 text-white border border-indigo-500/20'
                  : 'text-white/50 hover:text-white hover:bg-white/6'
              }`}
            >
              <Icon size={15} className={activeSection === key ? 'text-indigo-400' : 'text-current'} />
              {label}
            </button>
          ))}
        </div>

        {/* Template selector */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Template</p>
          <div className="grid grid-cols-2 gap-2">
            {templates.map(t => (
              <motion.button
                key={t.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setTemplate(t.id)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  template === t.id
                    ? 'border-indigo-500/50 bg-indigo-500/10'
                    : 'border-white/10 bg-white/3 hover:border-white/20'
                }`}
              >
                <div className={`h-1.5 rounded-full bg-gradient-to-r ${t.accent} mb-2`} />
                <p className="text-xs font-semibold text-white">{t.name}</p>
                <p className="text-[10px] text-white/40">{t.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="gradient" fullWidth icon={<Save size={15} />} loading={saving} onClick={handleSave}>
            Save
          </Button>
          <Button variant="secondary" icon={<Download size={15} />} onClick={() => toast.success('Preparing PDF export...')}>
            PDF
          </Button>
        </div>
      </div>

      {/* Middle — section editor */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 min-h-full">
          <AnimatePresence mode="wait">
            {activeSection === 'personal' && (
              <motion.div
                key="personal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <User size={18} className="text-indigo-400" /> Personal Information
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Full Name" value={data.name} onChange={e => setData(d => ({ ...d, name: e.target.value }))} />
                  <Input label="Professional Title" value={data.title} onChange={e => setData(d => ({ ...d, title: e.target.value }))} />
                  <Input label="Email" type="email" value={data.email} onChange={e => setData(d => ({ ...d, email: e.target.value }))} />
                  <Input label="Phone" value={data.phone} onChange={e => setData(d => ({ ...d, phone: e.target.value }))} />
                  <Input label="Location" value={data.location} onChange={e => setData(d => ({ ...d, location: e.target.value }))} />
                  <Input label="LinkedIn URL" value={data.linkedin} onChange={e => setData(d => ({ ...d, linkedin: e.target.value }))} />
                  <Input label="GitHub URL" value={data.github} onChange={e => setData(d => ({ ...d, github: e.target.value }))} />
                </div>
              </motion.div>
            )}

            {activeSection === 'summary' && (
              <motion.div key="summary" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-indigo-400" /> Professional Summary
                </h2>
                <Textarea
                  label="Summary"
                  value={data.summary}
                  onChange={e => setData(d => ({ ...d, summary: e.target.value }))}
                  rows={6}
                  hint="Aim for 3-4 concise sentences highlighting your value proposition."
                />
                <div className="mt-3 flex items-center justify-between text-xs text-white/30">
                  <span>{data.summary.length} characters</span>
                  <Button variant="ghost" size="xs" icon={<Sparkles size={12} />}>
                    AI Rewrite
                  </Button>
                </div>
              </motion.div>
            )}

            {activeSection === 'experience' && (
              <motion.div key="experience" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Briefcase size={18} className="text-indigo-400" /> Experience
                  </h2>
                  <Button variant="secondary" size="sm" icon={<Plus size={14} />} onClick={addExpEntry}>Add</Button>
                </div>
                <div className="space-y-4">
                  {data.experience.map(exp => (
                    <div key={exp.id} className="border border-white/10 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setExpandedExp(expandedExp === exp.id ? null : exp.id)}
                        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                      >
                        <div className="text-left">
                          <p className="text-sm font-semibold text-white">{exp.role || 'New Position'}</p>
                          <p className="text-xs text-white/40">{exp.company || 'Company'} · {exp.start} - {exp.end}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => { e.stopPropagation(); setData(d => ({ ...d, experience: d.experience.filter(x => x.id !== exp.id) })); }}
                            className="p-1 rounded-lg text-red-400/50 hover:text-red-400 hover:bg-red-500/10 transition-all"
                          >
                            <Trash2 size={14} />
                          </button>
                          {expandedExp === exp.id ? <ChevronUp size={16} className="text-white/40" /> : <ChevronDown size={16} className="text-white/40" />}
                        </div>
                      </button>
                      {expandedExp === exp.id && (
                        <div className="p-4 border-t border-white/8 space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <Input label="Company" value={exp.company} onChange={e => setData(d => ({ ...d, experience: d.experience.map(x => x.id === exp.id ? { ...x, company: e.target.value } : x) }))} />
                            <Input label="Job Title" value={exp.role} onChange={e => setData(d => ({ ...d, experience: d.experience.map(x => x.id === exp.id ? { ...x, role: e.target.value } : x) }))} />
                            <Input label="Start Date" placeholder="Jan 2023" value={exp.start} onChange={e => setData(d => ({ ...d, experience: d.experience.map(x => x.id === exp.id ? { ...x, start: e.target.value } : x) }))} />
                            <Input label="End Date" placeholder="Present" value={exp.end} onChange={e => setData(d => ({ ...d, experience: d.experience.map(x => x.id === exp.id ? { ...x, end: e.target.value } : x) }))} />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-white/70 mb-2 block">Bullet Points</label>
                            {exp.bullets.map((b, bi) => (
                              <div key={bi} className="flex gap-2 mb-2">
                                <input
                                  value={b}
                                  onChange={e => setData(d => ({ ...d, experience: d.experience.map(x => x.id === exp.id ? { ...x, bullets: x.bullets.map((bt, bti) => bti === bi ? e.target.value : bt) } : x) }))}
                                  placeholder="• Describe achievement with metrics..."
                                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/90 placeholder:text-white/25 focus:outline-none focus:border-indigo-500/50 transition-all"
                                />
                                <button onClick={() => setData(d => ({ ...d, experience: d.experience.map(x => x.id === exp.id ? { ...x, bullets: x.bullets.filter((_, i) => i !== bi) } : x) }))} className="p-2 text-red-400/50 hover:text-red-400 transition-colors">
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            ))}
                            <Button variant="ghost" size="xs" icon={<Plus size={12} />}
                              onClick={() => setData(d => ({ ...d, experience: d.experience.map(x => x.id === exp.id ? { ...x, bullets: [...x.bullets, ''] } : x) }))}>
                              Add bullet
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeSection === 'skills' && (
              <motion.div key="skills" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Code size={18} className="text-indigo-400" /> Skills
                </h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  {data.skills.map(skill => (
                    <span key={skill} className="inline-flex items-center gap-1.5 bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 px-3 py-1 rounded-full text-sm">
                      {skill}
                      <button onClick={() => removeSkill(skill)} className="text-indigo-400/50 hover:text-red-400 transition-colors">
                        <XCircle size={13} />
                      </button>
                    </span>
                  ))}
                </div>
                <Input
                  placeholder="Type a skill and press Enter..."
                  value={newSkill}
                  onChange={e => setNewSkill(e.target.value)}
                  onKeyDown={addSkill}
                  hint="E.g. React, Python, System Design, AWS"
                />
                <div className="mt-4">
                  <p className="text-xs text-white/40 mb-2">Suggested based on your target role:</p>
                  <div className="flex flex-wrap gap-2">
                    {atsKeywords.missing.map(k => (
                      <button key={k} onClick={() => setData(d => ({ ...d, skills: [...d.skills, k] }))}
                        className="text-xs bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-indigo-500/30 px-2.5 py-1 rounded-full transition-all flex items-center gap-1">
                        <Plus size={11} /> {k}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'education' && (
              <motion.div key="education" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <GraduationCap size={18} className="text-indigo-400" /> Education
                  </h2>
                  <Button variant="secondary" size="sm" icon={<Plus size={14} />}
                    onClick={() => setData(d => ({ ...d, education: [...d.education, { id: uid(), school: '', degree: '', field: '', gpa: '', year: '' }] }))}>
                    Add
                  </Button>
                </div>
                {data.education.map(edu => (
                  <div key={edu.id} className="border border-white/10 rounded-xl p-4 mb-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Institution" value={edu.school} onChange={e => setData(d => ({ ...d, education: d.education.map(x => x.id === edu.id ? { ...x, school: e.target.value } : x) }))} className="col-span-2" />
                      <Input label="Degree" placeholder="B.Tech / B.Sc / MBA" value={edu.degree} onChange={e => setData(d => ({ ...d, education: d.education.map(x => x.id === edu.id ? { ...x, degree: e.target.value } : x) }))} />
                      <Input label="Field of Study" placeholder="Computer Science" value={edu.field} onChange={e => setData(d => ({ ...d, education: d.education.map(x => x.id === edu.id ? { ...x, field: e.target.value } : x) }))} />
                      <Input label="GPA / Percentage" value={edu.gpa} onChange={e => setData(d => ({ ...d, education: d.education.map(x => x.id === edu.id ? { ...x, gpa: e.target.value } : x) }))} />
                      <Input label="Graduation Year" value={edu.year} onChange={e => setData(d => ({ ...d, education: d.education.map(x => x.id === edu.id ? { ...x, year: e.target.value } : x) }))} />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeSection === 'projects' && (
              <motion.div key="projects" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Layers size={18} className="text-indigo-400" /> Projects
                  </h2>
                  <Button variant="secondary" size="sm" icon={<Plus size={14} />} onClick={addProject}>Add</Button>
                </div>
                {data.projects.map(proj => (
                  <div key={proj.id} className="border border-white/10 rounded-xl p-4 mb-4 space-y-3">
                    <Input label="Project Name" value={proj.name} onChange={e => setData(d => ({ ...d, projects: d.projects.map(x => x.id === proj.id ? { ...x, name: e.target.value } : x) }))} />
                    <Textarea label="Description" value={proj.desc} rows={2} onChange={e => setData(d => ({ ...d, projects: d.projects.map(x => x.id === proj.id ? { ...x, desc: e.target.value } : x) }))} />
                    <Input label="Technologies Used" value={proj.tech} onChange={e => setData(d => ({ ...d, projects: d.projects.map(x => x.id === proj.id ? { ...x, tech: e.target.value } : x) }))} hint="Comma separated: React, Node.js, MongoDB" />
                    <Input label="GitHub / Live Link" value={proj.link} onChange={e => setData(d => ({ ...d, projects: d.projects.map(x => x.id === proj.id ? { ...x, link: e.target.value } : x) }))} />
                  </div>
                ))}
              </motion.div>
            )}

            {activeSection === 'certifications' && (
              <motion.div key="certifications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Award size={18} className="text-indigo-400" /> Certifications
                  </h2>
                  <Button variant="secondary" size="sm" icon={<Plus size={14} />}
                    onClick={() => setData(d => ({ ...d, certifications: [...d.certifications, { id: uid(), name: '', issuer: '', date: '' }] }))}>
                    Add
                  </Button>
                </div>
                {data.certifications.map(cert => (
                  <div key={cert.id} className="border border-white/10 rounded-xl p-4 mb-4 grid grid-cols-2 gap-3">
                    <Input label="Certification Name" value={cert.name} onChange={e => setData(d => ({ ...d, certifications: d.certifications.map(x => x.id === cert.id ? { ...x, name: e.target.value } : x) }))} className="col-span-2" />
                    <Input label="Issuing Organization" value={cert.issuer} onChange={e => setData(d => ({ ...d, certifications: d.certifications.map(x => x.id === cert.id ? { ...x, issuer: e.target.value } : x) }))} />
                    <Input label="Date Issued" placeholder="Dec 2023" value={cert.date} onChange={e => setData(d => ({ ...d, certifications: d.certifications.map(x => x.id === cert.id ? { ...x, date: e.target.value } : x) }))} />
                  </div>
                ))}
              </motion.div>
            )}

            {activeSection === 'awards' && (
              <motion.div key="awards" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Award size={18} className="text-indigo-400" /> Awards & Achievements
                  </h2>
                  <Button variant="secondary" size="sm" icon={<Plus size={14} />}
                    onClick={() => setData(d => ({ ...d, awards: [...d.awards, { id: uid(), title: '', org: '', year: '' }] }))}>
                    Add
                  </Button>
                </div>
                {data.awards.map(award => (
                  <div key={award.id} className="border border-white/10 rounded-xl p-4 mb-4 grid grid-cols-2 gap-3">
                    <Input label="Award Title" value={award.title} onChange={e => setData(d => ({ ...d, awards: d.awards.map(x => x.id === award.id ? { ...x, title: e.target.value } : x) }))} className="col-span-2" />
                    <Input label="Organization" value={award.org} onChange={e => setData(d => ({ ...d, awards: d.awards.map(x => x.id === award.id ? { ...x, org: e.target.value } : x) }))} />
                    <Input label="Year" value={award.year} onChange={e => setData(d => ({ ...d, awards: d.awards.map(x => x.id === award.id ? { ...x, year: e.target.value } : x) }))} />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right panel — Preview */}
      <div className="w-80 flex-shrink-0 overflow-y-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 mb-3">
          <div className="flex items-center gap-2 mb-3">
            <Eye size={14} className="text-indigo-400" />
            <span className="text-sm font-semibold text-white">Live Preview</span>
            <Badge variant="indigo" size="xs">{template}</Badge>
          </div>
        </div>

        {/* Resume preview */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
          {/* Modern template preview */}
          <div className="bg-gradient-to-br from-indigo-700 to-violet-700 p-5 text-white">
            <h1 className="text-xl font-black">{data.name || 'Your Name'}</h1>
            <p className="text-indigo-200 text-sm font-medium">{data.title || 'Professional Title'}</p>
            <div className="flex flex-wrap gap-x-3 mt-2 text-xs text-indigo-300">
              {data.email && <span>{data.email}</span>}
              {data.phone && <span>{data.phone}</span>}
              {data.location && <span>{data.location}</span>}
            </div>
          </div>
          <div className="p-4 text-gray-800">
            {data.summary && (
              <div className="mb-4">
                <h2 className="text-xs font-black uppercase tracking-wider text-indigo-700 mb-1.5">Summary</h2>
                <p className="text-xs text-gray-600 leading-relaxed">{data.summary}</p>
              </div>
            )}
            {data.experience.length > 0 && (
              <div className="mb-4">
                <h2 className="text-xs font-black uppercase tracking-wider text-indigo-700 mb-2">Experience</h2>
                {data.experience.map(exp => (
                  <div key={exp.id} className="mb-3">
                    <div className="flex justify-between items-start">
                      <p className="text-xs font-bold text-gray-800">{exp.role || 'Position'}</p>
                      <p className="text-[10px] text-gray-500">{exp.start} - {exp.end}</p>
                    </div>
                    <p className="text-[10px] text-indigo-600 font-medium mb-1">{exp.company}</p>
                    <ul className="space-y-0.5">
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} className="text-[10px] text-gray-600 flex gap-1"><span>•</span><span>{b}</span></li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {data.skills.length > 0 && (
              <div>
                <h2 className="text-xs font-black uppercase tracking-wider text-indigo-700 mb-2">Skills</h2>
                <div className="flex flex-wrap gap-1">
                  {data.skills.map(s => (
                    <span key={s} className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
