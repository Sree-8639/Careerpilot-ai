import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  FileText,
  Sparkles,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  BarChart3,
  Zap,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { ScoreRing } from '../components/ui/ScoreRing';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import toast from 'react-hot-toast';

const mockAnalysis = {
  overallScore: 74,
  formatScore: 82,
  keywordScore: 68,
  impactScore: 71,
  readabilityScore: 85,
  keywords: {
    found: ['Python', 'React', 'REST APIs', 'Git', 'Agile', 'SQL', 'TypeScript', 'Node.js', 'AWS'],
    missing: ['Kubernetes', 'Docker', 'CI/CD', 'GraphQL', 'Redis', 'Microservices', 'Terraform'],
  },
  suggestions: [
    {
      section: 'Work Experience',
      priority: 'high' as const,
      issue: 'Bullet points lack quantifiable metrics',
      suggestion: 'Add numbers, percentages, and scale to demonstrate impact.',
      before: 'Improved application performance by optimizing code.',
      after: 'Reduced API response time by 45% through query optimization, serving 2M+ users.',
    },
    {
      section: 'Skills',
      priority: 'high' as const,
      issue: 'Missing critical keywords from job description',
      suggestion: 'Add Docker, Kubernetes, and CI/CD to your skills section.',
      before: 'Python, React, AWS',
      after: 'Python, React, AWS, Docker, Kubernetes, CI/CD pipelines',
    },
    {
      section: 'Summary',
      priority: 'medium' as const,
      issue: 'Summary does not mention target role keywords',
      suggestion: 'Include role-specific keywords in the first 2 sentences.',
      before: 'Experienced software engineer with full-stack skills.',
      after: 'Backend engineer specializing in distributed systems and microservices architecture...',
    },
    {
      section: 'Format',
      priority: 'low' as const,
      issue: 'Font inconsistency in headers',
      suggestion: 'Ensure all section headers use the same font family and weight.',
      before: '',
      after: '',
    },
  ],
};

