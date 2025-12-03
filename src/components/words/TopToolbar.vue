<template>
  <div class="top-toolbar">
    <div class="toolbar-section">
      <button @click="$emit('new-word')" class="btn btn-primary">
        <span>+</span>
        Add Word
      </button>
    </div>

    <div class="toolbar-section">
      <div class="search-box">
        <input
          v-model="searchQuery"
          @input="handleSearch"
          type="text"
          placeholder="Search words..."
          class="input search-input"
          data-search-input
        />
        <span class="search-icon">🔍</span>
      </div>
    </div>

    <div class="toolbar-section">
      <select
        v-model="selectedCategory"
        @change="handleFilter"
        class="select filter-select"
      >
        <option value="all">All Categories</option>
        <option 
          v-for="category in categories" 
          :key="category" 
          :value="category"
        >
          {{ category }}
        </option>
      </select>

      <select
        v-model="selectedSort"
        @change="handleFilter"
        class="select filter-select"
      >
        <option 
          v-for="option in sortOptions" 
          :key="option.value" 
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>

      <button
        @click="toggleFavoritesOnly"
        class="btn btn-secondary favorites-btn"
        :class="{ active: favoritesOnly }"
      >
        <span class="star" :class="{ filled: favoritesOnly }">⭐</span>
        Favorites
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWordsStore } from '../../stores/wordsStore'
import { SORT_OPTIONS } from '../../config/constants'
import { debounce } from '../../utils/helpers'

const emit = defineEmits(['new-word', 'search', 'filter'])

const wordsStore = useWordsStore()

const searchQuery = ref('')
const selectedCategory = ref('all')
const selectedSort = ref('english')
const favoritesOnly = ref(false)

const categories = computed(() => wordsStore.categories)
const sortOptions = SORT_OPTIONS

const handleSearch = debounce((event) => {
  emit('search', event.target.value)
}, 300)

function handleFilter() {
  emit('filter', {
    category: selectedCategory.value,
    sortBy: selectedSort.value,
    favoritesOnly: favoritesOnly.value
  })
}

function toggleFavoritesOnly() {
  favoritesOnly.value = !favoritesOnly.value
  handleFilter()
}
</script>

<style scoped>
.top-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  background-color: var(--bg-primary);
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  margin-bottom: 2rem;
}

.toolbar-section {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.search-box {
  position: relative;
  min-width: 250px;
}

.search-input {
  padding-right: 2.5rem;
}

.search-icon {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  pointer-events: none;
}

.filter-select {
  min-width: 120px;
}

.favorites-btn {
  transition: all 0.2s ease;
}

.favorites-btn.active {
  background-color: var(--primary-100);
  color: var(--primary-700);
  border-color: var(--primary-300);
}

@media (max-width: 768px) {
  .top-toolbar {
    flex-direction: column;
    align-items: stretch;
  }
  
  .toolbar-section {
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .search-box {
    min-width: auto;
    width: 100%;
  }
  
  .filter-select {
    flex: 1;
    min-width: 100px;
  }
}
</style>
