<template>
  <div class="about-page">
    <div class="container">
      <!-- Hero Section -->
      <section class="about-hero">
        <div class="hero-content">
          <h1 class="hero-title">About Multilingual Vocabulary Manager</h1>
          <p class="hero-subtitle">
            A comprehensive tool for managing vocabulary across multiple languages
          </p>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <h2 class="section-title">Key Features</h2>
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">🌐</div>
            <h3 class="feature-title">Three-Language Support</h3>
            <p class="feature-description">
              Manage vocabulary in English, French, and Spanish with seamless translation support.
            </p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">📚</div>
            <h3 class="feature-title">Smart Categorization</h3>
            <p class="feature-description">
              Organize words into categories like Food, Travel, Technology, and more for better learning.
            </p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">⭐</div>
            <h3 class="feature-title">Favorites System</h3>
            <p class="feature-description">
              Mark important words as favorites for quick access and focused review sessions.
            </p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">🔍</div>
            <h3 class="feature-title">Advanced Search</h3>
            <p class="feature-description">
              Find words quickly with powerful search and filtering options across all languages.
            </p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">📱</div>
            <h3 class="feature-title">Responsive Design</h3>
            <p class="feature-description">
              Works perfectly on desktop, tablet, and mobile devices with adaptive layouts.
            </p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">⌨️</div>
            <h3 class="feature-title">Keyboard Shortcuts</h3>
            <p class="feature-description">
              Speed up your workflow with handy keyboard shortcuts for common actions.
            </p>
          </div>
        </div>
      </section>

      <!-- Technology Section -->
      <section class="tech-section">
        <h2 class="section-title">Built With Modern Technology</h2>
        <div class="tech-grid">
          <div class="tech-item">
            <div class="tech-logo">⚡</div>
            <h3 class="tech-name">Vue 3</h3>
            <p class="tech-description">
              Modern reactive framework with Composition API for better performance and developer experience.
            </p>
          </div>
          
          <div class="tech-item">
            <div class="tech-logo">🎨</div>
            <h3 class="tech-name">Custom CSS</h3>
            <p class="tech-description">
              Beautiful, responsive design with custom CSS variables and smooth transitions.
            </p>
          </div>
          
          <div class="tech-item">
            <div class="tech-logo">🗂️</div>
            <h3 class="tech-name">Pinia</h3>
            <p class="tech-description">
              State management for reactive data handling and seamless component communication.
            </p>
          </div>
          
          <div class="tech-item">
            <div class="tech-logo">🚀</div>
            <h3 class="tech-name">Vite</h3>
            <p class="tech-description">
              Lightning-fast build tool for optimal development experience and production builds.
            </p>
          </div>
        </div>
      </section>

      <!-- Usage Section -->
      <section class="usage-section">
        <h2 class="section-title">Perfect For</h2>
        <div class="usage-grid">
          <div class="usage-card">
            <div class="usage-icon">👨‍🏫</div>
            <h3 class="usage-title">Teachers</h3>
            <p class="usage-description">
              Create vocabulary lists for students, organize by difficulty levels, and track learning progress.
            </p>
          </div>
          
          <div class="usage-card">
            <div class="usage-icon">🎓</div>
            <h3 class="usage-title">Students</h3>
            <p class="usage-description">
              Build personal vocabulary collections, mark difficult words as favorites, and practice with examples.
            </p>
          </div>
          
          <div class="usage-card">
            <div class="usage-icon">🌍</div>
            <h3 class="usage-title">Language Enthusiasts</h3>
            <p class="usage-description">
              Explore multilingual vocabulary, discover word relationships, and expand linguistic knowledge.
            </p>
          </div>
          
          <div class="usage-card">
            <div class="usage-icon">✍️</div>
            <h3 class="usage-title">Content Creators</h3>
            <p class="usage-description">
              Curate multilingual content, organize terminology, and maintain consistent translations.
            </p>
          </div>
        </div>
      </section>

      <!-- Keyboard Shortcuts Section -->
      <section class="shortcuts-section">
        <h2 class="section-title">Keyboard Shortcuts</h2>
        <div class="shortcuts-grid">
          <div class="shortcut-group">
            <h3 class="shortcut-group-title">General</h3>
            <div class="shortcut-list">
              <div class="shortcut-item">
                <kbd>Ctrl + F</kbd>
                <span>Focus search input</span>
              </div>
              <div class="shortcut-item">
                <kbd>Escape</kbd>
                <span>Close modals and menus</span>
              </div>
            </div>
          </div>
          
          <div class="shortcut-group">
            <h3 class="shortcut-group-title">Words Page</h3>
            <div class="shortcut-list">
              <div class="shortcut-item">
                <kbd>Ctrl + N</kbd>
                <span>Add new word</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="about-footer">
        <div class="footer-content">
          <p class="footer-text">
            Built with ❤️ for language learners and educators worldwide.
          </p>
          <p class="footer-copyright">
            © 2025 Multilingual Vocabulary Manager. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup>
// No additional logic needed for this static page
</script>

<style scoped>
.about-page {
  min-height: calc(100vh - 4rem);
  padding: 2rem 0;
}

.about-hero {
  text-align: center;
  padding: 4rem 0;
  margin-bottom: 4rem;
  background: linear-gradient(135deg, var(--primary-50) 0%, var(--bg-secondary) 100%);
  border-radius: 1rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.section-title {
  font-size: 2rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 3rem;
  color: var(--text-primary);
}

.features-section,
.tech-section,
.usage-section,
.shortcuts-section {
  margin-bottom: 4rem;
}

.features-grid,
.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-item,
.tech-item {
  background-color: var(--bg-primary);
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  text-align: center;
  transition: transform 0.2s ease;
}

.feature-item:hover,
.tech-item:hover {
  transform: translateY(-4px);
}

.feature-icon,
.tech-logo {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title,
.tech-name {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.feature-description,
.tech-description {
  color: var(--text-secondary);
  line-height: 1.6;
}

.usage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.usage-card {
  background-color: var(--bg-primary);
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
  text-align: center;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.usage-card:hover {
  border-color: var(--primary-200);
  transform: translateY(-2px);
}

.usage-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.usage-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.usage-description {
  color: var(--text-secondary);
  line-height: 1.6;
  font-size: 0.875rem;
}

.shortcuts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.shortcut-group {
  background-color: var(--bg-primary);
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: var(--shadow);
}

.shortcut-group-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
  border-bottom: 2px solid var(--primary-500);
  padding-bottom: 0.5rem;
}

.shortcut-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.shortcut-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

kbd {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-secondary);
  border-radius: 0.25rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  font-family: monospace;
  color: var(--text-primary);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  min-width: 80px;
  text-align: center;
}

.about-footer {
  margin-top: 4rem;
  padding: 2rem 0;
  border-top: 1px solid var(--border-primary);
  text-align: center;
}

.footer-text {
  font-size: 1.125rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}

.footer-copyright {
  font-size: 0.875rem;
  color: var(--text-tertiary);
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
  }
  
  .features-grid,
  .tech-grid {
    grid-template-columns: 1fr;
  }
  
  .usage-grid {
    grid-template-columns: 1fr;
  }
  
  .shortcuts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
