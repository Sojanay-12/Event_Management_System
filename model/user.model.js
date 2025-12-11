import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3
  },
  username: {
    type: String,
    minlength: 3,
    required: true,
    unique: true
  },
  password: {
    type: String,
    minlength: 5,
    required: true
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
});

const User = mongoose.model("User", userSchema);

export default User;