export const ResumeAnalyzer: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<typeof mockAnalysis | null>(null);
  const [expandedSuggestion, setExpandedSuggestion] = useState<number | null>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.docx'))) {
      setUploadedFile(file);
      toast.success(`${file.name} uploaded!`);
    } else {
      toast.error('Please upload a PDF or DOCX file');
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      toast.success(`${file.name} uploaded!`);
    }
  };

  const handleAnalyze = async () => {
    if (!uploadedFile && !jobDescription.trim()) {
      toast.error('Please upload a resume or paste a job description');
      return;
    }
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 2500));
    setAnalysis(mockAnalysis);
    setAnalyzing(false);
    toast.success('Analysis complete!');
  };

  const priorityBadgeVariant = { high: 'red' as const, medium: 'yellow' as const, low: 'gray' as const };
  const priorityLabel = { high: 'High Priority', medium: 'Medium', low: 'Low' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Resume Analyzer</h1>
        <p className="text-white/50 text-sm mt-1">Get instant ATS score and actionable improvements for your resume.</p>
      </div>

      {!analysis ? (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload zone */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200 cursor-pointer ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : uploadedFile
                  ? 'border-emerald-500/50 bg-emerald-500/5'
                  : 'border-white/15 bg-white/3 hover:border-white/30 hover:bg-white/5'
              }`}
              onClick={() => document.getElementById('resumeInput')?.click()}
            >
              <input id="resumeInput" type="file" accept=".pdf,.docx" className="hidden" onChange={handleFileInput} />

              {uploadedFile ? (
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <p className="text-white font-semibold">{uploadedFile.name}</p>
                  <p className="text-white/40 text-sm mt-1">{(uploadedFile.size / 1024).toFixed(1)} KB</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                    className="mt-3 text-xs text-red-400 hover:text-red-300 transition-colors"
                  >
                    Remove file
                  </button>
                </div>
              ) : (
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-4">
                    <Upload size={28} className="text-indigo-400" />
                  </div>
                  <p className="text-white font-semibold">Drop your resume here</p>
                  <p className="text-white/40 text-sm mt-1">or click to browse files</p>
                  <p className="text-white/25 text-xs mt-2">PDF or DOCX · Max 10MB</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Job Description */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <FileText size={16} className="text-violet-400" />
                <h3 className="text-sm font-semibold text-white">Paste Job Description</h3>
                <Badge variant="violet" size="xs">Optional</Badge>
              </div>
              <Textarea
                placeholder="Paste the full job description here to get a tailored analysis with role-specific keyword matching..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="flex-1 min-h-[180px]"
                resize="none"
              />
              {jobDescription.length > 0 && (
                <p className="text-xs text-white/30 mt-2">{jobDescription.length} characters</p>
              )}
            </div>
          </motion.div>

          <div className="lg:col-span-2 flex justify-center">
            <Button
              variant="gradient"
              size="lg"
              icon={analyzing ? undefined : <Sparkles size={18} />}
              loading={analyzing}
              onClick={handleAnalyze}
              className="px-12"
            >
              {analyzing ? 'Analyzing your resume...' : 'Analyze Resume'}
            </Button>
          </div>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          {/* Re-analyze button */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2">
              <CheckCircle size={14} className="text-emerald-400" />
              <span className="text-sm text-emerald-300 font-medium">Analysis complete</span>
            </div>
            <Button variant="ghost" size="sm" icon={<RefreshCw size={14} />} onClick={() => setAnalysis(null)}>
              Analyze Another
            </Button>
          </div>

          {/* Score overview */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-6">ATS Score Breakdown</h2>
            <div className="flex flex-wrap gap-8 justify-center">
              <ScoreRing score={analysis.overallScore} size={160} strokeWidth={12} label="Overall ATS" colorScheme="dynamic" />
              <div className="flex flex-col justify-center gap-4 flex-1 min-w-[200px]">
                {[
                  { label: 'Format & Structure', value: analysis.formatScore, color: 'indigo' as const },
                  { label: 'Keyword Match', value: analysis.keywordScore, color: 'violet' as const },
                  { label: 'Impact & Metrics', value: analysis.impactScore, color: 'yellow' as const },
                  { label: 'Readability', value: analysis.readabilityScore, color: 'green' as const },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="text-sm text-white/60 w-36 flex-shrink-0">{item.label}</span>
                    <Progress value={item.value} variant={item.color === 'violet' ? 'default' : item.color === 'yellow' ? 'yellow' : item.color === 'green' ? 'green' : 'indigo'} className="flex-1" size="sm" />
                    <span className="text-sm font-semibold text-white w-8 text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Keywords */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                <CheckCircle size={14} /> Found Keywords ({analysis.keywords.found.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.keywords.found.map(k => (
                  <span key={k} className="text-xs bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 px-2.5 py-1 rounded-full">
                    {k}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-red-500/10 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
                <XCircle size={14} /> Missing Keywords ({analysis.keywords.missing.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.keywords.missing.map(k => (
                  <span key={k} className="text-xs bg-red-500/15 border border-red-500/25 text-red-300 px-2.5 py-1 rounded-full">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <div>
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">
              Improvement Suggestions ({analysis.suggestions.length})
            </h2>
            <div className="space-y-3">
              {analysis.suggestions.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedSuggestion(expandedSuggestion === i ? null : i)}
                    className="w-full flex items-center gap-3 p-4 hover:bg-white/4 transition-colors text-left"
                  >
                    <AlertCircle size={16} className={
                      s.priority === 'high' ? 'text-red-400' :
                      s.priority === 'medium' ? 'text-amber-400' :
                      'text-gray-400'
                    } />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <Badge variant={priorityBadgeVariant[s.priority]} size="xs">{priorityLabel[s.priority]}</Badge>
                        <span className="text-xs text-white/40">{s.section}</span>
                      </div>
                      <p className="text-sm font-medium text-white">{s.issue}</p>
                    </div>
                    <ChevronRight size={16} className={`text-white/30 transition-transform ${expandedSuggestion === i ? 'rotate-90' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {expandedSuggestion === i && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 space-y-3 border-t border-white/8 pt-3">
                          <div className="flex items-start gap-2 bg-indigo-500/8 rounded-xl p-3">
                            <Sparkles size={14} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-white/70">{s.suggestion}</p>
                          </div>
                          {s.before && s.after && (
                            <div className="grid md:grid-cols-2 gap-3">
                              <div className="bg-red-500/8 border border-red-500/20 rounded-xl p-3">
                                <p className="text-xs font-semibold text-red-400 mb-1.5">❌ Before</p>
                                <p className="text-xs text-white/60">{s.before}</p>
                              </div>
                              <div className="bg-emerald-500/8 border border-emerald-500/20 rounded-xl p-3">
                                <p className="text-xs font-semibold text-emerald-400 mb-1.5">✅ After</p>
                                <p className="text-xs text-white/60">{s.after}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Button variant="gradient" icon={<ArrowRight size={16} />} iconPosition="right">
              Fix in Resume Builder
            </Button>
            <Button variant="secondary" icon={<BarChart3 size={16} />}>
              Export Report
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
