import mongoose from 'mongoose';

const likeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event"
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
})

const Like = mongoose.model("Like", likeSchema);

export default Like;