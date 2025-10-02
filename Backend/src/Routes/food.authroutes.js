const express = require("express");
const router = express.Router();
const authMiddleware = require("../Middleware/auth.middleware");
const foodController = require("../Controllers/food.controller");
const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(),

}) 

router.post("/", authMiddleware.foodpartnerMiddleware, upload.single("video"), foodController.createfood);

module.exports = router;