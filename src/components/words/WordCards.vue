<template>
  <div class="word-cards-container">
    <div v-if="loading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>Loading words...</p>
    </div>
    
    <div v-else-if="words.length === 0" class="empty-state">
      <div class="empty-icon">📚</div>
      <h3>No words found</h3>
      <p>Start by adding your first word or adjust your search filters.</p>
    </div>
    
    <div v-else class="cards-grid">
      <div v-for="word in words" :key="word._id || word.id" class="word-card">
        <div class="card-header">
          <span class="badge badge-secondary">{{ word.category }}</span>
          <button
            @click="$emit('toggle-favorite', word._id || word.id)"
            class="favorite-btn"
            :class="{ active: word.isFavorite }"
          >
            <span class="star" :class="{ filled: word.isFavorite }">⭐</span>
          </button>
        </div>
        
        <div class="card-content">
          <div class="word-translations">
            <div class="translation">
              <span class="lang-flag">🇺🇸</span>
              <span class="lang-word">{{ word.english }}</span>
            </div>
            <div class="translation">
              <span class="lang-flag">🇫🇷</span>
              <span class="lang-word">{{ word.french }}</span>
            </div>
            <div class="translation">
              <span class="lang-flag">🇪🇸</span>
              <span class="lang-word">{{ word.spanish }}</span>
            </div>
          </div>
          
          <div v-if="word.example" class="word-example">
            <p class="example-text">{{ truncateText(word.example, 80) }}</p>
          </div>
        </div>
        
        <div class="card-actions">
          <button
            @click="$emit('view', word)"
            class="btn btn-sm btn-secondary"
          >
            👁️ View
          </button>
          <button
            @click="$emit('edit', word)"
            class="btn btn-sm btn-secondary"
          >
            ✏️ Edit
          </button>
          <button
            @click="$emit('delete', word)"
            class="btn btn-sm btn-danger"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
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
.word-cards-container {
  padding: 1rem 0;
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

.cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.word-card {
  background-color: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: transform 0.2s ease;
}

.word-card:hover {
  transform: translateY(-2px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1rem 0;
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

.card-content {
  padding: 1rem;
}

.word-translations {
  margin-bottom: 1rem;
}

.translation {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.lang-flag {
  font-size: 1.25rem;
}

.lang-word {
  font-weight: 500;
  color: var(--text-primary);
  font-size: 1rem;
}

.word-example {
  padding: 0.75rem;
  background-color: var(--bg-secondary);
  border-radius: 0.375rem;
  border-left: 3px solid var(--primary-500);
}

.example-text {
  color: var(--text-secondary);
  font-style: italic;
  font-size: 0.875rem;
  line-height: 1.4;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  border-top: 1px solid var(--border-primary);
  background-color: var(--bg-secondary);
}

.card-actions .btn {
  flex: 1;
  justify-content: center;
}
</style>
