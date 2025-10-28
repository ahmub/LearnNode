import mongoose from "mongoose";

// Define the schema (structure of document)
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  age: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create and export the model
const User = mongoose.model("User", userSchema);
export default User;
