# Natalie's Kitchen AI Avatar App - Phase 0 Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Create a high-fidelity frontend prototype of a web-based mobile app featuring an animated avatar of Natalie (from natalies-kitchen.com) that provides a calm, relaxing interactive experience.

**Architecture:** 
- **Frontend-Only:** Single Page Application (SPA) designed for mobile viewport.
- **Avatar System:** Rive integration for state-driven animations (Idle, Talking, Listening).
- **Interaction Model:** Chat-based interface with quick-suggestion chips.
- **State Management:** Simple React state with a Mock Backend service to simulate Natalie's personality and responses.
- **Design Language:** Soft colors, organic shapes, "cottagecore" / "minimalist kitchen" aesthetic.
- **Workflow:** GitHub-centric. All tasks tracked as Issues, all changes submitted via Pull Requests.

**Tech Stack:**
- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS
- **Animation:** @rive-app/canvas
- **Icons:** Lucide React
- **Version Control:** Git + GitHub
- **Deployment:** Static host (Vercel/Netlify compatible)

---

## Team Workflow

The team operates in an autonomous cycle managed by the Orchestrator:

1. **PM (Product Manager)**: 
   - Reviews the `PLAN.md`.
   - Creates a **GitHub Issue** for the next high-priority task with detailed acceptance criteria.
   - Assigns the task to the FEE.
2. **FEE (Front End Engineer)**: 
   - Checks assigned Issues.
   - Creates a feature branch (`feat/...` or `fix/...`).
   - Implements the task using TDD.
   - Opens a **Pull Request (PR)** with a description of changes and a test plan.
3. **QAE (QA Engineer)**: 
   - Reviews the PR.
   - Tests the implementation (locally or via preview).
   - Approves the PR or creates a **GitHub Issue** for bugs found.
4. **Merge**: Once approved by QAE, the PR is merged into `main`.


## Phase 0: Prototype Roadmap

### Milestone 1: Foundation & Design System
**Objective:** Setup project and establish the visual language.

### Task 1: Project Initialization
**Objective:** Scaffold Vite project with React and Tailwind.
**Files:** 
- Create: `package.json`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.tsx`, `src/App.tsx`
**Verification:** Run `npm run dev` and see the default Vite page.

### Task 2: Theme & Global Styles
**Objective:** Define the "Calm Kitchen" color palette (creams, soft greens, warm wood tones).
**Files:** 
- Modify: `src/index.css`
**Verification:** Apply a test background color to the body and verify it matches the palette.

### Milestone 2: The Animated Avatar
**Objective:** Integrate the Rive avatar.

### Task 3: Rive Integration Setup
**Objective:** Install Rive runtime and create the Avatar container.
**Files:**
- Create: `src/components/Avatar.tsx`
**Verification:** Render a placeholder Rive animation (using a public demo file) on screen.

### Task 4: Avatar State Controller
**Objective:** Implement logic to switch avatar states (Idle $\rightarrow$ Listening $\rightarrow$ Talking).
**Files:**
- Modify: `src/components/Avatar.tsx`
**Verification:** Use a simple toggle button to switch animations.

### Milestone 3: Interaction Interface
**Objective:** Build the chat and suggestion system.

### Task 5: Chat Bubble Components
**Objective:** Create visually relaxing chat bubbles for User and Natalie.
**Files:**
- Create: `src/components/ChatBubble.tsx`
**Verification:** Render a list of mock messages.

### Task 6: Suggestion Chips
**Objective:** Implement "What's on your mind?" chips (e.g., "Tell me a recipe", "I need to relax", "Kitchen decor tips").
**Files:**
- Create: `src/components/SuggestionChips.tsx`
**Verification:** Clicking a chip sends a message to the chat.

### Task 7: The "Natalie" Personality Mock
**Objective:** Create a mock service that returns responses based on Natalie's persona (calm, encouraging, expert in lifestyle/cooking).
**Files:**
- Create: `src/services/mockNatalie.ts`
**Verification:** Call the service and receive a "Natalie-style" response.

### Milestone 4: Integration & Polish
**Objective:** Connect all pieces into a seamless flow.

### Task 8: Main App Orchestration
**Objective:** Connect Avatar states to the chat flow (e.g., Avatar switches to 'Talking' when mock service responds).
**Files:**
- Modify: `src/App.tsx`
**Verification:** Full flow: Chip click $\rightarrow$ User Message $\rightarrow$ Avatar 'Listening' $\rightarrow$ Natalie Response $\rightarrow$ Avatar 'Talking'.

### Task 9: Mobile Responsive Polish
**Objective:** Ensure the app feels like a native mobile app (safe areas, touch targets).
**Files:**
- Modify: `src/App.tsx`
**Verification:** Inspect in Chrome DevTools Mobile view.

---

## Verification Strategy
1. **Visual Audit:** Compare against "Calm/Relaxing" aesthetic guidelines.
2. **Interaction Loop:** Verify the cycle of Suggestion $\rightarrow$ Response $\rightarrow$ Animation.
3. **Performance:** Ensure Rive animations are fluid (60fps).
