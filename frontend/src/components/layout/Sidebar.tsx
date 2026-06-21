import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  ScanSearch,
  Briefcase,
  MessageSquare,
  BarChart3,
  Map,
  TrendingUp,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  LogOut,
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: Parameters<typeof clsx>) => twMerge(clsx(inputs));

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
  color?: string;
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-indigo-400' },
  { path: '/resume-builder', label: 'Resume Builder', icon: FileText, color: 'text-violet-400' },
  { path: '/resume-analyzer', label: 'Resume Analyzer', icon: ScanSearch, color: 'text-purple-400', badge: 'AI' },
  { path: '/portfolio', label: 'Portfolio', icon: Briefcase, color: 'text-blue-400' },
  { path: '/interview', label: 'Interview Simulator', icon: MessageSquare, color: 'text-cyan-400', badge: 'AI' },
  { path: '/skills', label: 'Skill Analysis', icon: BarChart3, color: 'text-emerald-400' },
  { path: '/roadmap', label: 'Career Roadmap', icon: Map, color: 'text-amber-400' },
  { path: '/analytics', label: 'Analytics', icon: TrendingUp, color: 'text-pink-400' },
  { path: '/settings', label: 'Settings', icon: Settings, color: 'text-gray-400' },
];

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed, toggleSidebarCollapse } = useAppStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 260 }}
      transition={{ type: 'spring', damping: 25, stiffness: 250 }}
      className="fixed left-0 top-0 bottom-0 z-50 flex flex-col bg-gray-950/95 backdrop-blur-2xl border-r border-white/8 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-white/8 flex-shrink-0 gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.4)]">
          <Zap size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <span className="font-bold text-white text-base whitespace-nowrap">
                Career
                <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  Pilot
                </span>
              </span>
              <span className="ml-1 text-[10px] font-semibold text-indigo-400 bg-indigo-500/15 rounded-md px-1.5 py-0.5">
                AI
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapse button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleSidebarCollapse}
          className={cn(
            'p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all flex-shrink-0',
            sidebarCollapsed ? 'mx-auto' : 'ml-auto'
          )}
        >
          {sidebarCollapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </motion.button>
      </div>

      {/* User profile mini */}
      <AnimatePresence>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mt-3 mb-1"
          >
            <div className="bg-white/4 rounded-xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {user?.fullName?.charAt(0) || 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white leading-tight truncate">
                  {user?.fullName || 'User'}
                </p>
                <p className="text-xs text-white/40 capitalize">{user?.role || 'student'}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-1 mt-2">
        {!sidebarCollapsed && (
          <p className="px-3 text-[10px] font-semibold text-white/25 uppercase tracking-wider mb-2">
            Navigation
          </p>
        )}
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 relative',
                  sidebarCollapsed ? 'justify-center' : '',
                  isActive
                    ? 'bg-indigo-500/15 text-white border border-indigo-500/20'
                    : 'text-white/50 hover:text-white hover:bg-white/6'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-gradient-to-b from-indigo-400 to-violet-400 rounded-full"
                    />
                  )}
                  <Icon
                    size={18}
                    className={cn(
                      'flex-shrink-0 transition-colors',
                      isActive ? item.color || 'text-indigo-400' : 'text-current'
                    )}
                  />
                  <AnimatePresence>
                    {!sidebarCollapsed && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-auto flex-1 min-w-0"
                      >
                        <span className="text-sm font-medium whitespace-nowrap flex-1">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className="text-[10px] font-bold bg-gradient-to-r from-indigo-500 to-violet-600 text-white px-1.5 py-0.5 rounded-md ml-auto">
                            {item.badge}
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Tooltip when collapsed */}
                  {sidebarCollapsed && (
                    <div className="absolute left-full ml-3 px-3 py-1.5 bg-gray-800 border border-white/10 rounded-lg text-sm font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50">
                      {item.label}
                      {item.badge && (
                        <span className="ml-2 text-[10px] bg-indigo-500 text-white px-1 rounded">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout button */}
      <div className="p-3 border-t border-white/8 flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className={cn(
            'w-full flex items-center gap-3 rounded-xl px-3 py-2.5',
            'text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all',
            sidebarCollapsed ? 'justify-center' : ''
          )}
        >
          <LogOut size={18} className="flex-shrink-0" />
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium"
              >
                Log Out
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.aside>
  );
};
