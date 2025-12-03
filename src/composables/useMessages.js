import { ref } from 'vue';
import { initialMessages } from '../data/initialMessages';
import { mockLLM } from '../utils/mockLLM';

const messages = ref([...initialMessages]);
const isLoading = ref(false);

export function useMessages() {
  const editMessage = async (messageId, newContent) => {
    isLoading.value = true;

    // Find the index of the message being edited
    const messageIndex = messages.value.findIndex(msg => msg.id === messageId);

    if (messageIndex === -1) {
      isLoading.value = false;
      return;
    }

    // Update the message content
    messages.value[messageIndex] = {
      ...messages.value[messageIndex],
      content: {
        type: "text",
        value: newContent
      },
      timestamp: new Date().toISOString()
    };

    // Delete all messages after this one
    messages.value = messages.value.slice(0, messageIndex + 1);

    // Call mock LLM and get response
    try {
      const responses = await mockLLM(newContent);

      // Add new messages with unique IDs
      const newMessages = responses.map((response, index) => ({
        ...response,
        id: `msg_${Date.now()}_${index}`,
        timestamp: new Date().toISOString()
      }));

      messages.value.push(...newMessages);
    } catch (error) {
      console.error('Error calling mockLLM:', error);
    } finally {
      isLoading.value = false;
    }
  };

  return {
    messages,
    isLoading,
    editMessage
  };
}
