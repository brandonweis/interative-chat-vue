<template>
  <div class="histogram-content">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const props = defineProps({
  content: {
    type: Object,
    required: true
  }
});

const chartData = computed(() => ({
  labels: props.content.labels,
  datasets: [
    {
      label: 'Values',
      data: props.content.values,
      backgroundColor: 'rgba(64, 158, 255, 0.8)',
      borderColor: 'rgba(64, 158, 255, 1)',
      borderWidth: 1
    }
  ]
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
};
</script>

<style scoped>
.histogram-content {
  max-width: 600px;
  margin-top: 8px;
}
</style>
