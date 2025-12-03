export class Word {
  constructor(data = {}) {
    this.id = data.id || null
    this.english = data.english || ''
    this.french = data.french || ''
    this.spanish = data.spanish || ''
    this.category = data.category || ''
    this.example = data.example || ''
    this.isFavorite = data.isFavorite || false
    this.createdAt = data.createdAt || new Date()
  }

  static validate(data) {
    const errors = {}
    
    if (!data.english?.trim()) {
      errors.english = 'English translation is required'
    }
    
    if (!data.french?.trim()) {
      errors.french = 'French translation is required'
    }
    
    if (!data.spanish?.trim()) {
      errors.spanish = 'Spanish translation is required'
    }
    
    if (!data.category?.trim()) {
      errors.category = 'Category is required'
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    }
  }
}
