const express=require("express");
const mongoose=require("mongoose");
const dotenv=require("dotenv");
const cors = require('cors');
const authRoutes = require('./routes/auth');
const dailydoRoutes = require('./routes/dailydoRoutes');
const todoRoutes=require("./routes/todoRoutes");

dotenv.config();
const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("MongoDB connection successful")).catch((err)=>console.log(err));

app.use("/api/auth",authRoutes);

app.use("/api/dailydo",dailydoRoutes);

app.use("/api/todo",todoRoutes);


const PORT=process.env.PORT
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));