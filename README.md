<div align="center">

![Lumina Ledger 2027 Aurora Banner](./docs/aurora-banner.svg)

<br/>

[![Next.js 15](https://img.shields.io/badge/Next.js-15-06B6D4?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-6366F1?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Aurora_UI-22D3EE?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-10B981?style=for-the-badge&logo=firebase&logoColor=white)](https://firebase.google.com/)
[![Docker](https://img.shields.io/badge/Docker-Standalone-38BDF8?style=for-the-badge&logo=docker&logoColor=white)](./Dockerfile)

</div>

![Neon Divider](./docs/neon-divider.svg)

## ✨ What's New in 2027 Quantum Edition

Lumina Ledger transforms personal finance, daily planning, and wellness tracking into a unified **Aurora Obsidian** command center.

| Module | Capability | Highlight |
| :--- | :--- | :--- |
| **🧾 2027 Quick Ledger** | Log expenses with merchant, category & date | Instant search, delete & `+10 XP` rewards |
| **📈 2027 Wealth Simulator** | Interactive income, savings rate & fixed-cost sliders | Live Recharts cumulative savings projection |
| **⌘K Command Palette** | Global `Ctrl+K` / `⌘K` launcher | Quick expense log, Zen Mode & 2027 event search |
| **📅 2026 / 2027 Calendar** | Seasonal themes + Indian & global holiday matrix | Year switcher, category filters & spend badges |
| **🌅 Whole-Day Planner** | Click any date to plan Morning, Afternoon & Evening | Tasks, day budget, study/work hours & diary |
| **🔮 Quantum Lab** | Receipt Vision Scanner, Subscription Orbit & 3D Map | Powered by Groq, Genkit & Three.js |

![Neon Divider](./docs/neon-divider.svg)

## 🛠️ Tech Stack

- **Frontend**: [Next.js 15](https://nextjs.org/) (App Router, Standalone Build), [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling & Motion**: [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), [Radix UI](https://www.radix-ui.com/), [Shadcn UI](https://ui.shadcn.com/)
- **AI / ML**: [Groq SDK](https://groq.com/), [Firebase Genkit](https://firebase.google.com/docs/genkit) (`@genkit-ai/google-genai`)
- **Backend & Sync**: [Firebase](https://firebase.google.com/) (Firestore, Authentication) & [Zustand](https://zustand-demo.pmnd.rs/)
- **Visualizations**: [Recharts](https://recharts.org/), [Three.js](https://threejs.org/) (`@react-three/fiber`, `@react-three/drei`)

![Neon Divider](./docs/neon-divider.svg)

## 🚀 Getting Started

### Prerequisites
- **Node.js 20+** and **npm**
- **Firebase** project credentials & **Groq / Gemini API key**
- *(Optional)* **Docker Desktop** for containerized deployment

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Expense-Tracker-AI.git
   cd Expense-Tracker-AI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create `frontend/.env.local` with your Firebase and AI API keys (`GEMINI_API_KEY`, `GROQ_API_KEY`, and `NEXT_PUBLIC_FIREBASE_*`).

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

![Neon Divider](./docs/neon-divider.svg)

## 🐳 Docker Deployment

The project includes a multi-stage [`Dockerfile`](./Dockerfile) using Next.js `standalone` output on `node:20-alpine`.

```powershell
# Build the production image
docker build -t expense-tracker-ai:2027 .

# Run the container
docker run -d -p 3000:3000 --env-file frontend\.env.local --name expense-tracker-2027 expense-tracker-ai:2027
```

![Neon Divider](./docs/neon-divider.svg)

## 📂 Project Structure

```text
.
├── docs/                       # Animated SVG banners & neon dividers
├── frontend/                   # Next.js 15 frontend application
│   ├── src/ai/                 # AI flows (Genkit, Groq, Vision, TTS)
│   ├── src/app/                # App Router pages & Aurora Obsidian CSS
│   ├── src/components/         # Bento Dashboard, Calendar & Quantum UI
│   ├── src/lib/                # 2026/2027 calendar data & Firebase helpers
│   └── src/store/              # Zustand Quantum Store (XP, expenses, goals)
├── backend/                    # Genkit dev services
├── Dockerfile                  # Multi-stage production container
├── .dockerignore               # Docker build exclusions
└── firebase.json               # Firestore & Auth configuration
```

## 🛡️ Security & License

Lumina Ledger uses Firebase Authentication and Firestore security rules ([`firestore.rules`](./firestore.rules)) to keep user data isolated. Licensed under the [MIT License](./LICENSE).
