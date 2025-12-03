# Interactive Analytics Chat

## The Task

Build an **interactive analytics chat interface** in Vue.js that renders messages and implements editing functionality.

---

## Time & Technical Details

**Time Expectation:** **2-4 hours**. If you're approaching 4+ hours, feel free to submit what you have!

**Technical Requirements:**
- Use **Vue 3 with Composition API**
- Feel free to use charting libraries (Chart.js, etc.) or build visualizations from scratch
- No tests required (appreciated if you have time)

**AI Tools:** Feel free to use Claude, Cursor, or any other LLM tools you'd normally use. 

**Submission:**
- Create a **GitHub repository** with your solution
- Include setup instructions in your README (`npm install`, `npm run dev`, etc.)
- Share the repository link with us

---

## Starting Data

> **Note:** Each message has either `content` (structured data) OR `thinking` (internal reasoning), never both. Content is always wrapped in a structured format with a `type` field.

```json
[
  {
    "id": "msg_1",
    "role": "user",
    "content": {
      "type": "text",
      "value": "Show me sales data for Q4"
    },
    "timestamp": "2025-10-22T10:30:00Z"
  },
  {
    "id": "msg_2", 
    "role": "assistant",
    "thinking": "User wants quarterly sales analysis. Should show table and trend.",
    "timestamp": "2025-10-22T10:30:05Z"
  },
  {
    "id": "msg_3",
    "role": "assistant",
    "content": {
      "type": "text",
      "value": "Here's the Q4 sales breakdown:"
    },
    "timestamp": "2025-10-22T10:30:06Z"
  },
  {
    "id": "msg_4",
    "role": "assistant", 
    "content": {
      "type": "histogram",
      "values": [120, 150, 180, 200],
      "labels": ["Oct", "Nov", "Dec", "Jan"]
    },
    "timestamp": "2025-10-22T10:30:07Z"
  },
  {
    "id": "msg_5",
    "role": "assistant", 
    "content": {
      "type": "table",
      "headers": ["Month", "Revenue", "Growth"],
      "rows": [
        ["Oct", "$120K", "-"],
        ["Nov", "$150K", "+25%"],
        ["Dec", "$180K", "+20%"],
        ["Jan", "$200K", "+11%"]
      ]
    },
    "timestamp": "2025-10-22T10:30:08Z"
  },
  {
    "id": "msg_6",
    "role": "user",
    "content": {
      "type": "text",
      "value": "What about compared to last year?"
    },
    "timestamp": "2025-10-22T10:31:00Z"
  }
]
```

---

## Requirements

### Part 1: Render

Implement rendering for:

- User/assistant messages with structured content
- "Thinking" indicators (messages with only reasoning, no content)
- Histogram charts (`type: "histogram"`)
- Tables (`type: "table"`)
- Text messages (`type: "text"`)

### Part 2: Edit & Branch

- Click any user message to edit
- Press Enter to:
  - Delete all messages after the edited one
  - Mock LLM call (1-2s delay)
  - Render new response
- Feel live and responsive

---

## Mock LLM Function

```javascript
function mockLLM(userMessage) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          role: "assistant",
          thinking: "Processing user request..."
        },
        {
          role: "assistant",
          content: {
            type: "text",
            value: "Response to: " + userMessage
          }
        },
        {
          role: "assistant",
          content: {
            type: "table",
            headers: ["Metric", "Value"],
            rows: [["Response", "Mocked"]]
          }
        }
      ]);
    }, 1500);
  });
}
```

---

## Deliverables

1. Working Vue.js app
2. Edit functionality on any user message

---

**Good luck! 🚀**
