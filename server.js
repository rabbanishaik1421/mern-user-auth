import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js"

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors());

mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    console.log("Database Connected")
})
.catch(err=>console.log(err))


app.use('/api/auth', authRoutes);

app.get('/', (req,res)=>{
    res.send("User auth app")
})

app.listen(3000, ()=>{
    console.log("App running on port 3000")
})