// const express=require("express");

import express from "express";
import cors from "cors"
import dotenv from "dotenv";
import path from "path";

import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

// to access the environemnt variable - 
//console.log(process.env.MONGO_URI);
const app=express();
const PORT=process.env.PORT || 8182;
const __dirname=path.resolve()



//middleware 
if(process.env.NODE_ENV !== "production")
{
    app.use(
    cors({
        origin:"http://localhost:5173",
    })
)
}


app.use(express.json()); // this middleware will parse JSON bodies: req.body 
app.use(rateLimiter);

// our simple custom middleware  ,, try runnning it ----
/*app.use((req,res,next)=>{
console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
next();
});
*/


app.use("/api/notes",notesRoutes); 

if(process.env.NODE_ENV==="production")
{
    app.use(express.static(path.join(__dirname,"../frontend/dist")))

app.get("*",(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));
});
}

app.get("/",(req,res)=>{
res.status(200).send("HEHE WELCOME VAI BRADAR");
});
// app.get("/",(req,res)=>{
// res.status(200).send("Welcome to Goriber Notes");
// });

// app.get("/api/notes",(req,res)=>{
// res.status(200).send("You got 20 notes");
// });

// app.post("/api/notes",(eq,res)=>{
// res.status(201).json({message:"Note Created Successfully"});
// });

// app.put("/api/notes/:id",(eq,res)=>{
// res.status(200).json({message:"Note Updated Successfully"});
// });

// app.post("/api/notes/:id",(eq,res)=>{
// res.status(200).json({message:"Note Deleted Successfully"});
// });


// first connect to database and then start the server 
connectDB().then(()=>{
    app.listen(PORT,()=>{
    console.log("Server started on port:8182")
    });

});


// const start = async () => {
//   try {
//     await connectDB();
//     app.listen(PORT, () => console.log(`Server started on port:${PORT}`));
//   } catch (err) {
//     process.exit(1);
//   }
// };

// start();
