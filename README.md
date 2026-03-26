# Portier Integration Sync Panel

> **Product Engineer (Frontend) - Technical Test**
> Build a robust, safe, and transparent integration synchronization system for bidirectional data flow.

---

## 🚀 Quick Start

### 1. Local Development

Ensure you have **Node.js 20+** installed.

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Run E2E tests (Playwright)
npm run test:e2e
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### 2. Docker Setup

This project is fully containerized for easy deployment and testing.

```bash
# Build and run with Docker Compose
docker compose up --build
```

The app will be available at [http://localhost:3000](http://localhost:3000).

---

## 🏗️ Architecture: Pragmatic Feature-Sliced Design (PFSD)

This project follows a strict domain-driven colocation strategy to ensure long-term maintainability and separation of concerns.

- **`app/`**: Strictly handles Next.js routing, layouts, and parameter parsing. Zero business logic is allowed here.
- **`features/{domain}/`**: The core of the application. Contains domain-specific components, actions (mutations), hooks (state/logic), and types.
  - *Example*: `features/integrations/` contains all logic for the sync flow.
- **`components/ui/`**: Pure, global presentation components (mostly from `shadcn/ui`).
- **`lib/`**: Infrastructure, global utilities (e.g., `api.ts`, `cn.ts`).

---

## 🧠 Design Decisions & Rationale

### 1. `sessionStorage` for Inter-Route State
We use `sessionStorage` to transport sync payloads from the main dashboard to the conflict resolution page.
- **Rationale**: This allows us to handle temporary, complex sync data without the overhead of a heavy global state manager (like Redux/Zustand) while surviving page refreshes and maintaining a lean URL structure.

### 2. Context-Aware Drawer for Details
Instead of a dedicated detail page, we implement a slide-in Drawer for integration summaries.
- **Rationale**: This preserves the user's dashboard context, enables faster switching between integrations, and provides a smoother UX for quick audits.

### 3. Dual Sync Workflow (Fresh Sync vs. Conflict)
The system distinguishes between a "Fresh Sync" (new data review) and a "Conflict Resolution" (correcting data mismatches).
- **Rationale**: Users treat "approving new data" differently than "fixing broken data." Providing distinct visual cues (Blue for Fresh, Yellow for Conflict) improves clarity and cognitive load.

### 4. Standalone Docker Output
Enabled `output: "standalone"` in `next.config.mjs`.
- **Rationale**: This optimizes the production build by bundling only necessary files, resulting in significantly smaller Docker images (~100MB vs ~1GB).

---

## 📝 Assumptions Made

1. **API Behavior**: We assume the `/api/v1/data/sync` endpoint is the source of truth for all synchronization events and that the `application_id` parameter is mandatory.
2. **Data Consistency**: We assume the `User`, `Door`, and `Key` data models remain consistent across different integration providers.
3. **Simulated Merge**: As per the instructions, while the `Sync Now` trigger calls the real API, the final `Merge Changes` is a frontend simulation that completes the UI state transition.

---

## 🧪 Testing Strategy (No-QA Philosophy)

We operate in a **No-QA environment**, which means automated testing is our primary safety net.

- **Playwright E2E**: We test the critical paths (Happy Path, No-Op, and Error states) via Playwright to ensure the entire flow remains deterministic.
- **Strict Linting**: We use **Biome** with a "brutally strict" configuration to catch common errors, security vulnerabilities, and accessibility issues at pull-request time.
- **Husky Pre-commit**: TypeScript checks (`tsc --noEmit`) and Biome linting are enforced on every commit.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS 4
- **Components**: shadcn/ui + Base UI
- **Testing**: Playwright
- **Linting/Formatting**: Biome
- **Containerization**: Docker + Docker Compose
