const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    const err = new Error("No token provided");
    err.status = 401;
    return next(err); // Pass error to Express error handler
  }

  const token = authHeader.replace("Bearer ", "").trim();

  try {
    const decodedUser = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedUser;
    next();
  } catch (err) {
    const authError = new Error(
      err.name === "TokenExpiredError" ? "Token expired" : "Invalid token"
    );
    authError.status = 401;
    return next(authError); // Pass error to Express error handler
  }
}

module.exports = { authenticate };