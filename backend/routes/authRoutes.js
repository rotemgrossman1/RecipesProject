const express = require("express");
const {validateSignup} = require("../middlewares/authValidation.js");
const {authenticate} = require("../middlewares/authenticate.js");
const { login , information } = require("../controllers/authController");
//const {signup } = require("../controllers/authController");
const router = express.Router();

router.post("/login", login);
router.post("/signup", validateSignup, signup);
//router.post("/signup", signup);
router.get("/profile", authenticate, information);
module.exports = router;