import express from "express";
import { createTicket, deleteTicket } from "../controller/ticket.controller.js";
import { AuthMiddleware } from "../middleware/auth.middleware.js";

const ticketRouter = express.Router();

ticketRouter.post("/event/:id/ticket", AuthMiddleware, createTicket);
ticketRouter.delete("/ticket/:id", AuthMiddleware, deleteTicket);

export default ticketRouter;