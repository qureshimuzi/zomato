const mongoose = require("mongoose");

const foodpartner = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    }, 

    password:{
        type:String,
        required:true
    }
})

const foodpartnerModel = mongoose.model("foodpartner", foodpartner);

module.exports = foodpartnerModel;