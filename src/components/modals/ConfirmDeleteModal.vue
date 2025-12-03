<template>
  <transition name="fade">
    <div class="modal-overlay" @click="handleOverlayClick">
      <div class="modal-content delete-modal" @click.stop>
        <div class="modal-header">
          <h2 class="modal-title">Confirm Delete</h2>
          <button @click="$emit('close')" class="close-btn">✕</button>
        </div>
        
        <div class="modal-body">
          <div class="warning-icon">⚠️</div>
          <p class="warning-text">
            Are you sure you want to delete this word? This action cannot be undone.
          </p>
          
          <div class="word-preview">
            <div class="preview-translations">
              <div class="preview-item">
                <span class="lang-label">EN:</span>
                <span class="lang-word">{{ word.english }}</span>
              </div>
              <div class="preview-item">
                <span class="lang-label">FR:</span>
                <span class="lang-word">{{ word.french }}</span>
              </div>
              <div class="preview-item">
                <span class="lang-label">ES:</span>
                <span class="lang-word">{{ word.spanish }}</span>
              </div>
            </div>
            <div class="preview-meta">
              <span class="badge badge-secondary">{{ word.category }}</span>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button @click="$emit('close')" class="btn btn-secondary">
            Cancel
          </button>
          <button @click="$emit('confirm')" class="btn btn-danger" :disabled="deleting">
            {{ deleting ? 'Deleting...' : 'Delete Word' }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  word: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close', 'confirm'])

const deleting = ref(false)

function handleOverlayClick(event) {
  if (event.target === event.currentTarget) {
    emit('close')
  }
}

async function handleConfirm() {
  deleting.value = true
  try {
    await emit('confirm')
  } finally {
    deleting.value = false
  }
}
</script>

<style scoped>
.delete-modal {
  max-width: 400px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 0;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--red-600);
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
  text-align: center;
}

.warning-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.warning-text {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.word-preview {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: 0.5rem;
  padding: 1rem;
  text-align: left;
}

.preview-translations {
  margin-bottom: 1rem;
}

.preview-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.lang-label {
  font-weight: 600;
  color: var(--text-secondary);
  min-width: 2rem;
}

.lang-word {
  color: var(--text-primary);
  font-weight: 500;
}

.preview-meta {
  display: flex;
  justify-content: flex-start;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid var(--border-primary);
  background-color: var(--bg-secondary);
}
</style>
