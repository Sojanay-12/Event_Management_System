import express from "express";
import { createEvent, getEvents, getEventsliked, getUsersLiked, likeEvent, mostLikedEvent } from "../controller/event.controller.js";
import { AuthMiddleware } from "../middleware/auth.middleware.js";

const eventRouter = express.Router();

eventRouter.post("/event",AuthMiddleware, createEvent);

eventRouter.get("/events", getEvents);

eventRouter.post("/event/:id/like", AuthMiddleware, likeEvent);

eventRouter.get("/event/:id/user-liked", AuthMiddleware, getUsersLiked);

eventRouter.post("/user/liked-events", AuthMiddleware, getEventsliked);

eventRouter.get("/user/most-likedevent", mostLikedEvent);
export default eventRouter;