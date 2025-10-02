const foodModel = require("../Models/fooditemmodel");

async function createfood(req,res){
    console.log(req.foodpartner);

    res.send("food items create");
}
    
module.exports = {
    createfood
}