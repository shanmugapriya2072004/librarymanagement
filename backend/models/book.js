// backend/models/Book.js
import mongoose from 'mongoose';

const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: {
      type: String,
      enum: ['available', 'issued', 'lost'],
      default: 'available'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Book', BookSchema);
