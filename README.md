# 🚀 SheLaunch — by CodeSangram

> **The AI-powered startup launchpad built for India's next generation of women entrepreneurs.**
> Bridging the gap between brilliant ideas and real-world launch — with AI, government schemes, incubators, and community all in one place.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-orange?logo=firebase)](https://firebase.google.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4?logo=google)](https://ai.google.dev/)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)](https://vercel.com/)

---

## 🌟 Why SheLaunch?

Only **2% of global VC funding reaches women founders**. SheLaunch was built to change that. We provide every aspiring woman entrepreneur in India with the tools, knowledge, and AI mentorship she needs to go from idea → validated startup → launch.

We are aligned with **UN Sustainable Development Goals** (SDG 5, 8, 9, 10) — making entrepreneurship accessible, inclusive, and powerful for all.

---

## ✨ Key Features

### 🤖 AI Mentor (Powered by Google Gemini)
A real-time, conversational AI startup coach right in your browser.
- **Contextual coaching**: The mentor is aware of your startup name, problem statement, assessment score, risks, and funding pathway.
- **Multi-language voice input**: Speak your questions! Supports **English, Hindi, Tamil, Telugu, Marathi, Bengali, Kannada, and Malayalam** via the native Web Speech API (no third-party required).
- **Full chat history**: Maintains conversation context across the session for deep, meaningful dialogue.
- **Gemini-powered responses**: Uses Google's Gemini large language model via a secure server-side API route.

### 📊 AI Startup Readiness Assessment
Get a comprehensive, AI-generated readiness report for your startup idea in seconds.
- Fill in your **startup name, problem, solution, target market, and revenue model**.
- Receive a **readiness score out of 100**, along with:
  - Executive summary of your idea
  - Critical risks to address
  - Actionable suggestions for improvement
- Results are saved locally to your **Idea Vault** so the AI Mentor can coach you based on your specific startup context.
- One-click navigation to your personalized **Funding Pathway** after assessment.

### 🗺️ Funding Pathway Planner
A step-by-step roadmap tailored to your startup stage.
- AI-generated phased journey from ideation to scaling.
- Each phase includes a title, description, and concrete action steps.
- Integrated with your assessment data for full personalization.

### 🏛️ Government Schemes Finder
Discover the right government funding and support schemes for your startup.
- Browse **12+ curated government schemes** for Indian startups and women entrepreneurs.
- Smart scheme matching based on your startup profile (`/api/match-schemes`).
- Covers MSME grants, Startup India, Stand-Up India, SIDBI, MUDRA loans, and more.

### 🏢 Incubator Matcher
Find the perfect incubator or accelerator for your journey.
- Browse **12+ top incubators** across India.
- AI-powered matcher (`/api/match-incubators`) based on your startup stage and sector.
- Details include application process, funding size, location, and focus areas.

### 👩‍💼 Women Founders Wall of Fame
A dedicated section celebrating and empowering women in entrepreneurship.
- Inspiring statistics on women-led startups in India.
- Highlights the systemic funding gap and SheLaunch's commitment to closing it.
- A community-driven, motivational space for every user.

### 🎯 SDG Alignment
SheLaunch is built around four United Nations Sustainable Development Goals:

| SDG | Goal |
|-----|------|
| **SDG 5** | Gender Equality |
| **SDG 8** | Decent Work & Economic Growth |
| **SDG 9** | Industry, Innovation & Infrastructure |
| **SDG 10** | Reduced Inequalities |

### 🌐 Multi-Language Support
The entire platform is available in **3 languages**:
- 🇬🇧 **English**
- 🇮🇳 **हिंदी (Hindi)**
- 🇮🇳 **ಕನ್ನಡ (Kannada)**

Language preference is persisted in `localStorage` and applied globally across all pages. Easily switch from the navigation bar.

### 🔐 Authentication
- Firebase-powered **email/password** authentication.
- Secure registration with **password strength requirements**.
- Auth-gated features: Assessment and AI Mentor require login — guests are prompted to register.
- Smooth modal-based auth flow (no page reloads for the auth dialog).

### 🌙 Dark Mode
Full dark/light theme support powered by `next-themes`. Your preference is remembered.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **UI Library** | React 19 |
| **Language** | TypeScript 5.7 |
| **Styling** | Tailwind CSS v4 |
| **Component Library** | shadcn/ui (Radix UI primitives) |
| **Animation** | Framer Motion |
| **AI / LLM** | Google Gemini API (`@google/generative-ai`) |
| **Authentication** | Firebase Auth |
| **Charts** | Recharts |
| **Form Handling** | React Hook Form + Zod |
| **Icons** | Lucide React |
| **Analytics** | Vercel Analytics |
| **Deployment** | Vercel |

---

## ⚡ Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** ≥ 18.x — [Download](https://nodejs.org/)
- **npm** ≥ 9.x or **pnpm** ≥ 8.x (recommended for this project)
- A **Google Gemini API Key** — [Get one free](https://aistudio.google.com/app/apikey)
- A **Firebase project** with Email/Password Authentication enabled — [Firebase Console](https://console.firebase.google.com/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/A-ES/codeSangram.git
cd codeSangram
```

### 2. Install Dependencies

Using **pnpm** (recommended):
```bash
pnpm install
```

Or using **npm**:
```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the `codeSangram/` directory:

```env
# Google Gemini API Key
GEMINI_API_KEY=your_google_gemini_api_key_here

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

> ⚠️ **Never commit `.env.local` to version control.** It is already listed in `.gitignore`.

### 4. Run the Development Server

```bash
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. 🎉

---

## 📁 Project Structure

```
codeSangram/
├── app/                        # Next.js App Router pages
│   ├── page.tsx                # Landing page (root)
│   ├── layout.tsx              # Root layout with providers
│   ├── ai-mentor/              # AI Mentor chat interface
│   ├── assessment/             # Startup Readiness Assessment
│   ├── pathway/                # Funding Pathway planner
│   ├── schemes/                # Government Schemes explorer
│   ├── incubators/             # Incubator Matcher
│   └── api/                    # Server-side API routes
│       ├── gemini/             # AI Mentor chat endpoint
│       ├── assessment/         # Startup assessment endpoint
│       ├── pathway/            # Pathway generation endpoint
│       ├── match-schemes/      # Scheme matching endpoint
│       └── match-incubators/   # Incubator matching endpoint
├── components/                 # Reusable UI components
│   ├── hero.tsx                # Landing hero section
│   ├── features.tsx            # Features showcase
│   ├── how-it-works.tsx        # Step-by-step guide
│   ├── women-founders.tsx      # Women Founders section
│   ├── sdg-goals.tsx           # SDG alignment section
│   ├── cta.tsx                 # Call-to-action section
│   ├── navigation.tsx          # Navbar with lang switcher
│   ├── footer.tsx              # Site footer
│   ├── auth/                   # Auth modal components
│   └── ui/                     # shadcn/ui base components
├── context/
│   ├── AuthContext.tsx         # Firebase auth context
│   └── LocaleContext.tsx       # i18n language context
├── lib/
│   └── i18n/
│       └── translations.ts     # All UI strings (EN, HI, KN)
├── public/                     # Static assets
├── styles/                     # Global CSS
├── .env.local                  # 🔒 Your secret keys (not in git)
├── next.config.mjs             # Next.js configuration
└── package.json
```

---

## 🔑 API Routes

All API routes are server-side and use the `GEMINI_API_KEY` environment variable. They are **never exposed to the client**.

| Route | Method | Description |
|-------|--------|-------------|
| `/api/gemini` | POST | AI Mentor conversation endpoint |
| `/api/assessment` | POST | Startup readiness scoring |
| `/api/pathway` | POST | Funding pathway generation |
| `/api/match-schemes` | POST | Government scheme matching |
| `/api/match-incubators` | POST | Incubator recommendation |

---

## 🌍 Internationalization (i18n)

All UI strings are managed in `lib/i18n/translations.ts`. Supported locales:

| Code | Language |
|------|----------|
| `en` | English |
| `hi` | हिंदी (Hindi) |
| `kn` | ಕನ್ನಡ (Kannada) |

The language selector is in the navigation bar. The chosen language is saved to `localStorage` under the key `shelaunch_locale`.

To add a new language, add a new locale entry to `translations.ts` and update the `Locale` type.

---

## 🧪 Available Scripts

```bash
pnpm dev        # Start development server on http://localhost:3000
pnpm build      # Build production bundle
pnpm start      # Start production server
pnpm lint       # Run ESLint
```

---

## 🚀 Deployment

This project is optimized for **Vercel** deployment.

1. Push your code to GitHub.
2. Import the project in [vercel.com](https://vercel.com).
3. Set the **Root Directory** to `codeSangram`.
4. Add all environment variables from `.env.local` in the Vercel dashboard.
5. Deploy! Vercel auto-builds on every push to `main`.

---

## 🙏 Mission & Impact

> *"When women succeed, communities thrive."*

SheLaunch was created as part of the **CodeSangram** initiative to democratize access to startup resources for women across India — especially in Tier 2 and Tier 3 cities where mentorship and capital remain scarce.

We believe every woman with an idea deserves a fair shot. Not just 2%.

---

## 📄 License

This project is private and proprietary to **CodeSangram**. All rights reserved.

---

<p align="center">Made with ❤️ by the CodeSangram Team · Empowering Women, One Startup at a Time 👩‍💼🚀</p>
