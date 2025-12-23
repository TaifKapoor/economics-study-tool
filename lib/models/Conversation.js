import mongoose from 'mongoose';

const ConversationSchema = new mongoose.Schema({
  messages: [{
    role: {
      type: String,
      enum: ['user', 'assistant'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }],
  mode: {
    type: String,
    enum: ['dialogue', 'chat'],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Conversation || mongoose.model('Conversation', ConversationSchema);
