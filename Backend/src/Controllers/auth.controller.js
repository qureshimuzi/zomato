const mongoose = require("mongoose");
const userModel = require("../Models/usermodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const foodpartnerModel = require("../Models/foodpartner.model");

async function registerUser(req,res){
    const {fullName, email, password} = req.body;

    const isAlreadyexist = await userModel.find({
        email
    })

    if(isAlreadyexist){
        return res.status(400).json({
            messege:"User Already exist"
        })
    }

    const hashedpassword = bcrypt.hash(password, 10)

    const user = await userModel.create({
        fullName,
        email,
        password: hashedpassword
    })

    const token = jwt.sign({
        user: user._id,
    },process.env.JWT_SECRET)

    res.cookie("token", token);

    res.status(201).json({
        messege:"User added Successfully", 
        user:{
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

async function loginUser(){
    const {email, password} = req.body;

    const user = await userModel.find({
        email
    })

    if(!User){
        return res.status(400).json({
            messege:"Invalid email or Password"
        })
    }

    const isPassword = await bcrypt.compare(password, user.password);

    if(!isPassword){
        return res.status(400).json({
            messege:"Invalid email or password",
            user:{
                _id:user._id,
                email:user.email,
                fullName: user.fullName
            }
        })
    }

    const token = jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        messege:"User Loggedin Sucessfully",
        user
    })
}

function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        messege:"User logged Out Successfully"
    })
}

async function registerfoodpartner(){
    const {fullName, email, password} = req.body;

    const alreadyexist = await foodpartnermodel.find({
        email
    })

    if(alreadyexist){
        return res.status(400).json({
            messege:"Food Partner Already Exist"
        })
    }

    const hashpassword = bcrypt.hash(password, 10)

    const foodpartner = await foodpartnermodel.create({
        fullName,
        email,
        password:hashpassword
    })

    const token = jwt.sign({
        foodpartner: foodpartner._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
        messege:"Foodpartner added Successfully",
        foodpartner:{
            _id: foodpartner._id,
            email:foodpartner.email,
            fullName: foodpartner.fullName
        }
    })

}

async function loginfoodpartner(){
    const {email, password} = req.body;

    const foodpartner = await foodpartnerModel.findOne({
        email
    })

    if(!email){
        return res.status(400).json({
            messege:"Invalid Email or password"
        })
    }

    const checkpassword = bcrypt.compare(password, foodpartner.password);

    if(!checkpassword){
        return res.status(400),json({
            messege:"Invalid email or passsword"
        })
    }

    const token = jwt.sign({
        foodpartner: foodpartner._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        messege:"User Loggedin Successfully"
    })
}
 

function logoutfoodpartner(){
    res.clearCookie("token");
    res.status(200).json({
        messege:"Foodpartner Logout successfully"
    })
}

module.exports  = {
    registerUser,
    loginUser,
    logoutUser,
    registerfoodpartner,
    loginfoodpartner,
    logoutfoodpartner
}