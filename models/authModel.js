const bcrypt = require("bcryptjs");

const User = require('./User')

async function login(email, password) {
  try {
    const user = await User.findOne({ where: { email } });
    if (user && await bcrypt.compare(password, user.password)) {
      // Exclude password, createdAt, and updatedAt from the returned user object
      const { password: _, createdAt, updatedAt, ...cleanUser } = user;
      return cleanUser;
    }
    return null;
  } catch (error) {
    console.error("Error occurred while logging in:", error);
    return null;
  }
}

module.exports = { login };