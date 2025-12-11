import Event from "../model/event.model.js";
import Like from "../model/likes.model.js";

export async function createEvent(req, res, next) {
  try {
    const body = req.body;

    //yyyy-mm-ddThh:mm:ss -> required format for date and time

    if (!body?.name?.trim() || !body?.venue || !body?.time || !body?.description) {
      return res.json({
        success: false,
        message: "All fields are required and tickets available cannot be < 0"
      })
    }

    const now = new Date();

    if (isNaN(Date.parse(body.time))) {
      return res.json({
        success: false,
        message: "Invalid time format. Time should be in the format:- YYYY-MM-DDThh:mm:ss"
      })
    }

    const eventDate = new Date(body.time)

    if (now > eventDate) {
      res.json({
        success: false,
        message: "Invalid date. Enter some future date!"
      })
    }

    if (!Number.parseInt(body.ticketAvailable) || Number.parseInt(body.ticketAvailable) < 1) {
      res.json({
        success: false,
        message: "Available ticket should be a whole number and should atleast be 1"
      })
    }

    if (!Number.parseFloat(body.ticketPrice) || Number.parseFloat(body.ticketPrice) < 1) {
      res.json({
        success: false,
        message: "Ticket Price should be valid and should atleast be 1"
      })
    }


    if (body.name.trim().length < 3) {
      return res.json({
        success: false,
        message: "name should contain atleast 3 characters"
      })
    }

    const newEvent = await Event.create({
      ...body,
      organizer: req.user.id
    })

    res.json({
      success: true,
      message: "Event created successfully",
      data: newEvent
    })
  } catch (error) {
    next(error);
  }
}



export async function getEvents(req, res, next) {
  const events = await Event.find().populate("organizer", "name");

  res.json({
    success: true,
    data: events
  })
}


export async function likeEvent(req, res) {
  try {
    const user = req.user;
    const eventId = req.params.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event does not exist"
      })
    }

    const isLiked = await Like.findOne({
      user: user._id,
      event: eventId
    })

    if(isLiked){
      const deleted = await isLiked.deleteOne();
      await event.updateOne({
        $inc: {
          likeCount: -1
        }
      })
      return res.json({
        success: true,
        message: "Event disliked"
      })
    }

    const like = await Like.create({
      user: user._id,
      event: eventId
    })

    await event.updateOne({
      $inc: {
        likeCount: 1
      }
    })

    return res.json({
      success: true,
      message: "Event liked successfully",
      data: like
    })
  } catch (error) {
    next(error);
  }
}


export async function getUsersLiked(req, res, next) {
  try {
    const user = req.user;
    const eventId = req.params.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.json({
        success: false,
        message: "Event does not exist"
      })
    }

    const likes = await Like.find({
      event: eventId
    }).populate("user", "name");

    res.json({
      success: true,
      users: likes
    })

  } catch (error) {
    next(error)
  }
}


export async function getEventsliked(req, res, next) {
  try {
    const user = req.user;

    const likes = await Like.find({
      user: user._id
    }).populate("event");


    res.json({
      success: true,
      likedEvents: likes
    })
  } catch (error) {
    next(error)
  }

}


export async function mostLikedEvent(req, res, next){
  try {
    const event = await Event.find().sort({
    likeCount: -1
  }).limit(10);

  res.json({
    success: true,
    data: event
  })
  } catch (error) {
    next(error)
  }
}