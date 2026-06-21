<div align="center">

<img src="https://img.shields.io/badge/CareerPilot-AI-6366f1?style=for-the-badge&logo=rocket&logoColor=white" alt="CareerPilot AI" height="40"/>

# CareerPilot AI 🚀
### *The Ultimate AI-Powered Career Operating System for Students*

<p align="center">
  <a href="https://dist-inky-seven-14.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/🌐%20Live%20Demo-dist--inky--seven--14.vercel.app-6366f1?style=for-the-badge" alt="Live Demo"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node.js-20-339933?style=flat-square&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express-4.18-000000?style=flat-square&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/PostgreSQL-15-4169E1?style=flat-square&logo=postgresql&logoColor=white"/>
  <img src="https://img.shields.io/badge/Prisma-5.0-2D3748?style=flat-square&logo=prisma&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&logo=vercel&logoColor=white"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square"/>
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square"/>
  <img src="https://img.shields.io/badge/Status-Production%20Ready-success?style=flat-square"/>
</p>

---

**CareerPilot AI** transforms how students navigate their career journey. From building ATS-optimized resumes to simulating real job interviews and mapping personalized career roadmaps — all powered by intelligent AI, wrapped in a stunning glassmorphism interface.

[🌐 **Live Demo**](https://dist-inky-seven-14.vercel.app) · [📖 **Docs**](#-quick-start) · [🐛 **Report Bug**](https://github.com/issues) · [✨ **Request Feature**](https://github.com/issues)

</div>

---

## 🎯 What is CareerPilot AI?

CareerPilot AI is a **full-stack SaaS platform** that acts as a personal career coach for students. It combines the power of AI with a beautifully designed interface to help students:

- Build resumes that pass ATS (Applicant Tracking Systems)
- Practice mock interviews with detailed AI feedback
- Identify skill gaps vs. dream companies like Google, Meta, and Amazon
- Generate personalized career roadmaps with learning resources
- Track career analytics and measure placement readiness

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🤖 AI Resume Builder
Drag-and-drop resume editor with:
- Live ATS score preview
- Keyword injection for job descriptions
- 4 professional templates (Modern, Classic, Creative, Minimal)
- PDF export ready

### 📊 Resume Analyzer
- Upload PDF/DOCX and get instant analysis
- Overall ATS score (0-100) with animated rings
- Format, Keywords, Impact & Readability scores
- AI-powered improvement suggestions with priority tags

### 🌐 Portfolio Generator
- Generate a deployable portfolio website in seconds
- 5 premium templates to choose from
- Download as HTML or deploy to GitHub Pages

### 🎙️ AI Interview Simulator
- Role-based question generation (Behavioral / Technical / Mixed)
- STAR-method scoring and evaluation
- Timer per question with progress tracking
- Detailed feedback with ideal answer examples

</td>
<td width="50%">

### 🎯 Skill Gap Analyzer
- Select any dream company (FAANG, Unicorns, MNCs)
- Visual skill comparison: Have vs. Need vs. Improve
- Curated course & resource recommendations
- Priority roadmap for fastest skill acquisition

### 🏆 Placement Readiness Score
- Composite 0-100 score across 4 dimensions
- Resume Quality · Skills · Projects · Interview Prep
- Radar chart visualization
- Actionable tips to increase score

### 🗺️ Career Roadmap Generator
- 30 / 60 / 90-day personalized roadmaps
- Month-by-month milestone tracking
- Resources per milestone (courses, certs, projects)
- Generate LinkedIn posts from milestones

### 📈 Career Analytics Dashboard
- Application trend line chart
- Skill proficiency bar chart
- Placement readiness radar chart
- Application status pie chart

</td>
</tr>
</table>

---

## 🖥️ Live Demo

### 🌐 **[https://dist-inky-seven-14.vercel.app](https://dist-inky-seven-14.vercel.app)**

| Credential | Value |
|------------|-------|
| **Email** | Any email (e.g. `student@gmail.com`) |
| **Password** | Any password |

> The app runs in **demo mode** — all AI features work with rich mock data. No backend required to explore the full UI.

---

## 🗂️ Project Structure

```
careerpilot-ai/
│
├── 📁 frontend/                    # React 18 + TypeScript + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                 # Button, Card, Input, Modal, ScoreRing...
│   │   │   ├── layout/             # Navbar, Sidebar, AppLayout
│   │   │   └── charts/             # Radar, Line, Bar, Pie (Recharts)
│   │   ├── pages/                  # 11 route-level pages
│   │   │   ├── Landing.tsx
│   │   │   ├── Auth.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── ResumeBuilder.tsx
│   │   │   ├── ResumeAnalyzer.tsx
│   │   │   ├── PortfolioGenerator.tsx
│   │   │   ├── InterviewSimulator.tsx
│   │   │   ├── SkillAnalysis.tsx
│   │   │   ├── CareerRoadmap.tsx
│   │   │   ├── Analytics.tsx
│   │   │   └── Settings.tsx
│   │   ├── store/                  # Zustand (authStore, appStore)
│   │   ├── services/               # Axios API client with JWT interceptors
│   │   ├── hooks/                  # useAuth, useTheme
│   │   └── types/                  # TypeScript interfaces
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── 📁 backend/                     # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/            # 9 controllers
│   │   ├── routes/                 # 9 route files (28 REST endpoints)
│   │   ├── middleware/             # auth, errorHandler, validate, upload
│   │   ├── services/
│   │   │   └── aiService.ts        # 8 AI mock functions (Gemini-ready)
│   │   ├── config/                 # database (Prisma), JWT
│   │   └── utils/                  # helpers
│   └── prisma/
│       ├── schema.prisma           # 16 models
│       └── seed.ts                 # 50+ skills, 10 companies, demo user
│
├── 📄 docker-compose.yml           # PostgreSQL + pgAdmin
└── 📄 README.md
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create new account |
| `POST` | `/api/auth/login` | Login → returns JWT tokens |
| `POST` | `/api/auth/refresh` | Refresh access token |
| `GET/PUT` | `/api/profile` | Get or update user profile |
| `GET/POST` | `/api/resume` | List or create resumes |
| `POST` | `/api/resume/:id/analyze` | AI resume analysis + ATS score |
| `POST` | `/api/interview/start` | Start AI mock interview |
| `POST` | `/api/interview/:id/answer` | Submit answer + get AI score |
| `GET` | `/api/interview/:id/feedback` | Full interview debrief |
| `POST` | `/api/skills/gap-analysis` | Skill gap vs. dream company |
| `POST` | `/api/roadmap/generate` | Generate personalized roadmap |
| `POST` | `/api/job-match/match` | Job description match % |
| `POST` | `/api/linkedin/generate` | AI LinkedIn post generator |
| `GET` | `/api/analytics/dashboard` | Career stats & chart data |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+ (or Docker)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/careerpilot-ai.git
cd careerpilot-ai
```

### 2. Start the Database (Docker)

```bash
docker-compose up -d
# PostgreSQL → localhost:5432
# pgAdmin    → localhost:5050
```

### 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env      # Edit DATABASE_URL and JWT secrets
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed           # Seeds 50+ skills, 10 companies, demo user
npm run dev               # → http://localhost:5000
```

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev               # → http://localhost:3000
```

### 5. Open the App

```
http://localhost:3000
```

Login with: `demo@careerpilot.ai` / `demo123`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| **Primary** | Indigo → Violet (`#6366f1` → `#8b5cf6`) |
| **Success** | Emerald (`#10b981`) |
| **Warning** | Amber (`#f59e0b`) |
| **Dark BG** | `#030712` (gray-950) |
| **Card Style** | `bg-white/5 backdrop-blur-xl border-white/10` |
| **Typography** | Inter (Google Fonts) |
| **Animation** | Framer Motion |
| **Charts** | Recharts |
| **Icons** | Lucide React |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite 5 |
| **Styling** | Tailwind CSS 3.4, Framer Motion 11 |
| **State** | Zustand 4, TanStack React Query 5 |
| **HTTP** | Axios with JWT interceptors |
| **Backend** | Node.js 20, Express 4, TypeScript |
| **Database** | PostgreSQL 15, Prisma ORM 5 |
| **Auth** | JWT (15min access + 7d refresh), bcrypt |
| **Validation** | express-validator |
| **Security** | Helmet, CORS, express-rate-limit |
| **File Upload** | Multer (PDF/DOCX 5MB) |
| **Charts** | Recharts |
| **Deployment** | Vercel (frontend), Render (backend) |
| **DB Hosting** | Neon (PostgreSQL) |

---

## 🤖 AI Integration

The platform uses **smart AI mock services** that deliver realistic, structured responses simulating GPT/Gemini behavior. Every AI function is **drop-in replaceable** with real APIs:

```typescript
// backend/src/services/aiService.ts

// Current: Smart Mock (no API key needed)
export const analyzeResume = async (content: string) => { ... }

// Upgrade to real AI — just swap the implementation:
import { GoogleGenerativeAI } from '@google/generative-ai';
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
```

**8 AI functions ready:**
- `analyzeResume()` — ATS scoring + keyword analysis
- `generateInterview()` — Role-specific question generation
- `scoreAnswer()` — STAR method evaluation
- `analyzeSkillGap()` — Company vs. user skill comparison
- `generateRoadmap()` — Personalized learning paths
- `matchJob()` — JD vs. resume matching
- `generateLinkedInPost()` — Achievement → polished post
- `extractAchievements()` — Quantified achievement extraction

---

## 🚢 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
vercel deploy dist --prod --yes
```

### Backend → Render
1. Connect GitHub repo on [render.com](https://render.com)
2. Set environment variables (see `.env.example`)
3. Deploy — auto-detects Node.js + Dockerfile

### Database → Neon (Free PostgreSQL)
1. Create project at [neon.tech](https://neon.tech)
2. Copy connection string → set as `DATABASE_URL`

---

## 📸 Screenshots

| Landing Page | Dashboard | Resume Builder |
|:---:|:---:|:---:|
| Premium hero with animations | Readiness score + analytics | Live ATS editor |

| Interview Simulator | Skill Gap Analyzer | Career Roadmap |
|:---:|:---:|:---:|
| AI mock interviews + STAR scoring | Company skill comparison | Month-by-month milestones |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Anya Sree Kadali**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat-square&logo=github&logoColor=white)](https://github.com/Sree-8639)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com)
[![Vercel](https://img.shields.io/badge/Live%20Demo-000000?style=flat-square&logo=vercel&logoColor=white)](https://dist-inky-seven-14.vercel.app)

---

<div align="center">

**⭐ Star this repo if CareerPilot AI helped you!**

Made with ❤️ for students navigating their career journey

🌐 **[https://dist-inky-seven-14.vercel.app](https://dist-inky-seven-14.vercel.app)**

</div>
