import express from "express"
import authroutes from './routes/auth.route.js'
import dotenv from 'dotenv'
import { connectDB } from "./lib/db.js";

dotenv.config();
connectDB();
const app=express()

const port=process.env.PORT||5000;
app.use(express.json());
app.use('/api/auth',authroutes)
app.listen(5000,()=>{
  console.log(`server is running at ${port}`);
})