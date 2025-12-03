<template>
  <div class="test-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">System Test</h1>
        <p class="page-description">
          Test backend connectivity and system status
        </p>
      </div>

      <div class="test-grid">
        <!-- API Status Card -->
        <div class="test-card">
          <div class="card-header">
            <h3 class="card-title">API Status</h3>
            <div class="status-indicator" :class="apiStatus.class">
              {{ apiStatus.text }}
            </div>
          </div>
          <div class="card-content">
            <p class="status-description">{{ apiStatus.description }}</p>
            <div class="test-actions">
              <button 
                @click="testApiConnection" 
                class="btn btn-primary"
                :disabled="testing"
              >
                {{ testing ? 'Testing...' : 'Test Connection' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Database Status Card -->
        <div class="test-card">
          <div class="card-header">
            <h3 class="card-title">Database</h3>
            <div class="status-indicator" :class="dbStatus.class">
              {{ dbStatus.text }}
            </div>
          </div>
          <div class="card-content">
            <p class="status-description">{{ dbStatus.description }}</p>
            <div class="stats-list">
              <div class="stat-item">
                <span class="stat-label">Total Words:</span>
                <span class="stat-value">{{ wordsStore.words.length }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Categories:</span>
                <span class="stat-value">{{ wordsStore.categories.length }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Favorites:</span>
                <span class="stat-value">{{ wordsStore.favoriteWords.length }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Theme Test Card -->
        <div class="test-card">
          <div class="card-header">
            <h3 class="card-title">Theme System</h3>
            <div class="status-indicator status-online">
              Working
            </div>
          </div>
          <div class="card-content">
            <p class="status-description">
              Current theme: {{ uiStore.theme }}
            </p>
            <div class="test-actions">
              <button @click="uiStore.toggleTheme()" class="btn btn-secondary">
                Toggle Theme
              </button>
            </div>
          </div>
        </div>

        <!-- Keyboard Shortcuts Card -->
        <div class="test-card">
          <div class="card-header">
            <h3 class="card-title">Keyboard Shortcuts</h3>
            <div class="status-indicator status-online">
              Active
            </div>
          </div>
          <div class="card-content">
            <div class="shortcuts-list">
              <div class="shortcut-item">
                <kbd>Ctrl + N</kbd>
                <span>New word (on Words page)</span>
              </div>
              <div class="shortcut-item">
                <kbd>Ctrl + F</kbd>
                <span>Focus search</span>
              </div>
              <div class="shortcut-item">
                <kbd>Escape</kbd>
                <span>Close modals</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Performance Test Card -->
        <div class="test-card">
          <div class="card-header">
            <h3 class="card-title">Performance</h3>
            <div class="status-indicator" :class="performanceStatus.class">
              {{ performanceStatus.text }}
            </div>
          </div>
          <div class="card-content">
            <p class="status-description">{{ performanceStatus.description }}</p>
            <div class="test-actions">
              <button 
                @click="runPerformanceTest" 
                class="btn btn-secondary"
                :disabled="performanceTesting"
              >
                {{ performanceTesting ? 'Testing...' : 'Run Test' }}
              </button>
            </div>
            <div v-if="performanceResults" class="performance-results">
              <div class="result-item">
                <span>Search Time:</span>
                <span>{{ performanceResults.searchTime }}ms</span>
              </div>
              <div class="result-item">
                <span>Filter Time:</span>
                <span>{{ performanceResults.filterTime }}ms</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Toast Test Card -->
        <div class="test-card">
          <div class="card-header">
            <h3 class="card-title">Toast Notifications</h3>
            <div class="status-indicator status-online">
              Ready
            </div>
          </div>
          <div class="card-content">
            <p class="status-description">Test different notification types</p>
            <div class="toast-test-buttons">
              <button @click="showSuccessToast" class="btn btn-sm" style="background-color: var(--green-500); color: white;">
                Success
              </button>
              <button @click="showErrorToast" class="btn btn-sm" style="background-color: var(--red-500); color: white;">
                Error
              </button>
              <button @click="showWarningToast" class="btn btn-sm" style="background-color: var(--yellow-500); color: white;">
                Warning
              </button>
              <button @click="showInfoToast" class="btn btn-sm btn-primary">
                Info
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useWordsStore } from '../../stores/wordsStore'
import { useUiStore } from '../../stores/uiStore'
import { useToast } from 'vue-toastification'
import axios from 'axios'

const wordsStore = useWordsStore()
const uiStore = useUiStore()
const toast = useToast()

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
})

const testing = ref(false)
const performanceTesting = ref(false)
const apiConnected = ref(null)
const performanceResults = ref(null)
const backendStatus = ref(null)

const apiStatus = computed(() => {
  if (apiConnected.value === null) {
    return {
      class: 'status-unknown',
      text: 'Unknown',
      description: 'API connection status not tested yet.'
    }
  } else if (apiConnected.value) {
    return {
      class: 'status-online',
      text: 'Online',
      description: 'API is responding correctly.'
    }
  } else {
    return {
      class: 'status-offline',
      text: 'Offline',
      description: 'API is not available. Using mock data.'
    }
  }
})

const dbStatus = computed(() => {
  if (!backendStatus.value) {
    return {
      class: 'status-unknown',
      text: 'Unknown',
      description: 'Database status not tested yet.'
    }
  }

  if (backendStatus.value.database) {
    const stats = backendStatus.value.stats || {}
    return {
      class: 'status-online',
      text: 'Connected',
      description: `MongoDB connected. Words: ${stats.totalWords ?? 'N/A'}, Categories: ${stats.categories ?? 'N/A'}, Favorites: ${stats.favoriteWords ?? 'N/A'}.`
    }
  }

  return {
    class: 'status-offline',
    text: 'Disconnected',
    description: 'Cannot connect to MongoDB database.'
  }
})

const performanceStatus = computed(() => {
  if (!performanceResults.value) {
    return {
      class: 'status-unknown',
      text: 'Not Tested',
      description: 'Performance metrics not available.'
    }
  }
  
  const avgTime = (performanceResults.value.searchTime + performanceResults.value.filterTime) / 2
  if (avgTime < 10) {
    return {
      class: 'status-online',
      text: 'Excellent',
      description: 'System is performing very well.'
    }
  } else if (avgTime < 50) {
    return {
      class: 'status-warning',
      text: 'Good',
      description: 'System performance is acceptable.'
    }
  } else {
    return {
      class: 'status-offline',
      text: 'Slow',
      description: 'System may need optimization.'
    }
  }
})

async function testApiConnection() {
  testing.value = true
  try {
    const response = await api.get('/test', { timeout: 5000 })
    backendStatus.value = response.data
    apiConnected.value = !!(response.data.api && response.data.database)
    toast.success('API and database connection successful!')
  } catch (error) {
    backendStatus.value = null
    apiConnected.value = false
    toast.error('API or database is not available')
  } finally {
    testing.value = false
  }
}

async function runPerformanceTest() {
  performanceTesting.value = true
  
  try {
    // Test search performance
    const searchStart = performance.now()
    wordsStore.searchWords('test')
    const searchEnd = performance.now()
    
    // Test filter performance
    const filterStart = performance.now()
    wordsStore.searchWords('', { category: 'Food', sortBy: 'english' })
    const filterEnd = performance.now()
    
    performanceResults.value = {
      searchTime: Math.round(searchEnd - searchStart),
      filterTime: Math.round(filterEnd - filterStart)
    }
    
    toast.success('Performance test completed!')
  } catch (error) {
    toast.error('Performance test failed')
  } finally {
    performanceTesting.value = false
  }
}

function showSuccessToast() {
  toast.success('This is a success message!')
}

function showErrorToast() {
  toast.error('This is an error message!')
}

function showWarningToast() {
  toast.warning('This is a warning message!')
}

function showInfoToast() {
  toast.info('This is an info message!')
}

onMounted(() => {
  // Load words statistics and auto-test API connection on page load
  if (!wordsStore.words.length) {
    wordsStore.fetchWords()
  }
  testApiConnection()
})
</script>

<style scoped>
.test-page {
  min-height: calc(100vh - 4rem);
  padding: 2rem 0;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.page-description {
  font-size: 1.125rem;
  color: var(--text-secondary);
}

.test-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.test-card {
  background-color: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 0;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.status-indicator {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-online {
  background-color: var(--green-100);
  color: var(--green-700);
}

.status-offline {
  background-color: var(--red-100);
  color: var(--red-700);
}

.status-warning {
  background-color: var(--yellow-100);
  color: var(--yellow-700);
}

.status-unknown {
  background-color: var(--gray-100);
  color: var(--gray-700);
}

.card-content {
  padding: 1.5rem;
}

.status-description {
  color: var(--text-secondary);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.test-actions {
  margin-bottom: 1rem;
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-primary);
}

.stat-item:last-child {
  border-bottom: none;
}

.stat-label {
  color: var(--text-secondary);
  font-weight: 500;
}

.stat-value {
  color: var(--text-primary);
  font-weight: 600;
}

.shortcuts-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.shortcut-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

kbd {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-secondary);
  border-radius: 0.25rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-family: monospace;
  color: var(--text-primary);
}

.toast-test-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.performance-results {
  margin-top: 1rem;
  padding: 1rem;
  background-color: var(--bg-secondary);
  border-radius: 0.375rem;
}

.result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.result-item:last-child {
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .test-grid {
    grid-template-columns: 1fr;
  }
  
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .toast-test-buttons {
    justify-content: center;
  }
}
</style>
