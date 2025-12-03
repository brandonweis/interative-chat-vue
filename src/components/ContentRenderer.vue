<template>
  <component :is="contentComponent" :content="content" :thinking="thinking" />
</template>

<script setup>
import { computed } from 'vue';
import TextContent from './content/TextContent.vue';
import TableContent from './content/TableContent.vue';
import HistogramContent from './content/HistogramContent.vue';
import ThinkingIndicator from './content/ThinkingIndicator.vue';

const props = defineProps({
  content: {
    type: Object,
    default: null
  },
  thinking: {
    type: String,
    default: ''
  }
});

const contentComponent = computed(() => {
  if (props.thinking) {
    return ThinkingIndicator;
  }

  if (!props.content) {
    return null;
  }

  switch (props.content.type) {
    case 'text':
      return TextContent;
    case 'table':
      return TableContent;
    case 'histogram':
      return HistogramContent;
    default:
      return TextContent;
  }
});
</script>
