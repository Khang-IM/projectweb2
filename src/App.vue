<template>
  <div id="app">
    <AppNavbar />
    <main class="app-main">
      <router-view />
    </main>
    <ToastStack />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import AppNavbar from './components/layout/AppNavbar.vue'
import ToastStack from './components/modals/ToastStack.vue'
import { useUiStore } from './stores/uiStore'

const uiStore = useUiStore()

onMounted(() => {
  uiStore.initializeTheme()
  uiStore.setupKeyboardShortcuts()
})
</script>

<style>
.app-main {
  padding-top: 4rem; /* match navbar height */
}
</style>
