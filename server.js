
import express from "express"
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

//call the function, so we can store users

connectDB();

//initialize the expres application

const app = express();

//thgen add middleware/routes and start server

app.use(express.json());

//register the user routes(any request -go through usereRoutes)

app.use("/api/user" ,userRoutes);

// Define PORT (from env or default to 5000)
const PORT = process.env.PORT || 5000;

app.listen(PORT , () =>{
    console.log(`Server running on port ${PORT}`);
});