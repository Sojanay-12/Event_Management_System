import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRouter  from "./routes/user.routes.js";
import eventRouter from "./routes/event.routes.js";
import cookieParser from "cookie-parser";
import ticketRouter from "./routes/ticket.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";


dotenv.config();
const server = express();
server.use(express.json());
server.use(cookieParser());
server.use(userRouter);
server.use(eventRouter);
server.use(ticketRouter);
server.use(errorMiddleware);

mongoose.connect(process.env.DBURL).then(()=> {
  server.listen(3000, ()=> {
    console.log("Server listening at port 3000");
  })
})