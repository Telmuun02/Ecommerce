import express from "express";
import { loginUser, registerUser, adminLogin } from "../controllers/userController.js";

// login route үүдийг нь зааж өгөх хэсэг

const userRouter = express.Router();

// User login route

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/admin-login", adminLogin);

export default userRouter;