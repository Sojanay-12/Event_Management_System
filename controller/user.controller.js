import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../model/user.model.js";
import Like from "../model/likes.model.js";
import Follow from "../model/follow.model.js";
import Event from "../model/event.model.js";

export async function signUpUser(req, res, next) {
  try {
    const data = req.body;
    if (!data?.username?.trim() || !data?.password?.trim() || !data?.name?.trim()) {
      res.status(400).json({
        success: false,
        message: "All fields(username, password, name) are required"
      })
    } else {
      const hashedPassword = await bcrypt.hash(data.password.trim(), 10);

      const newUser = await User.create({
        name: data.name.trim(),
        password: hashedPassword,
        username: data.username.trim()
      });
      console.log(newUser);

      const token = jwt.sign({
        id: newUser._id
      }, process.env.SECRET);

      res.cookie("token", token).status(200).json({
        success: true,
        data: newUser
      })
      return
    }
  } catch (error) {
    next(error)
  }
}


export async function login(req, res, next) {
  try {
    const body = req.body;
    const user = req.user;
    const isCorrect = await bcrypt.compare(body.password, user.password);

    if (isCorrect) {
      res.json({
        success: true,
        message: "Login successful"
      })
      return
    }

    if (user.isDeleted) {
      await User.updateOne({
        isDeleted: false
      })
    }

    res.json({
      success: false,
      message: "login unsuccessful"
    })
  } catch (error) {
    next(error)
  }
}


export async function getLikedEvents(req, res, next) {
  try {
    const user = req.user;

    const events = await Like.find({
      user: user._id
    }).populate("event", "name");

    res.json({
      success: true,
      message: "Events retrieved successfully",
      events: events
    })
  } catch (error) {
    next(error)
  }
}


export async function followUser(req, res, next) {

  try {

    const user = req.user;

    const id = req.params.id;

    const userToFollow = await User.findById(id);
    if (!userToFollow) {
      return res.json({
        success: false,
        message: "User does not exist"
      })
    }

    const newFollower = await Follow.create({
      follower: user._id,
      following: id
    })

    res.json({
      success: true,
      message: "User followed successfully"
    })

  } catch (error) {
    next(error)
  }
}


export async function getFeed(req, res, next) {

  try {

    const user = req.user;

    const usersFollowed = await Follow.find({
      follower: user._id
    })

    const followingId = usersFollowed.map((value) => {
      return value.following
    })

    const events = await Event.find({
      organizer: {
        $in: followingId
      }
    })

    res.json({
      success: true,
      message: "Events found successfully",
      data: events
    })

  } catch (error) {
    next(error)
  }
}


export async function deleteUser(req, res, next) {
  try {

    const user = req.user;
    const id = user._id;

    const deletedUser = await User.findByIdAndUpdate(id, {
      isDeleted: true
    }, {
      new: true
    })

    await Like.updateMany({
      user: user._id
    }, {
      isDeleted: true
    })

    res.status(200).json({
      success: true,
      data: deletedUser
    })

  } catch (error) {
    next(error)
  }
}


