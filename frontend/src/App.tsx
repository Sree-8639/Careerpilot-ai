import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { AppLayout } from './components/layout/AppLayout';

/* ─── Lazy-loaded Pages ─── */
const Landing = lazy(() =>
  import('./pages/Landing').then((m) => ({ default: m.Landing }))
);
const Auth = lazy(() =>
  import('./pages/Auth').then((m) => ({ default: m.Auth }))
);
const Dashboard = lazy(() =>
  import('./pages/Dashboard').then((m) => ({ default: m.Dashboard }))
);
const ResumeBuilder = lazy(() =>
  import('./pages/ResumeBuilder').then((m) => ({ default: m.ResumeBuilder }))
);
const ResumeAnalyzer = lazy(() =>
  import('./pages/ResumeAnalyzer').then((m) => ({ default: m.ResumeAnalyzer }))
);
const PortfolioGenerator = lazy(() =>
  import('./pages/PortfolioGenerator').then((m) => ({ default: m.PortfolioGenerator }))
);
const InterviewSimulator = lazy(() =>
  import('./pages/InterviewSimulator').then((m) => ({ default: m.InterviewSimulator }))
);
const SkillAnalysis = lazy(() =>
  import('./pages/SkillAnalysis').then((m) => ({ default: m.SkillAnalysis }))
);
const CareerRoadmap = lazy(() =>
  import('./pages/CareerRoadmap').then((m) => ({ default: m.CareerRoadmap }))
);
const Analytics = lazy(() =>
  import('./pages/Analytics').then((m) => ({ default: m.Analytics }))
);
const Settings = lazy(() =>
  import('./pages/Settings').then((m) => ({ default: m.Settings }))
);

/* ─── Query Client ─── */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

/* ─── Fullscreen Loading Fallback ─── */
const LoadingFallback: React.FC = () => (
  <div className="fixed inset-0 bg-gray-950 flex items-center justify-center z-[9999]">
    {/* Background mesh */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-violet-500/8 rounded-full blur-[100px]" />
    </div>

    <div className="relative flex flex-col items-center gap-6">
      {/* Pulsing logo */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          boxShadow: [
            '0 0 20px rgba(99,102,241,0.3)',
            '0 0 40px rgba(99,102,241,0.5)',
            '0 0 20px rgba(99,102,241,0.3)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      </motion.div>

      {/* Brand name */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-xl font-bold text-white">
          Career
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Pilot
          </span>
        </h1>
        <p className="text-xs text-white/30 mt-1.5 tracking-wider uppercase font-medium">
          Loading your workspace
        </p>
      </motion.div>

      {/* Spinner dots */}
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            className="w-2 h-2 rounded-full bg-indigo-400"
          />
        ))}
      </div>
    </div>
  </div>
);

/* ─── Theme Sync Wrapper ─── */
const ThemeSync: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  return <>{children}</>;
};

/* ═════════════════════════ App ═════════════════════════ */

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeSync>
          <Suspense fallback={<LoadingFallback />}>
            <AnimatePresence mode="wait">
              <Routes>
                {/* Public routes — no AppLayout */}
                <Route path="/" element={<Landing />} />
                <Route path="/auth" element={<Auth />} />

                {/* Protected routes — wrapped in AppLayout */}
                <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
                <Route path="/resume-builder" element={<AppLayout><ResumeBuilder /></AppLayout>} />
                <Route path="/resume-analyzer" element={<AppLayout><ResumeAnalyzer /></AppLayout>} />
                <Route path="/portfolio" element={<AppLayout><PortfolioGenerator /></AppLayout>} />
                <Route path="/interview" element={<AppLayout><InterviewSimulator /></AppLayout>} />
                <Route path="/skills" element={<AppLayout><SkillAnalysis /></AppLayout>} />
                <Route path="/roadmap" element={<AppLayout><CareerRoadmap /></AppLayout>} />
                <Route path="/analytics" element={<AppLayout><Analytics /></AppLayout>} />
                <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
              </Routes>
            </AnimatePresence>
          </Suspense>

          {/* Toast notifications */}
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(15, 15, 26, 0.95)',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                borderRadius: '16px',
                padding: '14px 18px',
                fontSize: '14px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </ThemeSync>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
