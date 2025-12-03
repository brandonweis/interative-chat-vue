<template>
  <div class="text-content">
    {{ content.value }}
  </div>
</template>

<script setup>
defineProps({
  content: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
.text-content {
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
