import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'
import { useToast } from 'vue-toastification'

export const useWordsStore = defineStore('words', () => {
  const words = ref([])
  const loading = ref(false)
  const error = ref(null)
  const toast = useToast()

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
  })

  const categories = computed(() => {
    const cats = new Set(words.value.map(word => word.category))
    return Array.from(cats).sort()
  })

  const favoriteWords = computed(() => {
    return words.value.filter(word => word.isFavorite)
  })

  const wordsByCategory = computed(() => {
    const grouped = {}
    words.value.forEach(word => {
      if (!grouped[word.category]) {
        grouped[word.category] = []
      }
      grouped[word.category].push(word)
    })
    return grouped
  })

  async function fetchWords() {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.get('/words')
      words.value = response.data
    } catch (err) {
      console.warn('API not available')
      error.value = 'Failed to load words from server'
    } finally {
      loading.value = false
    }
  }

  async function addWord(wordData) {
    try {
      const response = await api.post('/words', wordData)
      const newWord = response.data
      words.value.unshift(newWord)
      toast.success('Word added successfully!')
      return newWord
    } catch (err) {
      error.value = err.message
      toast.error('Failed to add word')
      throw err
    }
  }

  async function updateWord(id, wordData) {
    try {
      const response = await api.put(`/words/${id}`, wordData)
      const updatedWord = response.data

      const index = words.value.findIndex(word => word._id === id || word.id === id)
      if (index !== -1) {
        words.value[index] = { ...words.value[index], ...updatedWord }
        toast.success('Word updated successfully!')
      }
    } catch (err) {
      error.value = err.message
      toast.error('Failed to update word')
      throw err
    }
  }

  async function deleteWord(id) {
    try {
      await api.delete(`/words/${id}`)

      const index = words.value.findIndex(word => word._id === id || word.id === id)
      if (index !== -1) {
        words.value.splice(index, 1)
        toast.success('Word deleted successfully!')
      }
    } catch (err) {
      error.value = err.message
      toast.error('Failed to delete word')
      throw err
    }
  }

  async function toggleFavorite(id) {
    try {
      const response = await api.patch(`/words/${id}/favorite`)
      const updatedWord = response.data

      const index = words.value.findIndex(word => word._id === id || word.id === id)
      if (index !== -1) {
        words.value[index] = { ...words.value[index], ...updatedWord }
        toast.success(updatedWord.isFavorite ? 'Added to favorites!' : 'Removed from favorites!')
      }
    } catch (err) {
      error.value = err.message
      toast.error('Failed to update favorite status')
      throw err
    }
  }

  function searchWords(query, filters = {}) {
    let filtered = [...words.value]

    // Text search
    if (query) {
      const searchTerm = query.toLowerCase()
      filtered = filtered.filter(word =>
        word.english.toLowerCase().includes(searchTerm) ||
        word.french.toLowerCase().includes(searchTerm) ||
        word.spanish.toLowerCase().includes(searchTerm) ||
        word.category.toLowerCase().includes(searchTerm) ||
        (word.example && word.example.toLowerCase().includes(searchTerm))
      )
    }

    // Category filter
    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(word => word.category === filters.category)
    }

    // Favorites filter
    if (filters.favoritesOnly) {
      filtered = filtered.filter(word => word.isFavorite)
    }

    // Sort
    if (filters.sortBy) {
      filtered.sort((a, b) => {
        switch (filters.sortBy) {
          case 'english':
          case 'french':
          case 'spanish':
          case 'category':
            return a[filters.sortBy].localeCompare(b[filters.sortBy])
          case 'createdAt':
            return new Date(b.createdAt) - new Date(a.createdAt)
          case 'favorite':
            return b.isFavorite - a.isFavorite
          default:
            return 0
        }
      })
    }

    return filtered
  }

  return {
    words,
    loading,
    error,
    categories,
    favoriteWords,
    wordsByCategory,
    fetchWords,
    addWord,
    updateWord,
    deleteWord,
    toggleFavorite,
    searchWords
  }
})
