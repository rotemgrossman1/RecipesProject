const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./User')

async function signup(email, username, password, first_name, last_name) {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error('Email already in use');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const userInstance = await User.create({ email, username, password: hashedPassword, first_name, last_name });
  const user = userInstance.toJSON();
  const { password: _, ...cleanUser } = user;
  
  const token = jwt.sign(
    { userId: cleanUser.id, email: cleanUser.email },
    process.env.JWT_SECRET || 'your_fallback_secret',
    { expiresIn: '24h' }
  );
  return { ...cleanUser, token };
}
async function login(email, password) {
  try {
    const user = await User.findOne({ where: { email } });
    if (user && await bcrypt.compare(password, user.password)) {//by default bcrypt runs 10 rounds of hashing, which is a good balance between security and performance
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

module.exports = { login, signup };