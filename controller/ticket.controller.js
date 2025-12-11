import Ticket from "../model/ticket.model.js"
import Event from "../model/event.model.js";

export async function createTicket(req, res, next) {
  try {
    const eventId = req.params.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.json({
        success: false,
        message: "Event does not exist"
      })
    }

    const data = req.body;

    const now = new Date();
    const eventTime = new Date(event.time);

    if (now > eventTime) {
      return res.json({
        success: false,
        message: "Event already ended"
      })
    }

    if (event.ticketAvailable < 1) {
      return res.json({
        success: false,
        message: "Tickets sold out!"
      })
    }

    const ticket = await Ticket.create({
      event: event._id,
      buyer: req.user_id,
      name: data.name
    })

    await event.updateOne({
      $inc: {
        ticketAvailable: -1
      }
    })

    res.json({
      success: true,
      message: "Ticket bought",
      data: ticket
    })

  } catch (error) {
    next(error)
  }
}


export async function deleteTicket(req, res, next) {
  try {
    const user = req.user;
    const ticketid = req.params.id;

    const ticket = await Ticket.findById(ticketid).populate("event");

    const organizer = ticket.event.organizer;
    const ticketBuyer = ticket.buyer;

    if (!ticket) {
      return res.json({
        success: false,
        message: "Ticket does not exist"
      })
    }

    if (user._id.toString() == organizer || user.id == ticketBuyer.toString()) {
      await ticket.deleteOne();
      await Event.findByIdAndUpdate(ticket.event._id, {
      $inc: {
        ticketAvailable: 1
      }
    })
      return res.json({
        success: true,
        message: "Ticket deleted successfully"
      })

      
    } else {
      res.status(403).json({
        success: false,
        message: "Unauthorized"
      })
    }

  } catch (error) {
    next(error)
  }
}






