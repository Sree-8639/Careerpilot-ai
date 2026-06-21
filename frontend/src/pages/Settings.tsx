import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Lock,
  Palette,
  Bell,
  Shield,
  Save,
  Trash2,
  Upload,
  Camera,
  Sun,
  Moon,
  Monitor,
  Mail,
  Smartphone,
  Calendar,
  AlertTriangle,
  Download,
  Eye,
  EyeOff,
  Check,
  ChevronRight,
  Linkedin,
  Github,
  Globe,
  MapPin,
  GraduationCap,
  Briefcase,
  Target,
  BarChart3,
  ExternalLink,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAppStore } from '../store/appStore';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';

/* ─── Animations ─── */
const fadeIn = {
  hidden: { opacity: 0, x: 10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: -10, transition: { duration: 0.2 } },
};

/* ─── Tab definitions ─── */
type SettingsTab = 'profile' | 'account' | 'appearance' | 'notifications' | 'privacy';

interface TabItem {
  id: SettingsTab;
  label: string;
  icon: React.ElementType;
  description: string;
}

const tabs: TabItem[] = [
  { id: 'profile', label: 'Profile', icon: User, description: 'Personal information' },
  { id: 'account', label: 'Account', icon: Lock, description: 'Password & security' },
  { id: 'appearance', label: 'Appearance', icon: Palette, description: 'Theme & display' },
  { id: 'notifications', label: 'Notifications', icon: Bell, description: 'Alert preferences' },
  { id: 'privacy', label: 'Privacy', icon: Shield, description: 'Data & visibility' },
];

