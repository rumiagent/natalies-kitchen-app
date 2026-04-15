# Implementation TODO

## Priority 1: Project Foundation & Visual Identity
- [x] **Initialize Project Structure**
    - Set up the frontend framework (e.g., React/Next.js or similar).
    - Configure basic folder structure (components, hooks, styles, data).
    - *Acceptance Criteria:* Project compiles and runs; folder structure is organized.
- [x] **Define Design System**
    - Create a global CSS/Theme file with the \"calm\" palette (pastels, earth tones, soft whites).
    - Select and implement elegant, readable typography (serif for headings, clean sans-serif for instructions).
    - *Acceptance Criteria:* Theme constants are defined and applied to a test page.
- [x] **Integrate Rive Avatar**
    - Install @rive-app/canvas.
    - Create Avatar component and render a placeholder animation.
    - *Acceptance Criteria:* Avatar is visible in the App header.

## Priority 2: Core Recipe Experience
- [ ] **Develop Static Recipe Data Model**
    - Create a JSON-based schema for recipes (title, vibe, ingredients, steps, image).
    - Create a set of 3-5 "starter" recipes that fit the Natalie's Kitchen vibe.
    - *Acceptance Criteria:* Data can be imported and mapped to components.
- [ ] **Build Recipe List View**
    - Create a minimalist home page displaying recipes as clean cards.
    - Implement smooth hover effects and whitespace-heavy layout.
    - *Acceptance Criteria:* Users can see a list of recipes and click one to view details.
- [ ] **Build Recipe Detail View**
    - Create a clean page showing the full recipe, ingredients, and instructions.
    - Focus on readability and breathing room in the layout.
    - *Acceptance Criteria:* All recipe data is displayed clearly and aesthetically.

## Priority 3: Zen Mode Implementation
- [ ] **Create "Zen Mode" Interface**
    - Build a full-screen overlay or dedicated view that presents one step at a time.
    - Implement "Next" and "Previous" navigation.
    - *Acceptance Criteria:* User can enter Zen Mode from a recipe and navigate through steps individually.
- [ ] **Implement Smooth Transitions**
    - Add fade-in/fade-out animations between steps in Zen Mode.
    - *Acceptance Criteria:* Transitions feel organic and relaxing, not abrupt.
- [ ] **Develop Gentle Timer System**
    - Create a simple timer component that can be triggered within a recipe step.
    - Replace standard alarm sounds with soft chimes or nature sounds.
    - *Acceptance Criteria:* Timer counts down and alerts the user with a calming sound.

## Priority 4: Discovery & Curation
- [ ] **Implement Mood-Based Filtering**
    - Add "Mood" tags to recipes.
    - Create a filter UI (e.g., soft buttons) to filter recipes by mood.
    - *Acceptance Criteria:* Clicking a mood tag updates the recipe list to show only matching recipes.
- [ ] **Build Simple Search**
    - Implement a minimalist search bar for ingredients or recipe names.
    - *Acceptance Criteria:* Search results update in real-time as the user types.
