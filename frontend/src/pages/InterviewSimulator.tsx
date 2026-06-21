import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Mic,
  MicOff,
  Clock,
  ChevronRight,
  Star,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Lightbulb,
  Trophy,
  TrendingUp,
  ArrowRight,
  Send,
  Volume2,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { ScoreRing } from '../components/ui/ScoreRing';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import toast from 'react-hot-toast';

type Phase = 'setup' | 'interview' | 'feedback';

const mockQuestions = [
  {
    id: '1',
    text: 'Tell me about yourself and your journey into software engineering.',
    type: 'behavioral',
    category: 'Introduction',
    tips: ['Keep it under 2 minutes', 'Connect past to present to future', 'Highlight key achievements'],
  },
  {
    id: '2',
    text: 'Describe a time when you had to work with a difficult team member. How did you handle it?',
    type: 'behavioral',
    category: 'Teamwork',
    tips: ['Use the STAR method', 'Focus on the resolution', 'Show empathy and professionalism'],
  },
  {
    id: '3',
    text: 'Tell me about a project you are most proud of and why.',
    type: 'behavioral',
    category: 'Achievement',
    tips: ['Quantify your impact', 'Explain your specific contribution', 'Describe challenges overcome'],
  },
  {
    id: '4',
    text: 'How do you handle tight deadlines and competing priorities?',
    type: 'situational',
    category: 'Time Management',
    tips: ['Give a specific example', 'Show organized approach', 'Mention tools or frameworks you use'],
  },
  {
    id: '5',
    text: 'Where do you see yourself in 5 years?',
    type: 'behavioral',
    category: 'Goals',
    tips: ['Align with company trajectory', 'Show ambition but be realistic', 'Connect to the role'],
  },
];

const mockFeedback = [
  {
    questionId: '1',
    question: 'Tell me about yourself and your journey into software engineering.',
    score: 8.2,
    answerText: 'I started my journey in computer science at IIT Delhi...',
    strengths: ['Clear structure', 'Good use of chronological narrative', 'Connected past experience to goals'],
    improvements: ['Could be more concise', 'Add 1-2 quantifiable achievements upfront'],
    starBreakdown: { situation: 85, task: 80, action: 90, result: 75 },
    idealAnswer: 'Start with your current role, briefly mention your educational background, highlight 2-3 key achievements with numbers, and connect everything to why this role excites you.',
  },
  {
    questionId: '2',
    question: 'Describe a time when you had to work with a difficult team member.',
    score: 7.5,
    answerText: 'During my internship, I worked with a colleague who...',
    strengths: ['Good STAR structure', 'Professional tone', 'Showed conflict resolution skills'],
    improvements: ['Result could be more specific', 'Quantify the team improvement', 'Mention long-term relationship outcome'],
    starBreakdown: { situation: 90, task: 85, action: 80, result: 65 },
    idealAnswer: 'Focus on a specific conflict, describe your empathetic approach, and quantify the positive outcome (e.g., "project delivered 2 weeks ahead of schedule").',
  },
];

const roleOptions = [
  { value: 'swe', label: 'Software Engineer' },
  { value: 'sde2', label: 'SDE-2' },
  { value: 'pm', label: 'Product Manager' },
  { value: 'ds', label: 'Data Scientist' },
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Engineer' },
  { value: 'ml', label: 'ML Engineer' },
  { value: 'devops', label: 'DevOps Engineer' },
];

const companyOptions = [
  { value: 'google', label: 'Google' },
  { value: 'amazon', label: 'Amazon' },
  { value: 'microsoft', label: 'Microsoft' },
  { value: 'meta', label: 'Meta' },
  { value: 'apple', label: 'Apple' },
  { value: 'netflix', label: 'Netflix' },
  { value: 'startup', label: 'High-growth Startup' },
  { value: 'any', label: 'Any Company' },
];

const typeOptions = [
  { value: 'behavioral', label: 'Behavioral' },
  { value: 'technical', label: 'Technical' },
  { value: 'mixed', label: 'Mixed (Both)' },
];

