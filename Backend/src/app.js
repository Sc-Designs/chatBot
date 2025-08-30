import express from 'express';
import cors from 'cors';
import logger from 'morgan';
import connectDB from './db/Mongoose.connection.js';
import UserRouter from './routers/user.router.js';
import cookieParser from 'cookie-parser';
const app = express();

connectDB();

app.use(logger("dev"));
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,
    methods: ["GET", "POST"]
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/users', UserRouter)

export default app;