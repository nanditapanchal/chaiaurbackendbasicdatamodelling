import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    complete: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId, // special type for createdAt
      ref: 'User', // always followed by type
    },
    subTodos: [
      // [] -> arrays
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SubTodo',
      },
    ], //Array of Sub-Todos
  },
  { timpestamps: true }
);

export const Todo = mongoose.model('Todo', todoSchema);
