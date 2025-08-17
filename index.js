// importing
const express = require("express")
const app = express();
const usersRoutes = require("./route/users")
const mongoose = require("mongoose")

app.use(express.json())
app.use("/api/users", usersRoutes)

mongoose.connect("mongodb://localhost/users")
.then(()=> console.log("connection to db successful"))
.catch(()=> console.log("there is an error connecting"))




const port =process.env.PORT||4000
app.listen(port, ()=>console.log(`this port is running on ${port}`))