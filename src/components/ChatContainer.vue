<template>
  <div class="chat-container">
    <div class="chat-header">
      <h2>Interactive Analytics Chat</h2>
    </div>

    <el-scrollbar class="message-list" ref="scrollbarRef">
      <div class="messages-wrapper">
        <TransitionGroup name="message">
          <MessageItem
            v-for="message in messages"
            :key="message.id"
            :message="message"
            :is-loading="isLoading"
            @edit="handleEdit"
          />
        </TransitionGroup>

        <div v-if="isLoading" class="loading-indicator">
          <el-icon class="is-loading">
            <Loading />
          </el-icon>
          <span>Generating response...</span>
        </div>
      </div>
    </el-scrollbar>

    <EditMessageModal
      v-model:visible="showEditModal"
      :message="editingMessage"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue';
import { Loading } from '@element-plus/icons-vue';
import MessageItem from './MessageItem.vue';
import EditMessageModal from './EditMessageModal.vue';
import { useMessages } from '../composables/useMessages';

const { messages, isLoading, editMessage } = useMessages();

const showEditModal = ref(false);
const editingMessage = ref(null);
const scrollbarRef = ref(null);

const handleEdit = (messageId) => {
  editingMessage.value = messages.value.find(msg => msg.id === messageId);
  showEditModal.value = true;
};

const handleSubmit = async (messageId, newContent) => {
  await editMessage(messageId, newContent);
  scrollToBottom();
};

const scrollToBottom = () => {
  nextTick(() => {
    const scrollbar = scrollbarRef.value;
    if (scrollbar) {
      scrollbar.setScrollTop(scrollbar.wrapRef.scrollHeight);
    }
  });
};

// Auto-scroll when new messages arrive
watch(() => messages.value.length, () => {
  scrollToBottom();
});
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 1200px;
  margin: 0 auto;
  background-color: #fff;
}

.chat-header {
  padding: 20px;
  border-bottom: 1px solid #dcdfe6;
  background-color: #409eff;
  color: white;
}

.chat-header h2 {
  margin: 0;
  font-size: 1.5em;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.messages-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.loading-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  color: #909399;
  font-style: italic;
}

.loading-indicator .el-icon {
  font-size: 18px;
}

/* Transition animations */
.message-enter-active,
.message-leave-active {
  transition: all 0.3s ease;
}

.message-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.message-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
