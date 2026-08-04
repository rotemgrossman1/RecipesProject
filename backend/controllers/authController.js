const authModel = require("../models/authModel.js");
// const models = require('../models/recipieModel');
const jwt = require("jsonwebtoken");
const generateToken = (user) => {
  return jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET || 'your_secret_key',
    { expiresIn: '24h' }
  );
};
async function signup(req, res, next) {
  try {
    const { email, password, username, first_name, last_name } = req.body;
    
    const user = await authModel.signup(email, username, password, first_name, last_name);
    const token = generateToken(user);
    
    res.status(201).json({
      success: true,
      status: 201,
      message: 'User registered successfully',
      user,
      token,
    });
  } catch (err) {
    if (err.message === 'Email already registered') {
      return next({ status: 409, message: err.message });
    }
    next(err);
  }
}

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

    const token = generateToken(user);
    res.status(200).json({
      success: true,
      status: 200,
      message: "User logged in successfully",
      user,
      token,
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

module.exports = { login, information, signup };