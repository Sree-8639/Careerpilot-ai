import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { useAppStore } from '../../store/appStore';
import { useTheme } from '../../hooks/useTheme';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { sidebarCollapsed } = useAppStore();
  const { theme } = useTheme();

  const sidebarW = sidebarCollapsed ? 72 : 260;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-gray-950' : 'light bg-gray-50'}`}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <motion.div
        animate={{ marginLeft: sidebarW }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
        className="min-h-screen flex flex-col"
      >
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 pt-16 px-6 py-6"
        >
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </motion.main>
      </motion.div>

      {/* Background mesh gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 mesh-bg opacity-60" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      </div>
    </div>
  );
};
