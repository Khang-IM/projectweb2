<template>
  <transition name="fade">
    <div class="modal-overlay" @click="handleOverlayClick">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2 class="modal-title">
            {{ word ? 'Edit Word' : 'Add New Word' }}
          </h2>
          <button @click="$emit('close')" class="close-btn">✕</button>
        </div>
        
        <form @submit.prevent="handleSubmit" class="modal-body">
          <div class="form-section">
            <h3 class="section-title">Translations</h3>
            <div class="translations-grid">
              <div class="form-group">
                <label class="form-label">
                  🇺🇸 English *
                </label>
                <input
                  v-model="formData.english"
                  type="text"
                  class="input"
                  :class="{ error: errors.english }"
                  placeholder="Enter English word"
                  required
                />
                <span v-if="errors.english" class="error-text">
                  {{ errors.english }}
                </span>
              </div>
              
              <div class="form-group">
                <label class="form-label">
                  🇫🇷 French *
                </label>
                <input
                  v-model="formData.french"
                  type="text"
                  class="input"
                  :class="{ error: errors.french }"
                  placeholder="Enter French word"
                  required
                />
                <span v-if="errors.french" class="error-text">
                  {{ errors.french }}
                </span>
              </div>
              
              <div class="form-group">
                <label class="form-label">
                  🇪🇸 Spanish *
                </label>
                <input
                  v-model="formData.spanish"
                  type="text"
                  class="input"
                  :class="{ error: errors.spanish }"
                  placeholder="Enter Spanish word"
                  required
                />
                <span v-if="errors.spanish" class="error-text">
                  {{ errors.spanish }}
                </span>
              </div>
            </div>
          </div>
          
          <div class="form-section">
            <h3 class="section-title">Details</h3>
            <div class="details-grid">
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select
                  v-model="formData.category"
                  class="select"
                  :class="{ error: errors.category }"
                  required
                >
                  <option value="">Select a category</option>
                  <option 
                    v-for="category in categories" 
                    :key="category" 
                    :value="category"
                  >
                    {{ category }}
                  </option>
                </select>
                <span v-if="errors.category" class="error-text">
                  {{ errors.category }}
                </span>
              </div>
              
              <div class="form-group">
                <label class="form-label">Example Sentence</label>
                <textarea
                  v-model="formData.example"
                  class="textarea"
                  placeholder="Enter an example sentence (optional)"
                  rows="3"
                ></textarea>
              </div>
            </div>
          </div>
        </form>
        
        <div class="modal-footer">
          <button @click="$emit('close')" type="button" class="btn btn-secondary">
            Cancel
          </button>
          <button @click="handleSubmit" type="submit" class="btn btn-primary" :disabled="saving">
            {{ saving ? 'Saving...' : (word ? 'Update Word' : 'Add Word') }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { Word } from '../../models/Word'
import { CATEGORIES } from '../../config/constants'

const props = defineProps({
  word: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'save'])

const categories = CATEGORIES
const saving = ref(false)
const errors = ref({})

const formData = reactive({
  english: '',
  french: '',
  spanish: '',
  category: '',
  example: ''
})

// Initialize form data when word prop changes
watch(() => props.word, (newWord) => {
  if (newWord) {
    Object.assign(formData, {
      english: newWord.english || '',
      french: newWord.french || '',
      spanish: newWord.spanish || '',
      category: newWord.category || '',
      example: newWord.example || ''
    })
  } else {
    // Reset form for new word
    Object.assign(formData, {
      english: '',
      french: '',
      spanish: '',
      category: '',
      example: ''
    })
  }
  errors.value = {}
}, { immediate: true })

function handleOverlayClick(event) {
  if (event.target === event.currentTarget) {
    emit('close')
  }
}

async function handleSubmit() {
  // Validate form
  const validation = Word.validate(formData)
  if (!validation.isValid) {
    errors.value = validation.errors
    return
  }
  
  errors.value = {}
  saving.value = true
  
  try {
    await emit('save', { ...formData })
  } catch (error) {
    console.error('Error saving word:', error)
  } finally {
    saving.value = false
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

.form-section {
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-primary);
}

.translations-grid {
  display: grid;
  gap: 1rem;
}

.details-grid {
  display: grid;
  gap: 1rem;
}

.input.error,
.select.error {
  border-color: var(--red-500);
}

.error-text {
  color: var(--red-500);
  font-size: 0.75rem;
  margin-top: 0.25rem;
  display: block;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid var(--border-primary);
  background-color: var(--bg-secondary);
}

@media (min-width: 768px) {
  .translations-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .details-grid {
    grid-template-columns: 1fr 2fr;
  }
}
</style>
