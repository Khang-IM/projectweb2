<template>
  <div class="home-page">
    <div class="container">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <h1 class="hero-title">
            Multilingual Vocabulary Manager
          </h1>
          <p class="hero-description">
            Organize and learn vocabulary across English, French, and Spanish. 
            Perfect for teachers, students, and language enthusiasts.
          </p>
          <div class="hero-actions">
            <router-link to="/words" class="btn btn-primary">
              Start Managing Words
            </router-link>
            <router-link to="/about" class="btn btn-secondary">
              Learn More
            </router-link>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-card">
            <div class="stat-number">{{ wordsStore.words.length }}</div>
            <div class="stat-label">Total Words</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">{{ wordsStore.categories.length }}</div>
            <div class="stat-label">Categories</div>
          </div>
          <div class="stat-card">
            <div class="stat-number">{{ wordsStore.favoriteWords.length }}</div>
            <div class="stat-label">Favorites</div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features">
        <h2 class="section-title">Key Features</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🌐</div>
            <h3 class="feature-title">Three Languages</h3>
            <p class="feature-description">
              Manage vocabulary in English, French, and Spanish with easy translation lookup.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📚</div>
            <h3 class="feature-title">Smart Categories</h3>
            <p class="feature-description">
              Organize words by categories like Food, Travel, Technology, and more.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⭐</div>
            <h3 class="feature-title">Favorites System</h3>
            <p class="feature-description">
              Mark important words as favorites for quick access and review.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔍</div>
            <h3 class="feature-title">Advanced Search</h3>
            <p class="feature-description">
              Find words quickly with powerful search and filtering options.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📱</div>
            <h3 class="feature-title">Responsive Design</h3>
            <p class="feature-description">
              Works perfectly on desktop, tablet, and mobile devices.
            </p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⌨️</div>
            <h3 class="feature-title">Keyboard Shortcuts</h3>
            <p class="feature-description">
              Speed up your workflow with handy keyboard shortcuts.
            </p>
          </div>
        </div>
      </section>

      <!-- Recent Words -->
      <section class="recent-words" v-if="recentWords.length > 0">
        <h2 class="section-title">Recently Added</h2>
        <div class="words-grid">
          <div 
            v-for="word in recentWords" 
            :key="word.id" 
            class="word-preview-card"
          >
            <div class="word-languages">
              <div class="word-lang">
                <span class="lang-label">EN</span>
                <span class="lang-word">{{ word.english }}</span>
              </div>
              <div class="word-lang">
                <span class="lang-label">FR</span>
                <span class="lang-word">{{ word.french }}</span>
              </div>
              <div class="word-lang">
                <span class="lang-label">ES</span>
                <span class="lang-word">{{ word.spanish }}</span>
              </div>
            </div>
            <div class="word-meta">
              <span class="badge badge-secondary">{{ word.category }}</span>
              <span v-if="word.isFavorite" class="star filled">⭐</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWordsStore } from '../../stores/wordsStore'

const wordsStore = useWordsStore()

const recentWords = computed(() => {
  return [...wordsStore.words]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6)
})
</script>

<style scoped>
.home-page {
  min-height: calc(100vh - 4rem);
  padding: 2rem 0;
}

.hero {
  text-align: center;
  padding: 4rem 0;
  margin-bottom: 4rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-description {
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  max-width: 600px;
  margin: 0 auto;
}

.stat-card {
  text-align: center;
  padding: 1.5rem;
  background-color: var(--bg-primary);
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--primary-600);
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.section-title {
  font-size: 2rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 3rem;
  color: var(--text-primary);
}

.features {
  margin-bottom: 4rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background-color: var(--bg-primary);
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  text-align: center;
  transition: transform 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-2px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.feature-description {
  color: var(--text-secondary);
  line-height: 1.6;
}

.recent-words {
  margin-bottom: 4rem;
}

.words-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.word-preview-card {
  background-color: var(--bg-primary);
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  transition: transform 0.2s ease;
}

.word-preview-card:hover {
  transform: translateY(-2px);
}

.word-languages {
  margin-bottom: 1rem;
}

.word-lang {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.lang-label {
  background-color: var(--primary-100);
  color: var(--primary-700);
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  min-width: 2rem;
  text-align: center;
}

.lang-word {
  font-weight: 500;
  color: var(--text-primary);
}

.word-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-description {
    font-size: 1rem;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .words-grid {
    grid-template-columns: 1fr;
  }
}
</style>
