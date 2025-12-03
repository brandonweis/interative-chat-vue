<template>
  <el-table :data="tableData" stripe border style="width: 100%; max-width: 600px">
    <el-table-column
      v-for="(header, index) in content.headers"
      :key="index"
      :prop="`col${index}`"
      :label="header"
    />
  </el-table>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  content: {
    type: Object,
    required: true
  }
});

const tableData = computed(() => {
  return props.content.rows.map(row => {
    const rowData = {};
    row.forEach((cell, index) => {
      rowData[`col${index}`] = cell;
    });
    return rowData;
  });
});
</script>

<style scoped>
.el-table {
  margin-top: 8px;
}
</style>
