import express from "express";
import { deleteUser, followUser, getFeed, getLikedEvents, login, signUpUser } from "../controller/user.controller.js";
import { AuthMiddleware } from "../middleware/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/user", signUpUser);

userRouter.post("/user/login",AuthMiddleware, login);

userRouter.delete("/user", AuthMiddleware, deleteUser);

userRouter.get("/user/liked-events", AuthMiddleware, getLikedEvents);

userRouter.post("/user/:id/follow", AuthMiddleware, followUser);

userRouter.get("/user/following-feed", AuthMiddleware, getFeed);

export default userRouter;