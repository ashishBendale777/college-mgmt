import express from "express"

//create express server
const Server = express()

Server.get("/", (req, res) => {
    res.send("Hello From Server")
})

Server.get("/users",(req,res)=>{
    const users = ["Ashish","Sam","Amol"]
    res.json(users)
})
//start the server
Server.listen(5000,()=>{
    console.log("Server Started")
})
