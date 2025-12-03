import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export const useUiStore = defineStore('ui', () => {
  const theme = ref('light')
  const isMobileMenuOpen = ref(false)
  const router = useRouter()

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme.value)
    localStorage.setItem('theme', theme.value)
  }

  function initializeTheme() {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      theme.value = savedTheme
    } else {
      theme.value = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function closeMobileMenu() {
    isMobileMenuOpen.value = false
  }

  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Ctrl+N - New word (only on words page)
      if (e.ctrlKey && e.key === 'n' && router.currentRoute.value.name === 'Words') {
        e.preventDefault()
        // Emit event for new word modal
        document.dispatchEvent(new CustomEvent('keyboard-new-word'))
      }
      
      // Ctrl+F - Focus search
      if (e.ctrlKey && e.key === 'f') {
        e.preventDefault()
        const searchInput = document.querySelector('[data-search-input]')
        if (searchInput) {
          searchInput.focus()
        }
      }
      
      // Escape - Close modals/menus
      if (e.key === 'Escape') {
        closeMobileMenu()
        document.dispatchEvent(new CustomEvent('keyboard-escape'))
      }
    })
  }

  return {
    theme,
    isMobileMenuOpen,
    toggleTheme,
    initializeTheme,
    toggleMobileMenu,
    closeMobileMenu,
    setupKeyboardShortcuts
  }
})