/* ─── Toggle switch component ─── */
const Toggle: React.FC<{
  enabled: boolean;
  onChange: (val: boolean) => void;
  label: string;
  description?: string;
  icon?: React.ElementType;
}> = ({ enabled, onChange, label, description, icon: Icon }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex items-center gap-3">
      {Icon && (
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
          <Icon size={14} className="text-white/50" />
        </div>
      )}
      <div>
        <p className="text-sm font-medium text-white/80">{label}</p>
        {description && <p className="text-xs text-white/40 mt-0.5">{description}</p>}
      </div>
    </div>
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => onChange(!enabled)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
        enabled ? 'bg-indigo-500' : 'bg-white/10'
      }`}
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md ${
          enabled ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </motion.button>
  </div>
);

/* ═══════════════════════ Component ═══════════════════════ */

export const Settings: React.FC = () => {
  const { user, updateUser, logout } = useAuthStore();
  const { theme, toggleTheme, sidebarCollapsed, setSidebarCollapsed } = useAppStore();

  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  /* ── Profile form state ── */
  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    bio: user?.bio || 'Full-stack developer passionate about building great products.',
    location: user?.location || 'San Francisco, CA',
    linkedinUrl: user?.linkedinUrl || 'https://linkedin.com/in/johndoe',
    githubUrl: user?.githubUrl || 'https://github.com/johndoe',
    portfolioUrl: user?.portfolioUrl || 'https://johndoe.dev',
    targetRole: user?.targetRole || 'Senior Software Engineer',
    currentRole: user?.role || 'Software Engineer',
    college: 'Stanford University',
    graduationYear: '2024',
  });

  /* ── Password form state ── */
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [pwError, setPwError] = useState('');

  /* ── Notification prefs state ── */
  const [notificationPrefs, setNotificationPrefs] = useState({
    emailNotifications: true,
    inAppNotifications: true,
    weeklyDigest: true,
    interviewReminders: true,
    applicationUpdates: true,
    newJobMatches: false,
    marketingEmails: false,
  });

  /* ── Privacy prefs state ── */
  const [privacyPrefs, setPrivacyPrefs] = useState({
    profileVisibility: true,
    analyticsTracking: true,
    showActivityStatus: true,
    allowIndexing: false,
  });

  /* ── Handlers ── */
  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    if (activeTab === 'profile') {
      updateUser({
        fullName: profileForm.fullName,
        email: profileForm.email,
        bio: profileForm.bio,
        location: profileForm.location,
        linkedinUrl: profileForm.linkedinUrl,
        githubUrl: profileForm.githubUrl,
        portfolioUrl: profileForm.portfolioUrl,
        targetRole: profileForm.targetRole,
        role: profileForm.currentRole,
      });
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handlePasswordChange = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPwError('Passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      setPwError('Password must be at least 8 characters');
      return;
    }
    setPwError('');
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    setSaved(true);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setSaved(false), 2500);
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== 'DELETE') return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSaving(false);
    setDeleteModalOpen(false);
    logout();
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateUser({ avatar: url });
    }
  };

  const updateProfile = (key: string, value: string) => {
    setProfileForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateNotifPref = (key: string, value: boolean) => {
    setNotificationPrefs((prev) => ({ ...prev, [key]: value }));
  };

  const updatePrivacyPref = (key: string, value: boolean) => {
    setPrivacyPrefs((prev) => ({ ...prev, [key]: value }));
  };

  /* ── Render tab content ── */
  const renderTabContent = () => {
    switch (activeTab) {
      /* ═══ PROFILE TAB ═══ */
      case 'profile':
        return (
          <motion.div key="profile" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            {/* Avatar section */}
            <div className="flex items-center gap-5 pb-6 border-b border-white/8">
              <div className="relative group">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    user?.fullName?.charAt(0).toUpperCase() || 'U'
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleAvatarClick}
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg border-2 border-gray-950"
                >
                  <Camera size={12} className="text-white" />
                </motion.button>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{user?.fullName || 'Your Name'}</h3>
                <p className="text-sm text-white/40">{user?.email || 'email@example.com'}</p>
                <Button variant="ghost" size="xs" className="mt-1.5" icon={<Upload size={12} />} onClick={handleAvatarClick}>
                  Upload Photo
                </Button>
              </div>
            </div>

            {/* Form fields */}
            <div className="grid md:grid-cols-2 gap-5">
              <Input
                label="Full Name"
                value={profileForm.fullName}
                onChange={(e) => updateProfile('fullName', e.target.value)}
                icon={<User size={14} />}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={profileForm.email}
                onChange={(e) => updateProfile('email', e.target.value)}
                icon={<Mail size={14} />}
                required
              />
            </div>

            <Textarea
              label="Bio"
              value={profileForm.bio}
              onChange={(e) => updateProfile('bio', e.target.value)}
              hint="Brief description about yourself. Max 300 characters."
              rows={3}
            />

            <div className="grid md:grid-cols-2 gap-5">
              <Input
                label="Location"
                value={profileForm.location}
                onChange={(e) => updateProfile('location', e.target.value)}
                icon={<MapPin size={14} />}
              />
              <Input
                label="College / University"
                value={profileForm.college}
                onChange={(e) => updateProfile('college', e.target.value)}
                icon={<GraduationCap size={14} />}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <Input
                label="Graduation Year"
                value={profileForm.graduationYear}
                onChange={(e) => updateProfile('graduationYear', e.target.value)}
                icon={<Calendar size={14} />}
              />
              <Input
                label="Current Role"
                value={profileForm.currentRole}
                onChange={(e) => updateProfile('currentRole', e.target.value)}
                icon={<Briefcase size={14} />}
              />
            </div>

            <Input
              label="Target Role"
              value={profileForm.targetRole}
              onChange={(e) => updateProfile('targetRole', e.target.value)}
              icon={<Target size={14} />}
              hint="The role you're actively seeking"
            />

            <div className="pt-2 border-t border-white/8">
              <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Social Links</h3>
              <div className="space-y-4">
                <Input
                  label="LinkedIn URL"
                  value={profileForm.linkedinUrl}
                  onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                  icon={<Linkedin size={14} />}
                  placeholder="https://linkedin.com/in/..."
                />
                <Input
                  label="GitHub URL"
                  value={profileForm.githubUrl}
                  onChange={(e) => updateProfile('githubUrl', e.target.value)}
                  icon={<Github size={14} />}
                  placeholder="https://github.com/..."
                />
                <Input
                  label="Portfolio URL"
                  value={profileForm.portfolioUrl}
                  onChange={(e) => updateProfile('portfolioUrl', e.target.value)}
                  icon={<Globe size={14} />}
                  placeholder="https://yoursite.com"
                />
              </div>
            </div>
          </motion.div>
        );

      /* ═══ ACCOUNT TAB ═══ */
      case 'account':
        return (
          <motion.div key="account" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-8">
            {/* Change password */}
            <div>
              <h3 className="text-base font-semibold text-white mb-1">Change Password</h3>
              <p className="text-sm text-white/40 mb-5">Update your password to keep your account secure.</p>
              <div className="space-y-4 max-w-md">
                <Input
                  label="Current Password"
                  type={showCurrentPw ? 'text' : 'password'}
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))}
                  icon={<Lock size={14} />}
                  rightElement={
                    <button onClick={() => setShowCurrentPw(!showCurrentPw)} className="text-white/30 hover:text-white/60 transition-colors">
                      {showCurrentPw ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  }
                  required
                />
                <Input
                  label="New Password"
                  type={showNewPw ? 'text' : 'password'}
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))}
                  icon={<Lock size={14} />}
                  rightElement={
                    <button onClick={() => setShowNewPw(!showNewPw)} className="text-white/30 hover:text-white/60 transition-colors">
                      {showNewPw ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  }
                  hint="Minimum 8 characters with at least one number"
                  required
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                  icon={<Lock size={14} />}
                  error={pwError}
                  required
                />
                <Button
                  variant="primary"
                  size="md"
                  onClick={handlePasswordChange}
                  loading={saving}
                  icon={<Lock size={14} />}
                  disabled={!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword}
                >
                  Update Password
                </Button>
              </div>
            </div>

            {/* Danger zone */}
            <div className="pt-6 border-t border-white/8">
              <div className="bg-red-500/5 border border-red-500/15 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle size={16} className="text-red-400" />
                  <h3 className="text-base font-semibold text-red-400">Danger Zone</h3>
                </div>
                <p className="text-sm text-white/40 mb-4">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
                <Button
                  variant="danger"
                  size="md"
                  icon={<Trash2 size={14} />}
                  onClick={() => setDeleteModalOpen(true)}
                >
                  Delete Account
                </Button>
              </div>
            </div>
          </motion.div>
        );

      /* ═══ APPEARANCE TAB ═══ */
      case 'appearance':
        return (
          <motion.div key="appearance" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-white mb-1">Theme</h3>
              <p className="text-sm text-white/40 mb-5">Choose your preferred color theme.</p>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                {[
                  { id: 'dark' as const, label: 'Dark', icon: Moon, active: theme === 'dark' },
                  { id: 'light' as const, label: 'Light', icon: Sun, active: theme === 'light' },
                  { id: 'system' as const, label: 'System', icon: Monitor, active: false },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <motion.button
                      key={t.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        if (t.id === 'dark' && theme !== 'dark') toggleTheme();
                        if (t.id === 'light' && theme !== 'light') toggleTheme();
                      }}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                        t.active
                          ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
                          : 'bg-white/4 border-white/8 text-white/40 hover:border-white/15 hover:text-white/60'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="text-xs font-medium">{t.label}</span>
                      {t.active && (
                        <div className="w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                          <Check size={10} className="text-white" />
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-white/8">
              <h3 className="text-base font-semibold text-white mb-1">Layout</h3>
              <p className="text-sm text-white/40 mb-4">Adjust sidebar and display preferences.</p>
              <div className="space-y-1">
                <Toggle
                  enabled={sidebarCollapsed}
                  onChange={setSidebarCollapsed}
                  label="Collapsed Sidebar"
                  description="Use icon-only sidebar for more screen space"
                  icon={Monitor}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-white/8">
              <h3 className="text-base font-semibold text-white mb-1">Preview</h3>
              <p className="text-sm text-white/40 mb-4">Here's how your theme looks.</p>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                    <Palette size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Theme Preview</p>
                    <p className="text-xs text-white/40">This is how content appears</p>
                  </div>
                  <Badge variant="indigo" size="xs" className="ml-auto">Active</Badge>
                </div>
                <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '70%' }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );

      /* ═══ NOTIFICATIONS TAB ═══ */
      case 'notifications':
        return (
          <motion.div key="notifications" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-white mb-1">Email Notifications</h3>
              <p className="text-sm text-white/40 mb-4">Choose what updates you receive via email.</p>
              <div className="space-y-1 divide-y divide-white/5">
                <Toggle
                  enabled={notificationPrefs.emailNotifications}
                  onChange={(v) => updateNotifPref('emailNotifications', v)}
                  label="Email Notifications"
                  description="Receive important updates via email"
                  icon={Mail}
                />
                <Toggle
                  enabled={notificationPrefs.weeklyDigest}
                  onChange={(v) => updateNotifPref('weeklyDigest', v)}
                  label="Weekly Digest"
                  description="Weekly summary of your career progress"
                  icon={Calendar}
                />
                <Toggle
                  enabled={notificationPrefs.marketingEmails}
                  onChange={(v) => updateNotifPref('marketingEmails', v)}
                  label="Marketing Emails"
                  description="Tips, features, and promotional content"
                  icon={Mail}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-white/8">
              <h3 className="text-base font-semibold text-white mb-1">In-App Notifications</h3>
              <p className="text-sm text-white/40 mb-4">Control your in-app notification experience.</p>
              <div className="space-y-1 divide-y divide-white/5">
                <Toggle
                  enabled={notificationPrefs.inAppNotifications}
                  onChange={(v) => updateNotifPref('inAppNotifications', v)}
                  label="In-App Notifications"
                  description="Show notification badges and toasts"
                  icon={Smartphone}
                />
                <Toggle
                  enabled={notificationPrefs.interviewReminders}
                  onChange={(v) => updateNotifPref('interviewReminders', v)}
                  label="Interview Reminders"
                  description="Get reminded before scheduled interviews"
                  icon={Bell}
                />
                <Toggle
                  enabled={notificationPrefs.applicationUpdates}
                  onChange={(v) => updateNotifPref('applicationUpdates', v)}
                  label="Application Updates"
                  description="Status changes on your job applications"
                  icon={Briefcase}
                />
                <Toggle
                  enabled={notificationPrefs.newJobMatches}
                  onChange={(v) => updateNotifPref('newJobMatches', v)}
                  label="New Job Matches"
                  description="When new jobs match your profile"
                  icon={Target}
                />
              </div>
            </div>
          </motion.div>
        );

      /* ═══ PRIVACY TAB ═══ */
      case 'privacy':
        return (
          <motion.div key="privacy" variants={fadeIn} initial="hidden" animate="visible" exit="exit" className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-white mb-1">Visibility</h3>
              <p className="text-sm text-white/40 mb-4">Control who can see your profile and activity.</p>
              <div className="space-y-1 divide-y divide-white/5">
                <Toggle
                  enabled={privacyPrefs.profileVisibility}
                  onChange={(v) => updatePrivacyPref('profileVisibility', v)}
                  label="Public Profile"
                  description="Allow recruiters and employers to view your profile"
                  icon={Eye}
                />
                <Toggle
                  enabled={privacyPrefs.showActivityStatus}
                  onChange={(v) => updatePrivacyPref('showActivityStatus', v)}
                  label="Show Activity Status"
                  description="Display when you were last active"
                  icon={Monitor}
                />
                <Toggle
                  enabled={privacyPrefs.allowIndexing}
                  onChange={(v) => updatePrivacyPref('allowIndexing', v)}
                  label="Search Engine Indexing"
                  description="Allow search engines to index your profile"
                  icon={Globe}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-white/8">
              <h3 className="text-base font-semibold text-white mb-1">Data & Analytics</h3>
              <p className="text-sm text-white/40 mb-4">Manage how your data is used.</p>
              <div className="space-y-1 divide-y divide-white/5">
                <Toggle
                  enabled={privacyPrefs.analyticsTracking}
                  onChange={(v) => updatePrivacyPref('analyticsTracking', v)}
                  label="Analytics Tracking"
                  description="Help improve CareerPilot by sharing anonymous usage data"
                  icon={BarChart3}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-white/8">
              <h3 className="text-base font-semibold text-white mb-1">Export Your Data</h3>
              <p className="text-sm text-white/40 mb-4">
                Download a copy of all your data including profile, applications, and analytics.
              </p>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="md"
                  icon={<Download size={14} />}
                  onClick={() => {}}
                >
                  Export All Data
                </Button>
                <span className="text-xs text-white/30">JSON format · Usually ready in a few minutes</span>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Page header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-6 overflow-hidden"
      >
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="relative">
          <h1 className="text-2xl font-black text-white mb-1">Settings</h1>
          <p className="text-white/50 text-sm">
            Manage your account preferences, appearance, and privacy settings.
          </p>
        </div>
      </motion.div>

      {/* ── Main layout: sidebar + content ── */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar navigation */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-64 flex-shrink-0"
        >
          {/* Horizontal on mobile, vertical on desktop */}
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left flex-shrink-0 ${
                    isActive
                      ? 'bg-indigo-500/15 border border-indigo-500/25 text-white'
                      : 'bg-transparent border border-transparent text-white/50 hover:bg-white/5 hover:text-white/70'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isActive ? 'bg-indigo-500/20' : 'bg-white/5'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-indigo-400' : 'text-white/40'} />
                  </div>
                  <div className="hidden lg:block min-w-0">
                    <p className="text-sm font-medium truncate">{tab.label}</p>
                    <p className={`text-[11px] truncate ${isActive ? 'text-white/40' : 'text-white/25'}`}>
                      {tab.description}
                    </p>
                  </div>
                  {isActive && <ChevronRight size={14} className="text-indigo-400 ml-auto hidden lg:block" />}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Content area */}
        <div className="flex-1 min-w-0">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 lg:p-8">
            {/* Tab header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/8">
              <div className="flex items-center gap-3">
                {(() => {
                  const current = tabs.find((t) => t.id === activeTab);
                  const Icon = current?.icon || User;
                  return (
                    <>
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center">
                        <Icon size={18} className="text-indigo-400" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-white">{current?.label}</h2>
                        <p className="text-xs text-white/40">{current?.description}</p>
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* Save indicator */}
              <AnimatePresence>
                {saved && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1.5 text-emerald-400 text-sm font-medium"
                  >
                    <Check size={14} /> Saved
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              {renderTabContent()}
            </AnimatePresence>

            {/* Save button (for profile, notifications, privacy tabs) */}
            {['profile', 'notifications', 'privacy'].includes(activeTab) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between mt-8 pt-6 border-t border-white/8"
              >
                <p className="text-xs text-white/30">Changes are saved to your account</p>
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="sm" onClick={() => setActiveTab('profile')}>
                    Cancel
                  </Button>
                  <Button
                    variant="gradient"
                    size="md"
                    loading={saving}
                    icon={<Save size={14} />}
                    onClick={handleSave}
                  >
                    Save Changes
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* ── Delete account confirmation modal ── */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setDeleteConfirmText('');
        }}
        title="Delete Account"
        description="This action is permanent and cannot be undone."
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setDeleteModalOpen(false);
                setDeleteConfirmText('');
              }}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              icon={<Trash2 size={14} />}
              disabled={deleteConfirmText !== 'DELETE'}
              loading={saving}
              onClick={handleDeleteAccount}
            >
              Permanently Delete
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-red-300 font-medium">Warning</p>
                <p className="text-xs text-white/50 mt-1 leading-relaxed">
                  This will permanently delete your account, all your resumes, applications, interview data, and analytics.
                  You will not be able to recover any of this data.
                </p>
              </div>
            </div>
          </div>
          <Input
            label='Type "DELETE" to confirm'
            value={deleteConfirmText}
            onChange={(e) => setDeleteConfirmText(e.target.value)}
            placeholder="DELETE"
            error={deleteConfirmText.length > 0 && deleteConfirmText !== 'DELETE' ? 'Please type DELETE exactly' : ''}
          />
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
