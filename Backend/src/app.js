//create Server

const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const authroutes = require("./Routes/auth.route");
const foodroutes = require("./Routes/food.authroutes")

app.use(express.json());
app.use(cookieParser());


app.get("/", (req,res)=>{
    res.send("Hello Bro kese ho aap")
})

app.use("/api/auth", authroutes);
app.use("/api/food", foodroutes);



module.exports = app;