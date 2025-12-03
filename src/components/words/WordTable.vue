<template>
  <div class="word-table-container">
    <div v-if="loading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>Loading words...</p>
    </div>
    
    <div v-else-if="words.length === 0" class="empty-state">
      <div class="empty-icon">📚</div>
      <h3>No words found</h3>
      <p>Start by adding your first word or adjust your search filters.</p>
    </div>
    
    <div v-else class="table-wrapper">
      <table class="table word-table">
        <thead>
          <tr>
            <th>English</th>
            <th>French</th>
            <th>Spanish</th>
            <th>Category</th>
            <th>Example</th>
            <th>Favorite</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="word in words" :key="word._id || word.id" class="word-row">
            <td class="word-cell">
              <span class="word-text">{{ word.english }}</span>
            </td>
            <td class="word-cell">
              <span class="word-text">{{ word.french }}</span>
            </td>
            <td class="word-cell">
              <span class="word-text">{{ word.spanish }}</span>
            </td>
            <td>
              <span class="badge badge-secondary">{{ word.category }}</span>
            </td>
            <td class="example-cell">
              <span class="example-text" :title="word.example">
                {{ truncateText(word.example, 40) }}
              </span>
            </td>
            <td>
              <button
                @click="$emit('toggle-favorite', word._id || word.id)"
                class="favorite-btn"
                :class="{ active: word.isFavorite }"
              >
                <span class="star" :class="{ filled: word.isFavorite }">⭐</span>
              </button>
            </td>
            <td>
              <div class="action-buttons">
                <button
                  @click="$emit('view', word)"
                  class="btn btn-sm btn-secondary"
                  title="View Details"
                >
                  👁️
                </button>
                <button
                  @click="$emit('edit', word)"
                  class="btn btn-sm btn-secondary"
                  title="Edit Word"
                >
                  ✏️
                </button>
                <button
                  @click="$emit('delete', word)"
                  class="btn btn-sm btn-danger"
                  title="Delete Word"
                >
                  🗑️
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { truncateText } from '../../utils/helpers'

defineProps({
  words: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['edit', 'delete', 'toggle-favorite', 'view'])
</script>

<style scoped>
.word-table-container {
  background-color: var(--bg-primary);
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  overflow: hidden;
}

.loading-state,
.empty-state {
  text-align: center;
  padding: 3rem 2rem;
}

.loading-spinner {
  width: 2rem;
  height: 2rem;
  border: 2px solid var(--border-primary);
  border-top: 2px solid var(--primary-600);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: var(--text-secondary);
}

.table-wrapper {
  overflow-x: auto;
}

.word-table {
  min-width: 800px;
}

.word-row:hover {
  background-color: var(--bg-secondary);
}

.word-cell {
  font-weight: 500;
}

.word-text {
  color: var(--text-primary);
}

.example-cell {
  max-width: 200px;
}

.example-text {
  color: var(--text-secondary);
  font-style: italic;
}

.favorite-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: background-color 0.2s ease;
}

.favorite-btn:hover {
  background-color: var(--bg-secondary);
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.action-buttons .btn {
  padding: 0.25rem 0.5rem;
  min-width: auto;
}
</style>
