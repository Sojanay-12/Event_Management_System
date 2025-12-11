import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  name: {
    type: String,
    required: true,
    minlength: 3
  },
  venue: {
    type: String,
    required: true
  },
  time: {
    type: Date,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  ticketPrice: {
    type: Number,
    min: 0
  },
  ticketAvailable: {
    type: Number,
    required: true,
    min: 0
  },
  likeCount: {
    type: Number,
    min: 0
  }
});


const Event = mongoose.model("Event", eventSchema);

export default Event;