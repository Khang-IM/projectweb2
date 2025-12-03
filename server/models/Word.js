import mongoose from 'mongoose'

const wordSchema = new mongoose.Schema(
  {
    english: { type: String, required: true, trim: true },
    french: { type: String, required: true, trim: true },
    spanish: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    example: { type: String, default: '' },
    isFavorite: { type: Boolean, default: false }
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' }
  }
)

export default mongoose.model('Word', wordSchema)

