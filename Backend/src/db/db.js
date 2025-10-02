const mongoose = require("mongoose");

function connectdb(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
            console.log("mongodb connected")
    })
    .catch((err)=>{
        console.error(err)
    })
}

module.exports = connectdb;