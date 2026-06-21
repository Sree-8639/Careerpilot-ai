import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  Zap,
  CheckCircle,
  Loader2,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../services/api';
import toast from 'react-hot-toast';

const benefits = [
  'AI-powered resume builder with ATS scoring',
  'Interview simulator with real-time feedback',
  'Personalized career roadmap generation',
  'Skill gap analysis vs. top companies',
];

export const Auth: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  // Form state
  const [loginForm, setLoginForm] = useState({ email: '', password: '', rememberMe: false });
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' as 'student' | 'professional',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { login: storeLogin } = useAuthStore();
  const navigate = useNavigate();

  const validateLogin = () => {
    const errs: Record<string, string> = {};
    if (!loginForm.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(loginForm.email)) errs.email = 'Enter a valid email';
    if (!loginForm.password) errs.password = 'Password is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateRegister = () => {
    const errs: Record<string, string> = {};
    if (!registerForm.fullName.trim()) errs.fullName = 'Full name is required';
    if (!registerForm.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(registerForm.email)) errs.email = 'Enter a valid email';
    if (!registerForm.password) errs.password = 'Password is required';
    else if (registerForm.password.length < 8) errs.password = 'Password must be at least 8 characters';
    if (registerForm.password !== registerForm.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateLogin()) return;
    setLoading(true);
    try {
      const response = await authApi.login(loginForm);
      storeLogin(response.data.user, response.data.tokens.accessToken, response.data.tokens.refreshToken);
      toast.success(`Welcome back, ${response.data.user.fullName.split(' ')[0]}! 🚀`);
      navigate('/dashboard');
    } catch {
      // Demo mode: allow any login
      const mockUser = {
        id: '1',
        fullName: loginForm.email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email: loginForm.email,
        role: 'student' as const,
        experienceLevel: 'entry',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      storeLogin(mockUser, 'demo-token-' + Date.now(), 'demo-refresh-' + Date.now());
      toast.success(`Welcome back! 🚀`);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateRegister()) return;
    setLoading(true);
    try {
      const response = await authApi.register(registerForm);
      storeLogin(response.data.user, response.data.tokens.accessToken, response.data.tokens.refreshToken);
      toast.success(`Welcome to CareerPilot, ${response.data.user.fullName.split(' ')[0]}! 🎉`);
      navigate('/dashboard');
    } catch {
      // Demo mode
      const mockUser = {
        id: '1',
        fullName: registerForm.fullName,
        email: registerForm.email,
        role: registerForm.role,
        experienceLevel: 'entry',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      storeLogin(mockUser, 'demo-token-' + Date.now(), 'demo-refresh-' + Date.now());
      toast.success(`Welcome to CareerPilot, ${registerForm.fullName.split(' ')[0]}! 🎉`);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-[45%] bg-gradient-to-br from-indigo-950 via-violet-950 to-gray-950 relative overflow-hidden p-12">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-violet-500/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-16">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <Zap size={18} className="text-white" />
            </div>
            <span className="font-bold text-xl text-white">
              Career<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Pilot</span>
              <span className="ml-1 text-xs text-indigo-400 bg-indigo-500/15 rounded px-1.5 py-0.5">AI</span>
            </span>
          </Link>

          <h2 className="text-4xl font-black text-white mb-4 leading-tight">
            Your career,{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              supercharged.
            </span>
          </h2>
          <p className="text-white/50 text-lg mb-10 leading-relaxed">
            Join 50,000+ students and professionals who use CareerPilot AI to land jobs at top companies.
          </p>

          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle size={12} className="text-emerald-400" />
                </div>
                <p className="text-white/60 text-sm">{benefit}</p>
              </div>
            ))}
          </div>

          {/* Testimonial snippet */}
          <div className="mt-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
            <p className="text-white/70 text-sm italic mb-4">
              "CareerPilot helped me increase my resume ATS score from 42 to 91. Got my Google offer in 3 months!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs">
                PS
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Priya Sharma</p>
                <p className="text-xs text-white/40">SDE-2 at Google</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - Auth form */}
      <div className="flex-1 flex items-center justify-center p-6 relative">
        <div className="absolute inset-0 mesh-bg opacity-30" />

        <div className="relative w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-white">CareerPilot AI</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-glass-lg"
          >
            {/* Tab switcher */}
            <div className="flex bg-white/5 rounded-2xl p-1 mb-8">
              {(['login', 'register'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => { setMode(tab); setErrors({}); }}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    mode === tab
                      ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {tab === 'login' ? 'Log In' : 'Sign Up'}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {mode === 'login' ? (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleLogin}
                  className="space-y-5"
                >
                  <div>
                    <h1 className="text-2xl font-black text-white mb-1">Welcome back 👋</h1>
                    <p className="text-white/40 text-sm">Log in to continue your career journey.</p>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">Email address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                      <input
                        type="email"
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className={`w-full bg-white/5 border ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-indigo-500/50'} rounded-xl pl-10 pr-4 py-3 text-white/90 text-sm placeholder:text-white/25 focus:outline-none transition-all`}
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-red-400">⚠ {errors.email}</p>}
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-sm font-medium text-white/70">Password</label>
                      <button type="button" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        placeholder="••••••••"
                        className={`w-full bg-white/5 border ${errors.password ? 'border-red-500/50' : 'border-white/10 focus:border-indigo-500/50'} rounded-xl pl-10 pr-11 py-3 text-white/90 text-sm placeholder:text-white/25 focus:outline-none transition-all`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                      >
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {errors.password && <p className="mt-1 text-xs text-red-400">⚠ {errors.password}</p>}
                  </div>

                  {/* Remember me */}
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={loginForm.rememberMe}
                      onChange={(e) => setLoginForm({ ...loginForm, rememberMe: e.target.checked })}
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500/30"
                    />
                    <span className="text-sm text-white/50">Remember me for 30 days</span>
                  </label>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold py-3 rounded-xl hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? <Loader2 size={18} className="animate-spin" /> : null}
                    {loading ? 'Logging in...' : 'Log In'}
                    {!loading && <ArrowRight size={16} />}
                  </motion.button>

                  <p className="text-center text-sm text-white/40">
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => { setMode('register'); setErrors({}); }}
                      className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                    >
                      Sign up free
                    </button>
                  </p>
                </motion.form>
              ) : (
                <motion.form
                  key="register"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleRegister}
                  className="space-y-4"
                >
                  <div>
                    <h1 className="text-2xl font-black text-white mb-1">Create account 🚀</h1>
                    <p className="text-white/40 text-sm">Start your AI-powered career journey today.</p>
                  </div>

                  {/* Full name */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                      <input
                        type="text"
                        value={registerForm.fullName}
                        onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })}
                        placeholder="Priya Sharma"
                        className={`w-full bg-white/5 border ${errors.fullName ? 'border-red-500/50' : 'border-white/10 focus:border-indigo-500/50'} rounded-xl pl-10 pr-4 py-3 text-white/90 text-sm placeholder:text-white/25 focus:outline-none transition-all`}
                      />
                    </div>
                    {errors.fullName && <p className="mt-1 text-xs text-red-400">⚠ {errors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">Email address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                      <input
                        type="email"
                        value={registerForm.email}
                        onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className={`w-full bg-white/5 border ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-indigo-500/50'} rounded-xl pl-10 pr-4 py-3 text-white/90 text-sm placeholder:text-white/25 focus:outline-none transition-all`}
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-red-400">⚠ {errors.email}</p>}
                  </div>

                  {/* Role */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">I am a...</label>
                    <div className="grid grid-cols-2 gap-3">
                      {([
                        { val: 'student', label: 'Student', icon: GraduationCap },
                        { val: 'professional', label: 'Professional', icon: Briefcase },
                      ] as const).map(({ val, label, icon: Icon }) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRegisterForm({ ...registerForm, role: val })}
                          className={`flex items-center gap-2.5 p-3 rounded-xl border transition-all ${
                            registerForm.role === val
                              ? 'bg-indigo-500/15 border-indigo-500/40 text-white'
                              : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20'
                          }`}
                        >
                          <Icon size={16} className={registerForm.role === val ? 'text-indigo-400' : 'text-current'} />
                          <span className="text-sm font-medium">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={registerForm.password}
                        onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                        placeholder="Min. 8 characters"
                        className={`w-full bg-white/5 border ${errors.password ? 'border-red-500/50' : 'border-white/10 focus:border-indigo-500/50'} rounded-xl pl-10 pr-11 py-3 text-white/90 text-sm placeholder:text-white/25 focus:outline-none transition-all`}
                      />
                      <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {errors.password && <p className="mt-1 text-xs text-red-400">⚠ {errors.password}</p>}
                  </div>

                  {/* Confirm password */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">Confirm Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                      <input
                        type={showConfirmPass ? 'text' : 'password'}
                        value={registerForm.confirmPassword}
                        onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                        placeholder="••••••••"
                        className={`w-full bg-white/5 border ${errors.confirmPassword ? 'border-red-500/50' : 'border-white/10 focus:border-indigo-500/50'} rounded-xl pl-10 pr-11 py-3 text-white/90 text-sm placeholder:text-white/25 focus:outline-none transition-all`}
                      />
                      <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                        {showConfirmPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="mt-1 text-xs text-red-400">⚠ {errors.confirmPassword}</p>}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold py-3 rounded-xl hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  >
                    {loading ? <Loader2 size={18} className="animate-spin" /> : null}
                    {loading ? 'Creating account...' : 'Create Free Account'}
                    {!loading && <ArrowRight size={16} />}
                  </motion.button>

                  <p className="text-center text-xs text-white/30">
                    By signing up, you agree to our{' '}
                    <a href="#" className="text-indigo-400 hover:underline">Terms of Service</a> and{' '}
                    <a href="#" className="text-indigo-400 hover:underline">Privacy Policy</a>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
