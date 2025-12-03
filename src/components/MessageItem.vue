<template>
  <div
    class="message-item"
    :class="{
      'user-message': message.role === 'user',
      'assistant-message': message.role === 'assistant',
      'clickable': message.role === 'user' && !isLoading
    }"
    @click="handleClick"
  >
    <div class="message-header">
      <span class="role">{{ message.role }}</span>
      <span class="timestamp">{{ formatTimestamp(message.timestamp) }}</span>
    </div>
    <div class="message-content">
      <ContentRenderer
        :content="message.content"
        :thinking="message.thinking"
      />
    </div>
  </div>
</template>

<script setup>
import ContentRenderer from './ContentRenderer.vue';

const props = defineProps({
  message: {
    type: Object,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['edit']);

const handleClick = () => {
  if (props.message.role === 'user' && !props.isLoading) {
    emit('edit', props.message.id);
  }
};

const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
};
</script>

<style scoped>
.message-item {
  margin: 16px 0;
  padding: 16px;
  border-radius: 8px;
  transition: all 0.2s;
  max-width: 80%;
}

.user-message {
  background-color: #ecf5ff;
  border: 1px solid #d9ecff;
  margin-left: auto;
  text-align: right;
}

.assistant-message {
  background-color: #f4f4f5;
  border: 1px solid #e4e7ed;
  margin-right: auto;
}

.clickable {
  cursor: pointer;
}

.clickable:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 0.85em;
  color: #909399;
}

.role {
  font-weight: 600;
  text-transform: capitalize;
}

.timestamp {
  font-size: 0.9em;
}

.message-content {
  color: #303133;
  text-align: left;
}
</style>
