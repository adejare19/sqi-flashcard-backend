import express from "express";
import dotenv from "dotenv"
dotenv.config()

const app = express()
const PORT = process.env.PORT || 4005

app.listen (portNumber, () =>{
    console.log('port is running on http://localhost:${PortNumber}');
    
})
app.get("/api/v1", (req, res)=>{
    res.send("Welcome to SQI Flash Card API version 1")
})