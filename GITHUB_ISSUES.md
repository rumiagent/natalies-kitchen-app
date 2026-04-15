# GitHub Issues Log

## Issue #1: Create Serene Chat Bubble Components
**Status:** Open
**Priority:** High
**Assignee:** FEE
**Tone:** Calm and Relaxing

### Description
Hello, FEE. Our avatar is ready to be seen, but now she needs a voice. Let's create a gentle space for conversation. We need chat bubbles that feel like a soft exhale—minimalist, organic, and soothing.

### Tasks
- [ ] Create `src/components/ChatBubble.tsx`.
- [ ] Implement a `ChatBubble` component that accepts `message`, `sender` ('user' | 'natalie'), and `timestamp`.
- [ ] Style 'User' bubbles: Aligned to the right, using a soft accent color (`--color-accent`).
- [ ] Style 'Natalie' bubbles: Aligned to the left, using a soft primary or background color (`--color-primary` or `--color-background`).
- [ ] Use organic, rounded corners (e.g., `rounded-2xl` or `rounded-3xl`) and generous internal padding.
- [ ] Ensure the font is the body font (`--font-body`) and the text color is a soft, readable tone (`--color-text`).
- [ ] Render a few mock messages in `App.tsx` or a separate test component to verify the look and feel.

### Acceptance Criteria
- [ ] `src/components/ChatBubble.tsx` exists and is functional.
- [ ] Visual distinction between User and Natalie messages is clear but subtle.
- [ ] Bubbles maintain their serenity on various screen sizes (responsive).
- [ ] The design adheres to the "Calm Kitchen" aesthetic.
- [ ] No layout shifts or jarring edges.

## Issue #2: Implement Suggestion Chips
**Status:** Open
**Priority:** High
**Assignee:** FEE
**Tone:** Helpful and Gentle

### Description
Hello, FEE. To help users start their journey with Natalie, we need a set of gentle suggestions. These "chips" should act as soft prompts, guiding the user toward relaxing experiences without feeling demanding.

### Tasks
- [ ] Create `src/components/SuggestionChips.tsx`.
- [ ] Implement a `SuggestionChips` component that renders a list of suggestion strings.
- [ ] Each chip should be a button with a soft, rounded appearance, matching the "Calm Kitchen" aesthetic.
- [ ] Implement a callback `onChipClick(text: string)` that is passed from the parent component.
- [ ] Include a set of initial suggestions: "Tell me a recipe", "I need to relax", "Kitchen decor tips".
- [ ] Integrate the component into `App.tsx`, placing it below the avatar/header and above the chat history.

### Acceptance Criteria
- [ ] `src/components/SuggestionChips.tsx` is functional and visually serene.
- [ ] Clicking a chip triggers the `onChipClick` callback with the correct text.
- [ ] The chips are responsive and well-spaced for touch targets on mobile.
- [ ] The design follows the established organic, minimalist style.
