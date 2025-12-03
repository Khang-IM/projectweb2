<template>
  <transition name="fade">
    <div class="modal-overlay" @click="handleOverlayClick">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2 class="modal-title">Word Details</h2>
          <button @click="$emit('close')" class="close-btn">✕</button>
        </div>
        
        <div class="modal-body">
          <div class="word-header">
            <div class="word-meta">
              <span class="badge badge-primary">{{ word.category }}</span>
              <span v-if="word.isFavorite" class="favorite-indicator">
                <span class="star filled">⭐</span>
                Favorite
              </span>
            </div>
            <div class="word-date">
              Added {{ formatDate(word.createdAt) }}
            </div>
          </div>
          
          <div class="translations-section">
            <h3 class="section-title">Translations</h3>
            <div class="translations-list">
              <div class="translation-item">
                <div class="translation-header">
                  <span class="lang-flag">🇺🇸</span>
                  <span class="lang-name">English</span>
                </div>
                <div class="translation-word">{{ word.english }}</div>
              </div>
              
              <div class="translation-item">
                <div class="translation-header">
                  <span class="lang-flag">🇫🇷</span>
                  <span class="lang-name">French</span>
                </div>
                <div class="translation-word">{{ word.french }}</div>
              </div>
              
              <div class="translation-item">
                <div class="translation-header">
                  <span class="lang-flag">🇪🇸</span>
                  <span class="lang-name">Spanish</span>
                </div>
                <div class="translation-word">{{ word.spanish }}</div>
              </div>
            </div>
          </div>
          
          <div v-if="word.example" class="example-section">
            <h3 class="section-title">Example</h3>
            <div class="example-content">
              <p class="example-text">{{ word.example }}</p>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button @click="$emit('close')" class="btn btn-secondary">
            Close
          </button>
          <button @click="$emit('edit')" class="btn btn-primary">
            ✏️ Edit Word
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { formatDate } from '../../utils/helpers'

defineProps({
  word: {
    type: Object,
    required: true
  }
})

defineEmits(['close', 'edit'])

function handleOverlayClick(event) {
  if (event.target === event.currentTarget) {
    emit('close')
  }
}
</script>

<style scoped>
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 0;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background-color: var(--bg-secondary);
  color: var(--text-primary);
}

.modal-body {
  padding: 1.5rem;
  max-height: 60vh;
  overflow-y: auto;
}

.word-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-primary);
}

.word-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.favorite-indicator {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--yellow-600);
  font-size: 0.875rem;
  font-weight: 500;
}

.word-date {
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.translations-section {
  margin-bottom: 2rem;
}

.translations-list {
  display: grid;
  gap: 1rem;
}

.translation-item {
  padding: 1rem;
  background-color: var(--bg-secondary);
  border-radius: 0.5rem;
  border: 1px solid var(--border-primary);
}

.translation-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.lang-flag {
  font-size: 1.25rem;
}

.lang-name {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.translation-word {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.example-section {
  margin-bottom: 1rem;
}

.example-content {
  padding: 1rem;
  background-color: var(--bg-secondary);
  border-radius: 0.5rem;
  border-left: 4px solid var(--primary-500);
}

.example-text {
  color: var(--text-secondary);
  font-style: italic;
  line-height: 1.6;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid var(--border-primary);
  background-color: var(--bg-secondary);
}

@media (max-width: 768px) {
  .word-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .word-meta {
    flex-wrap: wrap;
  }
}
</style>
