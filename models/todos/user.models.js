import { Timestamp } from 'bson';
import mongoose from 'mongoose';

const userSchema = new moongoose.Schema(
  {
    // username: String,
    // email: String,
    // isActive: Boolean

    // standard form by defining object =>{}
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true, //[true,"password is required"]
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
