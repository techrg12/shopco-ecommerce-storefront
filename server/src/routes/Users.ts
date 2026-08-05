import { Router } from "express";
import { createUser, getUsers } from "../controllers/Users"

const userRouter = Router();

userRouter.post("", createUser);
userRouter.get("", getUsers);

export default userRouter