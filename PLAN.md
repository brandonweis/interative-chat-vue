# Interactive Analytics Chat - Implementation Plan

## Project Overview
Build an interactive analytics chat interface in Vue 3 (Composition API) that renders messages with structured content (text, histograms, tables) and implements editing/branching functionality.

---

## Part 1: Render Messages (Core Display)

### 1.1 Data Structure & State Management
- [ ] Create messages store/composable to manage chat state
- [ ] Load initial sample data from the specification
- [ ] Handle message types: text, histogram, table, thinking

### 1.2 Component Architecture
- [ ] **ChatContainer.vue** - Main container component
- [ ] **MessageList.vue** - Scrollable message list
- [ ] **MessageItem.vue** - Individual message wrapper (user/assistant styling)
- [ ] **ContentRenderer.vue** - Routes to specific content type components
- [ ] **TextContent.vue** - Render text messages
- [ ] **HistogramContent.vue** - Render histogram charts
- [ ] **TableContent.vue** - Render table data
- [ ] **ThinkingIndicator.vue** - Show "thinking" state (e.g., animated dots)

### 1.3 Styling & UX
- [ ] Differentiate user vs assistant messages (alignment, colors)
- [ ] Style thinking indicators (greyed out or special indicator)
- [ ] Make histograms visually appealing (decide: Chart.js or CSS-based)
- [ ] Style tables with proper borders/spacing
- [ ] Responsive layout

---

## Part 2: Edit & Branch (Interactive Functionality)

### 2.1 Edit Mode
- [ ] Add click handler to user messages to enter edit mode
- [ ] Show text input/textarea with current message content
- [ ] Handle Enter key to submit edit
- [ ] Handle Escape key to cancel edit

### 2.2 Branching Logic
- [ ] On edit submit:
  - Delete all messages after the edited message
  - Show loading/thinking state
  - Call mockLLM function with edited content
  - Append new assistant responses to message list

### 2.3 Mock LLM Integration
- [ ] Implement mockLLM function (provided in spec)
- [ ] Generate unique IDs for new messages
- [ ] Add proper timestamps to new messages
- [ ] Stream/render responses smoothly

### 2.4 Polish
- [ ] Smooth transitions when deleting messages
- [ ] Loading state during LLM call
- [ ] Auto-scroll to new messages
- [ ] Disable editing while LLM is processing

---

## Technical Decisions

### Charting Library
**Options:**
1. **Chart.js** - Full-featured, easy integration
2. **CSS/SVG-based** - Lightweight, more control
3. **Vue-chartjs** - Vue wrapper for Chart.js

**Recommendation:** Use Chart.js (via vue-chartjs) for quick implementation, or pure CSS bars if time is short.

### State Management
**Options:**
1. **Pinia** - Vue 3 official state management
2. **Composable (ref/reactive)** - Lightweight, no dependencies
3. **Provide/Inject** - Built-in Vue feature

**Recommendation:** Use composable with ref/reactive for simplicity (small app, no need for Pinia overhead).

---

## File Structure
```
src/
├── App.vue                      # Root component
├── main.js                      # Entry point
├── composables/
│   └── useMessages.js           # Message state management
├── components/
│   ├── ChatContainer.vue        # Main chat wrapper
│   ├── MessageList.vue          # Message list
│   ├── MessageItem.vue          # Individual message
│   ├── ContentRenderer.vue      # Content type router
│   ├── content/
│   │   ├── TextContent.vue      # Text renderer
│   │   ├── HistogramContent.vue # Chart renderer
│   │   ├── TableContent.vue     # Table renderer
│   │   └── ThinkingIndicator.vue # Thinking state
│   └── MessageInput.vue         # Edit input (optional component)
├── utils/
│   └── mockLLM.js               # Mock LLM function
└── assets/
    └── data/
        └── initialMessages.js   # Sample data
```

---

## Implementation Order

1. **Setup & Structure** (15 min)
   - Clean up default Vite scaffolding
   - Create folder structure
   - Add sample data

2. **Part 1: Rendering** (60-90 min)
   - Build component tree
   - Implement content renderers (text, table, histogram, thinking)
   - Style messages (user/assistant differentiation)
   - Test with sample data

3. **Part 2: Edit & Branch** (45-60 min)
   - Add edit mode to user messages
   - Implement message deletion logic
   - Integrate mockLLM
   - Handle new message rendering

4. **Polish & Testing** (30-45 min)
   - Smooth transitions/animations
   - Edge case handling
   - Responsive design
   - Final testing

**Total Estimated Time:** 2.5 - 3.5 hours

---

## Decisions Made

1. **Charting approach:** ✅ Chart.js (via vue-chartjs)
2. **Styling:** ✅ UI Library (Element Plus - lightweight, Vue 3 native)
3. **Edit UI:** ✅ Modal/overlay approach
4. **Thinking indicator:** Animated dots with subtle styling

---

## Success Criteria

- ✅ All message types render correctly (text, table, histogram, thinking)
- ✅ User messages are editable via click
- ✅ Editing deletes subsequent messages and generates new response
- ✅ UI feels responsive and polished
- ✅ Code is clean and well-organized
