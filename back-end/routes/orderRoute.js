import express from "express";
import { placeOrder, listOrders } from "../controllers/orderController.js";
import authUser from "../middleware/auth.js";

const orderRouter = express.Router();

orderRouter.post("/place", authUser, placeOrder);
orderRouter.get("/list", authUser, listOrders);

export default orderRouter;
