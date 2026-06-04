import express from "express";
import morgan from "morgan";
import authRouter from "./routes/auth.routes.js";

const app = express();
app.use(express.json);
app.use(morgan("dev"));

export default app;

// GMQrGXLBzaj7U2jN
// mongodb+srv://back-user1:GMQrGXLBzaj7U2jN@back-auth.iv8w6fv.mongodb.net/
