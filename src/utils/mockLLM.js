export function mockLLM(userMessage) {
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
