const authModel = require("../models/authModel.js");
const models = require('../models/recipieModel');
const jwt = require("jsonwebtoken");

// async function signup(req, res, next) {
//   try {
//     const { email, password } = req.body;
//     const user = await authModel.signup(email, password);
//     res.status(201).json({ user });
//   } catch (err) {
//     next(err);
//   }
// }

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw { status: 400, message: "email or password missing" };
    }

    const user = await authModel.login(email, password);
    if (!user) {
      throw { status: 401, message: "invalid email or password" };
    }

    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "24h" });
    res.status(200).json({
      success: true,
      status: 200,
      message: "Login successful",
      user,
      token
    });
  } catch (err) {
    next(err);
  }
}
async function information(req, res, next) {
    try{
        res.status(200).json({
            success: true,
            status: 200,
            message: "User information retrieved successfully",
            user: req.user
        });
    } catch (err) {
        next(err);
    }
}
async function addPic(req, res, next) {
    try {
        const { imageUrl } = req.body;
        if (!imageUrl) {
            throw { status: 400, message: "Image URL is required" };
        }
        const updatedUser = await authModel.updateRecipie(req.user.id, imageUrl);
        res.status(200).json({
            success: true,
            status: 200,
            message: "Image added successfully",
            user: updatedUser
        });
    } catch (err) {
        next(err);
    }
}
module.exports = { login, information, addPic };