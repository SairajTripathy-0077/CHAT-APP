import express from "express";
import authRoutes from "./routes/auth.route.js"
import dotenv from "dotenv";
import { connectDb } from "./lib/db.js";

dotenv.config();
const app = express()
const port = process.env.PORT;

app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(port, () => {
    connectDb();
    console.log(`Example app listening on port ${port}!`);
})