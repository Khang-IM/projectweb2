<template>
  <div class="manage-words-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">Manage Words</h1>
        <p class="page-description">
          Add, edit, and organize your multilingual vocabulary
        </p>
      </div>

      <TopToolbar 
        @new-word="showWordForm = true"
        @search="handleSearch"
        @filter="handleFilter"
      />

      <div class="content-area">
        <!-- Desktop Table View -->
        <div class="hidden md:block">
          <WordTable 
            :words="filteredWords"
            :loading="wordsStore.loading"
            @edit="editWord"
            @delete="confirmDelete"
            @toggle-favorite="wordsStore.toggleFavorite"
            @view="viewWord"
          />
        </div>

        <!-- Mobile Cards View -->
        <div class="md:hidden">
          <WordCards 
            :words="filteredWords"
            :loading="wordsStore.loading"
            @edit="editWord"
            @delete="confirmDelete"
            @toggle-favorite="wordsStore.toggleFavorite"
            @view="viewWord"
          />
        </div>
      </div>
    </div>

    <!-- Word Form Modal -->
    <WordFormModal
      v-if="showWordForm"
      :word="selectedWord"
      @close="closeWordForm"
      @save="saveWord"
    />

    <!-- Word Detail Modal -->
    <WordDetailModal
      v-if="showWordDetail"
      :word="selectedWord"
      @close="showWordDetail = false"
      @edit="editFromDetail"
    />

    <!-- Delete Confirmation Modal -->
    <ConfirmDeleteModal
      v-if="showDeleteConfirm"
      :word="selectedWord"
      @close="showDeleteConfirm = false"
      @confirm="deleteWord"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useWordsStore } from '../../stores/wordsStore'
import TopToolbar from '../words/TopToolbar.vue'
import WordTable from '../words/WordTable.vue'
import WordCards from '../words/WordCards.vue'
import WordFormModal from '../modals/WordFormModal.vue'
import WordDetailModal from '../modals/WordDetailModal.vue'
import ConfirmDeleteModal from '../modals/ConfirmDeleteModal.vue'

const wordsStore = useWordsStore()

const showWordForm = ref(false)
const showWordDetail = ref(false)
const showDeleteConfirm = ref(false)
const selectedWord = ref(null)
const searchQuery = ref('')
const filters = ref({
  category: 'all',
  sortBy: 'english',
  favoritesOnly: false
})

const filteredWords = computed(() => {
  return wordsStore.searchWords(searchQuery.value, filters.value)
})

function handleSearch(query) {
  searchQuery.value = query
}

function handleFilter(newFilters) {
  filters.value = { ...filters.value, ...newFilters }
}

function editWord(word) {
  selectedWord.value = word
  showWordForm.value = true
}

function viewWord(word) {
  selectedWord.value = word
  showWordDetail.value = true
}

function confirmDelete(word) {
  selectedWord.value = word
  showDeleteConfirm.value = true
}

function editFromDetail() {
  showWordDetail.value = false
  showWordForm.value = true
}

async function saveWord(wordData) {
  try {
    if (selectedWord.value) {
      const id = selectedWord.value._id || selectedWord.value.id
      await wordsStore.updateWord(id, wordData)
    } else {
      await wordsStore.addWord(wordData)
    }
    closeWordForm()
  } catch (error) {
    console.error('Error saving word:', error)
  }
}

async function deleteWord() {
  try {
    const id = selectedWord.value._id || selectedWord.value.id
    await wordsStore.deleteWord(id)
    showDeleteConfirm.value = false
    selectedWord.value = null
  } catch (error) {
    console.error('Error deleting word:', error)
  }
}

function closeWordForm() {
  showWordForm.value = false
  selectedWord.value = null
}

onMounted(() => {
  // Load words from API when page mounts
  wordsStore.fetchWords()

  // Keyboard shortcuts
  document.addEventListener('keyboard-new-word', () => {
    showWordForm.value = true
  })
  
  document.addEventListener('keyboard-escape', () => {
    if (showWordForm.value) {
      closeWordForm()
    } else if (showWordDetail.value) {
      showWordDetail.value = false
    } else if (showDeleteConfirm.value) {
      showDeleteConfirm.value = false
    }
  })
})
</script>

<style scoped>
.manage-words-page {
  min-height: calc(100vh - 4rem);
  padding: 2rem 0;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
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

.content-area {
  margin-top: 2rem;
}
</style>
