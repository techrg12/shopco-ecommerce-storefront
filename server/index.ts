import userRouter from "./src/routes/Users";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db";

const express = require("express");
const app = express();

dotenv.config();
connectDB();

//port
const portNumber = 5000;

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes
app.use("/users", userRouter)

app.listen(5000,() => {
    console.log(`server connected successfully on ${portNumber}`)
})