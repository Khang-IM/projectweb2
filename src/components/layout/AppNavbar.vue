<template>
  <nav class="navbar">
    <div class="container">
      <div class="navbar-content">
        <!-- Logo -->
        <div class="navbar-brand">
          <router-link to="/" class="brand-link">
            <span class="brand-icon">🌍</span>
            <span class="brand-text">VocabManager</span>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="navbar-nav">
          <router-link
            v-for="route in routes"
            :key="route.name"
            :to="route.path"
            class="nav-link"
            :class="{ active: $route.name === route.name }"
          >
            {{ route.name }}
          </router-link>
        </div>

        <!-- Theme Toggle & Mobile Menu -->
        <div class="navbar-actions">
          <button @click="uiStore.toggleTheme()" class="theme-toggle">
            <span v-if="uiStore.theme === 'light'">🌙</span>
            <span v-else>☀️</span>
          </button>
          
          <button 
            @click="uiStore.toggleMobileMenu()" 
            class="mobile-menu-btn"
          >
            <span class="hamburger"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide">
      <div v-if="uiStore.isMobileMenuOpen" class="mobile-menu">
        <div class="mobile-menu-content">
          <router-link
            v-for="route in routes"
            :key="route.name"
            :to="route.path"
            class="mobile-nav-link"
            :class="{ active: $route.name === route.name }"
            @click="uiStore.closeMobileMenu()"
          >
            {{ route.name }}
          </router-link>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { useUiStore } from '../../stores/uiStore'

const uiStore = useUiStore()

const routes = [
  { name: 'Home', path: '/' },
  { name: 'Words', path: '/words' },
  { name: 'Test', path: '/test' },
  { name: 'About', path: '/about' }
]
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  background-color: var(--bg-primary);
  border-bottom: 1px solid var(--border-primary);
  box-shadow: var(--shadow);
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
  gap: 1.5rem;
}

.navbar-brand {
  display: flex;
  align-items: center;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 1.25rem;
}

.brand-icon {
  font-size: 1.5rem;
}

.nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  padding: 0.5rem 0;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary-600);
  border-bottom-color: var(--primary-600);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.theme-toggle {
  background: none;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.375rem;
  transition: background-color 0.2s ease;
}

.theme-toggle:hover {
  background-color: var(--bg-secondary);
}

.mobile-menu-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.375rem;
  transition: background-color 0.2s ease;
}

.mobile-menu-btn:hover {
  background-color: var(--bg-secondary);
}

.hamburger {
  display: block;
  width: 1.5rem;
  height: 2px;
  background-color: var(--text-primary);
  position: relative;
}

.hamburger::before,
.hamburger::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 2px;
  background-color: var(--text-primary);
  transition: all 0.2s ease;
}

.hamburger::before {
  top: -6px;
}

.hamburger::after {
  bottom: -6px;
}

.mobile-menu {
  background-color: var(--bg-primary);
  border-bottom: 1px solid var(--border-primary);
}

.mobile-menu-content {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  padding: 0.75rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
}

.mobile-nav-link.active {
  color: var(--primary-600);
  background-color: var(--primary-50);
}

.mobile-nav-link:hover:not(.active) {
  background-color: var(--bg-secondary);
}

@media (max-width: 768px) {
  .navbar-content {
    height: auto;
    padding: 0.75rem 0.5rem;
    flex-wrap: wrap;
    row-gap: 0.5rem;
  }

  .brand-text {
    font-size: 1.05rem;
  }

  .navbar-actions {
    gap: 0.5rem;
  }

  .navbar-nav {
    display: none;
  }
}

@media (min-width: 768px) {
  .navbar-nav {
    display: flex;
    gap: 1.75rem;
  }

  .mobile-menu-btn,
  .mobile-menu {
    display: none;
  }
}
</style>
