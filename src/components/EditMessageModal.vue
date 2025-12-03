<template>
  <el-dialog
    v-model="dialogVisible"
    title="Edit Message"
    width="600px"
    :before-close="handleClose"
  >
    <el-input
      v-model="editedContent"
      type="textarea"
      :rows="4"
      placeholder="Enter your message..."
      @keydown.enter.exact.prevent="handleSubmit"
      @keydown.esc="handleClose"
      ref="inputRef"
    />
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">Cancel (Esc)</el-button>
        <el-button type="primary" @click="handleSubmit">
          Submit (Enter)
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  message: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['update:visible', 'submit']);

const dialogVisible = ref(props.visible);
const editedContent = ref('');
const inputRef = ref(null);

watch(() => props.visible, (newVal) => {
  dialogVisible.value = newVal;
  if (newVal && props.message) {
    editedContent.value = props.message.content?.value || '';
    nextTick(() => {
      inputRef.value?.focus();
    });
  }
});

watch(dialogVisible, (newVal) => {
  emit('update:visible', newVal);
});

const handleClose = () => {
  dialogVisible.value = false;
  editedContent.value = '';
};

const handleSubmit = () => {
  if (editedContent.value.trim()) {
    emit('submit', props.message.id, editedContent.value.trim());
    handleClose();
  }
};
</script>

<style scoped>
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
