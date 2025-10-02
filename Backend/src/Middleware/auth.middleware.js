const foodpartnermodel = require("../Models/foodpartner.model");
const jwt = require("jsonwebtoken");

async function foodpartnerMiddleware(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            messege: "Please Login First"
        })
    }

    try {
        const decoded =  jwt.verify(token, process.env.JWT_SECRET);
        const foodPartner = await foodpartnermodel.findById(decoded.id);

        req.foodPartner = foodPartner;

    } catch (error) {
        return res.status(401).json({
            messege:"Invalid Token"
        })
    }

    next();
}

module.exports = {
    foodpartnerMiddleware
}


