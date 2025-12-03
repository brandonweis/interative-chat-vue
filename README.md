# Interactive Analytics Chat

An interactive analytics chat interface built with Vue 3, featuring message rendering with structured content (text, tables, histograms) and edit/branch functionality.

## Features

- **Part 1: Message Rendering**
  - User and assistant messages with distinct styling
  - Text content rendering
  - Interactive histogram charts (Chart.js)
  - Data tables with formatting
  - "Thinking" indicators with animated dots

- **Part 2: Edit & Branch**
  - Click any user message to edit via modal
  - Edit triggers message branching (deletes subsequent messages)
  - Mock LLM integration with 1.5s delay
  - Smooth transitions and loading states
  - Auto-scroll to new messages

## Tech Stack

- **Vue 3** with Composition API
- **Vite** for fast development
- **Element Plus** for UI components
- **Chart.js + vue-chartjs** for data visualization
- **Responsive design** with smooth animations

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd interative-chat-vue
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173/
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ChatContainer.vue          # Main chat component
│   ├── MessageItem.vue            # Individual message wrapper
│   ├── ContentRenderer.vue        # Routes to content type components
│   ├── EditMessageModal.vue       # Edit modal dialog
│   └── content/
│       ├── TextContent.vue        # Text message renderer
│       ├── TableContent.vue       # Table data renderer
│       ├── HistogramContent.vue   # Chart renderer
│       └── ThinkingIndicator.vue  # Thinking state indicator
├── composables/
│   └── useMessages.js             # Message state management
├── data/
│   └── initialMessages.js         # Sample chat data
├── utils/
│   └── mockLLM.js                 # Mock LLM function
└── App.vue                        # Root component
```

## Usage

### Viewing Messages
- The chat loads with sample sales data conversation
- Messages are displayed with timestamps
- User messages appear on the right (blue)
- Assistant messages appear on the left (gray)

### Editing Messages
1. Click on any user message (hover shows pointer cursor)
2. Modal opens with the current message content
3. Edit the text in the textarea
4. Press **Enter** or click **Submit** to save
5. Press **Esc** or click **Cancel** to close without saving

### Message Branching
When you edit a user message:
1. All messages after the edited one are deleted
2. Loading indicator appears
3. Mock LLM generates a new response (1.5s delay)
4. New messages appear with smooth animation
5. Chat auto-scrolls to show new content

## Time Spent

Estimated implementation time: 2.5-3.5 hours

## License

MIT
