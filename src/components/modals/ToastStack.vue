<template>
  <div class="toast-stack">
    <!-- Vue Toastification handles the toast rendering -->
  </div>
</template>

<script setup>
// This component is a placeholder for the toast system
// Vue Toastification handles the actual toast rendering
</script>

<style>
/* Global toast styles */
.Vue-Toastification__toast {
  background-color: var(--bg-primary) !important;
  color: var(--text-primary) !important;
  border: 1px solid var(--border-primary) !important;
  box-shadow: var(--shadow-lg) !important;
}

.Vue-Toastification__toast--success {
  background-color: var(--green-500) !important;
  color: white !important;
}

.Vue-Toastification__toast--error {
  background-color: var(--red-500) !important;
  color: white !important;
}

.Vue-Toastification__toast--warning {
  background-color: var(--yellow-500) !important;
  color: white !important;
}

.Vue-Toastification__toast--info {
  background-color: var(--primary-500) !important;
  color: white !important;
}

.Vue-Toastification__progress-bar {
  background-color: rgba(255, 255, 255, 0.3) !important;
}
</style>
