import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../store/authStore';
import type {
  User,
  Resume,
  Analysis,
  Interview,
  SkillGap,
  Roadmap,
  JobMatch,
  Analytics,
  ApiResponse,
  LoginCredentials,
  RegisterCredentials,
  AuthTokens,
  Skill,
  Notification,
} from '../types';

// ─── Axios Instance ────────────────────────────────────────────────────────────

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Request Interceptor ───────────────────────────────────────────────────────

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor (Token Refresh) ─────────────────────────────────────

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: string) => void;
  reject: (reason: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token!);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = useAuthStore.getState().refreshToken;

      if (!refreshToken) {
        useAuthStore.getState().logout();
        window.location.href = '/auth';
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/refresh`,
          { refreshToken }
        );
        const { accessToken } = response.data.data;
        useAuthStore.getState().setToken(accessToken);
        processQueue(null, accessToken);
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        useAuthStore.getState().logout();
        window.location.href = '/auth';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// ─── Auth APIs ─────────────────────────────────────────────────────────────────

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },

  register: async (credentials: RegisterCredentials): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> => {
    const { data } = await api.post('/auth/register', credentials);
    return data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  refreshToken: async (token: string): Promise<ApiResponse<{ accessToken: string }>> => {
    const { data } = await api.post('/auth/refresh', { refreshToken: token });
    return data;
  },

  forgotPassword: async (email: string): Promise<ApiResponse<void>> => {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  },

  resetPassword: async (token: string, password: string): Promise<ApiResponse<void>> => {
    const { data } = await api.post('/auth/reset-password', { token, password });
    return data;
  },
};

// ─── Resume APIs ───────────────────────────────────────────────────────────────

export const resumeApi = {
  getResumes: async (): Promise<ApiResponse<Resume[]>> => {
    const { data } = await api.get('/resumes');
    return data;
  },

  getResume: async (id: string): Promise<ApiResponse<Resume>> => {
    const { data } = await api.get(`/resumes/${id}`);
    return data;
  },

  createResume: async (resume: Partial<Resume>): Promise<ApiResponse<Resume>> => {
    const { data } = await api.post('/resumes', resume);
    return data;
  },

  updateResume: async (id: string, updates: Partial<Resume>): Promise<ApiResponse<Resume>> => {
    const { data } = await api.put(`/resumes/${id}`, updates);
    return data;
  },

  deleteResume: async (id: string): Promise<ApiResponse<void>> => {
    const { data } = await api.delete(`/resumes/${id}`);
    return data;
  },

  analyzeResume: async (
    resumeId: string,
    jobDescription?: string
  ): Promise<ApiResponse<Analysis>> => {
    const { data } = await api.post(`/resumes/${resumeId}/analyze`, { jobDescription });
    return data;
  },

  uploadResume: async (file: File): Promise<ApiResponse<{ text: string; resumeId: string }>> => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/resumes/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
};

// ─── Interview APIs ────────────────────────────────────────────────────────────

export const interviewApi = {
  startInterview: async (params: {
    role: string;
    company: string;
    type: string;
    difficulty: string;
  }): Promise<ApiResponse<Interview>> => {
    const { data } = await api.post('/interviews/start', params);
    return data;
  },

  submitAnswer: async (
    interviewId: string,
    questionId: string,
    answer: string
  ): Promise<ApiResponse<{ feedback: unknown }>> => {
    const { data } = await api.post(`/interviews/${interviewId}/answer`, {
      questionId,
      answer,
    });
    return data;
  },

  getFeedback: async (interviewId: string): Promise<ApiResponse<Interview>> => {
    const { data } = await api.get(`/interviews/${interviewId}/feedback`);
    return data;
  },

  getInterviews: async (): Promise<ApiResponse<Interview[]>> => {
    const { data } = await api.get('/interviews');
    return data;
  },

  getInterview: async (id: string): Promise<ApiResponse<Interview>> => {
    const { data } = await api.get(`/interviews/${id}`);
    return data;
  },
};

// ─── Skills APIs ───────────────────────────────────────────────────────────────

export const skillsApi = {
  getSkillGap: async (params: {
    company: string;
    role: string;
    currentSkills: string[];
  }): Promise<ApiResponse<SkillGap[]>> => {
    const { data } = await api.post('/skills/gap-analysis', params);
    return data;
  },

  updateSkills: async (skills: Skill[]): Promise<ApiResponse<Skill[]>> => {
    const { data } = await api.put('/skills', { skills });
    return data;
  },

  getSuggestedSkills: async (role: string): Promise<ApiResponse<string[]>> => {
    const { data } = await api.get('/skills/suggestions', { params: { role } });
    return data;
  },

  getUserSkills: async (): Promise<ApiResponse<Skill[]>> => {
    const { data } = await api.get('/skills');
    return data;
  },
};

// ─── Roadmap APIs ──────────────────────────────────────────────────────────────

export const roadmapApi = {
  generateRoadmap: async (params: {
    targetRole: string;
    currentRole: string;
    timeline: number;
    currentSkills: string[];
  }): Promise<ApiResponse<Roadmap>> => {
    const { data } = await api.post('/roadmap/generate', params);
    return data;
  },

  getRoadmap: async (id?: string): Promise<ApiResponse<Roadmap>> => {
    const { data } = await api.get(id ? `/roadmap/${id}` : '/roadmap/latest');
    return data;
  },

  updateMilestone: async (
    roadmapId: string,
    milestoneId: string,
    updates: { completed: boolean }
  ): Promise<ApiResponse<Roadmap>> => {
    const { data } = await api.patch(
      `/roadmap/${roadmapId}/milestone/${milestoneId}`,
      updates
    );
    return data;
  },
};

// ─── Job Match APIs ────────────────────────────────────────────────────────────

export const jobMatchApi = {
  matchJob: async (jobDescription: string): Promise<ApiResponse<JobMatch>> => {
    const { data } = await api.post('/jobs/match', { jobDescription });
    return data;
  },

  getJobMatches: async (): Promise<ApiResponse<JobMatch[]>> => {
    const { data } = await api.get('/jobs/matches');
    return data;
  },

  searchJobs: async (query: string): Promise<ApiResponse<JobMatch[]>> => {
    const { data } = await api.get('/jobs/search', { params: { q: query } });
    return data;
  },
};

// ─── LinkedIn APIs ─────────────────────────────────────────────────────────────

export const linkedinApi = {
  generatePost: async (params: {
    milestone: string;
    context?: string;
    tone: 'professional' | 'casual' | 'inspirational';
  }): Promise<ApiResponse<{ post: string; hashtags: string[] }>> => {
    const { data } = await api.post('/linkedin/generate-post', params);
    return data;
  },

  generateSummary: async (resumeId: string): Promise<ApiResponse<{ summary: string }>> => {
    const { data } = await api.post('/linkedin/generate-summary', { resumeId });
    return data;
  },
};

// ─── Analytics APIs ────────────────────────────────────────────────────────────

export const analyticsApi = {
  getDashboardStats: async (): Promise<ApiResponse<Analytics>> => {
    const { data } = await api.get('/analytics/dashboard');
    return data;
  },

  getChartData: async (type: string, range: string): Promise<ApiResponse<unknown[]>> => {
    const { data } = await api.get('/analytics/chart', { params: { type, range } });
    return data;
  },

  trackEvent: async (event: string, properties?: Record<string, unknown>): Promise<void> => {
    await api.post('/analytics/events', { event, properties });
  },
};

// ─── Profile APIs ──────────────────────────────────────────────────────────────

export const profileApi = {
  getProfile: async (): Promise<ApiResponse<User>> => {
    const { data } = await api.get('/profile');
    return data;
  },

  updateProfile: async (updates: Partial<User>): Promise<ApiResponse<User>> => {
    const { data } = await api.put('/profile', updates);
    return data;
  },

  uploadAvatar: async (file: File): Promise<ApiResponse<{ avatarUrl: string }>> => {
    const formData = new FormData();
    formData.append('avatar', file);
    const { data } = await api.post('/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  changePassword: async (params: {
    currentPassword: string;
    newPassword: string;
  }): Promise<ApiResponse<void>> => {
    const { data } = await api.put('/profile/password', params);
    return data;
  },

  deleteAccount: async (): Promise<ApiResponse<void>> => {
    const { data } = await api.delete('/profile');
    return data;
  },
};

// ─── Notifications APIs ────────────────────────────────────────────────────────

export const notificationsApi = {
  getNotifications: async (): Promise<ApiResponse<Notification[]>> => {
    const { data } = await api.get('/notifications');
    return data;
  },

  markRead: async (id: string): Promise<ApiResponse<void>> => {
    const { data } = await api.patch(`/notifications/${id}/read`);
    return data;
  },

  markAllRead: async (): Promise<ApiResponse<void>> => {
    const { data } = await api.patch('/notifications/mark-all-read');
    return data;
  },
};

// ─── Portfolio APIs ────────────────────────────────────────────────────────────

export const portfolioApi = {
  generatePortfolio: async (params: {
    template: string;
    profile: unknown;
  }): Promise<ApiResponse<{ html: string; previewUrl: string }>> => {
    const { data } = await api.post('/portfolio/generate', params);
    return data;
  },

  getPortfolio: async (): Promise<ApiResponse<{ html: string; profile: unknown }>> => {
    const { data } = await api.get('/portfolio');
    return data;
  },
};

export default api;
