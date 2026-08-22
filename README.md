# Insight Nexus Pro

AI-Powered Interior Design & Furniture Commerce Platform.

## 📁 Project Architecture

The codebase is organized into cleanly separated frontend and backend modules:

```
Insight Nexus Pro/
├── frontend/                  # React + TypeScript + Vite Client Application
│   ├── public/                # Static icons and assets
│   ├── src/
│   │   ├── assets/            # Logos and imagery
│   │   ├── components/        # Reusable UI, layout, auth & design components
│   │   ├── context/           # App, Auth, Theme, Design & Toast contexts
│   │   ├── data/              # Furniture catalog, styles, quiz datasets
│   │   ├── hooks/             # Custom hooks (e.g. useDesignAI)
│   │   ├── pages/             # 16 complete application view pages
│   │   ├── services/          # API & Retailer comparison services
│   │   ├── App.tsx            # Main router & provider wrapper
│   │   ├── index.css          # Design system & styles
│   │   └── main.tsx           # React entry point
│   ├── package.json           # Frontend dependencies & scripts
│   ├── tsconfig.json          # TypeScript configuration
│   └── vite.config.ts         # Vite build configuration
│
├── backend/                   # Node.js + Express + TypeScript API Server
│   ├── src/
│   │   ├── config/            # Environment & MongoDB database configuration
│   │   ├── services/          # Gemini AI generation & room analysis
│   │   ├── utils/             # Winston logger & helpers
│   │   └── index.ts           # Express server entry point
│   ├── tests/                 # QA Test Suite & Unit/Integration test cases
│   │   ├── unit/              # Catalog & retailer service unit tests
│   │   └── run-all-tests.mjs  # CLI test suite runner
│   ├── .env.example           # Backend environment configuration template
│   ├── package.json           # Backend dependencies & scripts
│   ├── tsconfig.json          # TypeScript server configuration
│   └── jest.config.js         # Jest unit test configuration
│
└── README.md                  # Project overview and instructions
```

---

## 🚀 Getting Started

### 1. Frontend Setup & Launch

```bash
cd frontend
npm install
npm run dev
```
The client will start locally (default: `http://localhost:5173`).

### 2. Backend Setup & Launch

```bash
cd backend
npm install
cp .env.example .env     # (or copy .env.example to .env on Windows)
npm run dev
```
The API server will run at `http://localhost:5000` (runs in Mock Mode automatically if external API keys are not provided).

---

## 🧪 Running QA & Domain Tests

From the project root:
```bash
node backend/tests/run-all-tests.mjs
```
Or run backend unit tests via Jest:
```bash
cd backend
npm test
```
