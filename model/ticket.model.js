import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true
  },
  name: {
    type: String,
    required: true,
    minlength: 3
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;