<template>
  <div class="thinking-indicator">
    <span class="thinking-text">Thinking</span>
    <span class="dots">
      <span class="dot">.</span>
      <span class="dot">.</span>
      <span class="dot">.</span>
    </span>
    <div v-if="thinking" class="thinking-detail">
      {{ thinking }}
    </div>
  </div>
</template>

<script setup>
defineProps({
  thinking: {
    type: String,
    default: ''
  }
});
</script>

<style scoped>
.thinking-indicator {
  color: #909399;
  font-style: italic;
  padding: 8px 0;
}

.thinking-text {
  margin-right: 2px;
}

.dots {
  display: inline-block;
}

.dot {
  animation: blink 1.4s infinite;
  opacity: 0;
}

.dot:nth-child(2) {
  animation-delay: 0.2s;
}

.dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes blink {
  0%, 20% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

.thinking-detail {
  margin-top: 4px;
  font-size: 0.9em;
  color: #a8abb2;
}
</style>