const difficultyOptions = [
  { value: 'easy', label: '🟢 Easy — Entry Level' },
  { value: 'medium', label: '🟡 Medium — Mid Level' },
  { value: 'hard', label: '🔴 Hard — Senior Level' },
];

export const InterviewSimulator: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('setup');
  const [role, setRole] = useState('swe');
  const [company, setCompany] = useState('google');
  const [interviewType, setInterviewType] = useState('behavioral');
  const [difficulty, setDifficulty] = useState('medium');
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState<string[]>([]);
  const [timer, setTimer] = useState(120);
  const [timerActive, setTimerActive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [expandedFeedback, setExpandedFeedback] = useState<number | null>(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (timerActive && timer > 0) {
      timerRef.current = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0) {
      clearInterval(timerRef.current);
      toast('Time is up! Submit your answer.', { icon: '⏰' });
      setTimerActive(false);
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive, timer]);

  const startInterview = () => {
    setPhase('interview');
    setTimer(120);
    setTimerActive(true);
  };

  const submitAnswer = () => {
    if (!answer.trim()) {
      toast.error('Please type your answer before submitting');
      return;
    }
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    setAnswer('');
    clearInterval(timerRef.current);

    if (currentQ < mockQuestions.length - 1) {
      setCurrentQ(q => q + 1);
      setTimer(120);
      setTimerActive(true);
      setShowTips(false);
    } else {
      setPhase('feedback');
      toast.success('Interview completed! Check your feedback below.');
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const overallScore = mockFeedback.reduce((acc, f) => acc + f.score, 0) / mockFeedback.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Interview Simulator</h1>
        <p className="text-white/50 text-sm mt-1">Practice with AI and get real-time STAR-method feedback.</p>
      </div>

      <AnimatePresence mode="wait">
        {/* ─── SETUP PHASE ─── */}
        {phase === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                  <MessageSquare size={22} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Configure Your Interview</h2>
                  <p className="text-white/50 text-sm">Set up a realistic mock interview session</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <Select label="Target Role" options={roleOptions} value={role} onChange={setRole} />
                <Select label="Target Company" options={companyOptions} value={company} onChange={setCompany} />
                <Select label="Interview Type" options={typeOptions} value={interviewType} onChange={setInterviewType} />
                <Select label="Difficulty Level" options={difficultyOptions} value={difficulty} onChange={setDifficulty} />
              </div>

              {/* Session info */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: 'Questions', value: `${mockQuestions.length}`, icon: MessageSquare },
                  { label: 'Time/Question', value: '2 min', icon: Clock },
                  { label: 'AI Feedback', value: 'Instant', icon: Lightbulb },
                ].map(item => (
                  <div key={item.label} className="bg-white/4 rounded-xl p-3 text-center">
                    <item.icon size={18} className="text-indigo-400 mx-auto mb-1" />
                    <p className="text-base font-bold text-white">{item.value}</p>
                    <p className="text-xs text-white/40">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-2">
                  <Lightbulb size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-300 mb-1">Pro Tip</p>
                    <p className="text-xs text-amber-200/70">
                      Use the STAR method (Situation, Task, Action, Result) for behavioral questions. 
                      Speak naturally — our AI analyzes your structure and content, not your typing speed.
                    </p>
                  </div>
                </div>
              </div>

              <Button variant="gradient" fullWidth size="lg" icon={<Play size={18} />} onClick={startInterview}>
                Start Interview Session
              </Button>
            </div>
          </motion.div>
        )}

        {/* ─── INTERVIEW PHASE ─── */}
        {phase === 'interview' && (
          <motion.div
            key="interview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl mx-auto space-y-4"
          >
            {/* Header */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge variant="indigo">
                  Question {currentQ + 1}/{mockQuestions.length}
                </Badge>
                <Badge variant={mockQuestions[currentQ].type === 'behavioral' ? 'violet' : 'blue'} dot>
                  {mockQuestions[currentQ].type}
                </Badge>
                <span className="text-xs text-white/40">{mockQuestions[currentQ].category}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-sm font-bold ${
                  timer <= 20 ? 'border-red-500/40 bg-red-500/10 text-red-400' :
                  timer <= 60 ? 'border-amber-500/40 bg-amber-500/10 text-amber-400' :
                  'border-white/10 bg-white/5 text-white'
                }`}>
                  <Clock size={14} />
                  {formatTime(timer)}
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="flex gap-1.5">
              {mockQuestions.map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-1.5 rounded-full transition-all ${
                    i < currentQ ? 'bg-emerald-500' :
                    i === currentQ ? 'bg-indigo-500' :
                    'bg-white/10'
                  }`}
                />
              ))}
            </div>

            {/* Question */}
            <div className="bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-2xl p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                  <Volume2 size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-indigo-400 font-medium mb-1">AI Interviewer</p>
                  <p className="text-white text-lg font-medium leading-relaxed">
                    {mockQuestions[currentQ].text}
                  </p>
                </div>
              </div>

              {showTips && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-3 mt-3"
                >
                  <p className="text-xs font-semibold text-amber-400 mb-2 flex items-center gap-1">
                    <Lightbulb size={12} /> Tips for this question
                  </p>
                  <ul className="space-y-1">
                    {mockQuestions[currentQ].tips?.map((tip, i) => (
                      <li key={i} className="text-xs text-amber-200/70 flex items-start gap-1.5">
                        <ChevronRight size={12} className="mt-0.5 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              <button
                onClick={() => setShowTips(!showTips)}
                className="mt-3 text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
              >
                <Lightbulb size={12} />
                {showTips ? 'Hide tips' : 'Show tips'}
              </button>
            </div>

            {/* Answer input */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-white/70">Your Answer</label>
                <div className="flex items-center gap-2">
                  {isRecording && (
                    <span className="flex items-center gap-1 text-xs text-red-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      Recording
                    </span>
                  )}
                  <button
                    onClick={() => { setIsRecording(!isRecording); toast(isRecording ? 'Recording stopped' : 'Voice recording started (demo)'); }}
                    className={`p-2 rounded-xl transition-all ${isRecording ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
                  >
                    {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                  </button>
                </div>
              </div>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here... Use the STAR method: describe the Situation, your Task, the Action you took, and the Result."
                rows={7}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/90 text-sm placeholder:text-white/20 focus:outline-none focus:border-indigo-500/50 resize-none transition-all"
              />
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-white/30">{answer.split(/\s+/).filter(Boolean).length} words</span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => { setAnswer(''); toast('Answer cleared'); }}>
                    Clear
                  </Button>
                  <Button variant="gradient" size="sm" icon={<Send size={14} />} onClick={submitAnswer} disabled={!answer.trim()}>
                    Submit Answer
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ─── FEEDBACK PHASE ─── */}
        {phase === 'feedback' && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Overall score banner */}
            <div className="bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-6">
              <div className="flex items-center justify-between flex-wrap gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy size={20} className="text-amber-400" />
                    <h2 className="text-xl font-bold text-white">Interview Complete!</h2>
                  </div>
                  <p className="text-white/50 text-sm">
                    {roleOptions.find(r => r.value === role)?.label} at {companyOptions.find(c => c.value === company)?.label}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {[
                      { label: 'Questions answered', value: mockQuestions.length.toString() },
                      { label: 'Avg word count', value: '287' },
                      { label: 'Completion rate', value: '100%' },
                    ].map(item => (
                      <div key={item.label} className="bg-white/5 rounded-xl px-3 py-1.5">
                        <p className="text-xs text-white/40">{item.label}</p>
                        <p className="text-sm font-bold text-white">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <ScoreRing score={overallScore * 10} size={140} strokeWidth={10} label="Interview Score" colorScheme="dynamic" />
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                  <CheckCircle size={14} /> Overall Strengths
                </h3>
                <ul className="space-y-2">
                  {['Clear communication style', 'Good use of STAR structure', 'Specific examples provided', 'Professional vocabulary'].map(s => (
                    <li key={s} className="text-sm text-white/70 flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/5 backdrop-blur-xl border border-amber-500/20 rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
                  <AlertCircle size={14} /> Areas to Improve
                </h3>
                <ul className="space-y-2">
                  {['Quantify results more often', 'Be more concise in opening statements', 'Show more leadership examples', 'Mention cross-functional collaboration'].map(s => (
                    <li key={s} className="text-sm text-white/70 flex items-start gap-2">
                      <span className="text-amber-400 mt-0.5">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Per-question feedback */}
            <div>
              <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">Question-by-Question Feedback</h2>
              <div className="space-y-4">
                {mockFeedback.map((fb, i) => (
                  <div key={fb.questionId} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setExpandedFeedback(expandedFeedback === i ? null : i)}
                      className="w-full flex items-center gap-3 p-4 hover:bg-white/4 transition-colors text-left"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg flex-shrink-0 ${
                        fb.score >= 8 ? 'bg-emerald-500/15 text-emerald-400' :
                        fb.score >= 6 ? 'bg-indigo-500/15 text-indigo-400' :
                        'bg-amber-500/15 text-amber-400'
                      }`}>
                        {fb.score}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{fb.question}</p>
                        <div className="flex gap-2 mt-1">
                          <Progress value={fb.score * 10} size="xs" className="w-24" />
                          <span className="text-xs text-white/40">{fb.score}/10</span>
                        </div>
                      </div>
                      <ChevronRight size={16} className={`text-white/30 transition-transform ${expandedFeedback === i ? 'rotate-90' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {expandedFeedback === i && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 border-t border-white/8 pt-4 space-y-4">
                            {/* STAR breakdown */}
                            <div>
                              <p className="text-xs font-semibold text-white/50 mb-2">STAR Method Breakdown</p>
                              <div className="grid grid-cols-2 gap-2">
                                {Object.entries(fb.starBreakdown).map(([key, val]) => (
                                  <div key={key} className="bg-white/4 rounded-xl p-3">
                                    <div className="flex justify-between mb-1.5">
                                      <span className="text-xs font-medium text-white/60 capitalize">{key}</span>
                                      <span className="text-xs font-bold text-white">{val}%</span>
                                    </div>
                                    <Progress value={val} size="xs" />
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Strengths and improvements */}
                            <div className="grid md:grid-cols-2 gap-3">
                              <div>
                                <p className="text-xs font-semibold text-emerald-400 mb-1.5">✓ Strengths</p>
                                <ul className="space-y-1">
                                  {fb.strengths.map(s => (
                                    <li key={s} className="text-xs text-white/60 flex items-start gap-1"><span className="text-emerald-400">•</span>{s}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-amber-400 mb-1.5">⚡ Improve</p>
                                <ul className="space-y-1">
                                  {fb.improvements.map(s => (
                                    <li key={s} className="text-xs text-white/60 flex items-start gap-1"><span className="text-amber-400">•</span>{s}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Ideal answer */}
                            <div className="bg-indigo-500/8 border border-indigo-500/20 rounded-xl p-3">
                              <p className="text-xs font-semibold text-indigo-400 mb-1.5 flex items-center gap-1">
                                <Star size={12} /> Sample Ideal Answer
                              </p>
                              <p className="text-xs text-white/60 leading-relaxed">{fb.idealAnswer}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <Button variant="gradient" icon={<RotateCcw size={16} />} onClick={() => { setPhase('setup'); setCurrentQ(0); setAnswers([]); }}>
                Practice Again
              </Button>
              <Button variant="secondary" icon={<TrendingUp size={16} />}>
                View Progress History
              </Button>
              <Button variant="secondary" icon={<ArrowRight size={16} />} iconPosition="right">
                Work on Weaknesses
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
