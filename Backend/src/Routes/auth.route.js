const express = require("express");
const authController  = require("../Controllers/auth.controller");
const router = express.Router();

//user routes
router.post("/user/register", authController.registerUser);
router.post("/user/login", authController.loginUser);
router.get("/user/logout", authController.logoutUser);

//foodpartner routes
router.post("/food-partner/register", authController.registerfoodpartner);
router.post("/food-partner/login", authController.loginfoodpartner);
router.get("/food-partner/logout", authController.logoutfoodpartner);


module.exports = router;