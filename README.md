# 🤖 MockMate AI - Advanced AI Interviewer

## Developed by Omkar M. VeershaivWangi

**MockMate AI** is a cutting-edge, AI-powered mock interview platform designed to help professionals and students master their interview skills. By leveraging AI, the platform generates role-specific questions, provides real-time feedback, and delivers comprehensive performance analytics.

---

## 🚀 Features

- **AI-Powered Question Generation**: Tailored interview questions based on job position, description, and experience level.
- **Multi-Modal Responses**: Practice with both voice and text inputs to simulate a real-world interview environment.
- **Instant AI Feedback**: Receive immediate ratings (1-10) and detailed analysis on your answers, including improvement suggestions and correct model answers.
- **Personalized Dashboard**: Track your previous interview sessions and monitor your progress over time.
- **Direct Email Results**: Seamlessly receive your interview performance summary directly in your inbox via Nodemailer.
- **Glassmorphism UI**: A stunning, modern dark-themed interface built with Tailwind CSS and Shadcn UI.
- **Secure Authentication**: Robust user management and protected routes powered by Clerk.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/)
- **AI Engine**: [Google Gemini AI (Flash Model)](https://ai.google.dev/)
- **Authentication**: [Clerk](https://clerk.com/)
- **Database**: [Neon PostgreSQL](https://neon.tech/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Email**: [Nodemailer](https://nodemailer.com/)
- **Progress Bars**: [NProgress](https://ricostacruz.com/nprogress/)

---

## 📂 File Structure

```text
ai-interview-mocker/
├── app/                      # Next.js App Router
│   ├── (auth)/               # Authentication Pages (Sign-in/Sign-up)
│   ├── api/                  # Backend API Routes (Email, Contact)
│   ├── dashboard/            # Main User Dashboard
│   │   ├── _components/      # Dashboard Layout Components
│   │   ├── contactUs/        # Professional Contact Page
│   │   ├── howItWorks/       # Interactive Guide Page
│   │   ├── interview/        # Dynamic Interview & Feedback Logic
│   │   └── questions/        # FAQ Section
│   ├── globals.css           # Global Styles & Animations
│   └── layout.js             # Root Layout with Providers
├── components/               # Shared UI Components
│   └── ui/                   # Shadcn UI Reusable Components
├── public/                   # Static Assets & Fonts
├── utils/                    # Utility Configurations
│   ├── db.js                 # Database Connection (Neon)
│   ├── GeminiAiModel.js      # Google Gemini AI Config
│   └── schema.js             # Drizzle ORM Database Schema
├── drizzle.config.js         # Drizzle Migration Config
├── middleware.js             # Clerk Auth Middleware
└── package.json              # Project Dependencies
```

---


### Prerequisites

- Node.js installed
- A Neon PostgreSQL database instance
- Google Gemini API Key
- Clerk Account (Publishable & Secret Keys)
- Gmail App Pass Key (for Nodemailer)


- **Hero Section**: Modern landing page with futuristic animations.
- **Dashboard**: Simple and effective management of mock interviews.
- **Interview Interface**: Interactive question/answer session with webcam support.
- **Feedback Page**: Comprehensive AI breakdown of your performance.

