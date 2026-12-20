const jwt = require("jsonwebtoken");

const generateToken = (user) => {
  const secret = process.env.JWT_SECRET || process.env.JWT_KEY;

  if (!secret) {
    throw new Error("JWT secret is missing in environment variables");
  }

  return jwt.sign(
    { id: user._id, email: user.email },
    secret,
    { expiresIn: "1d" }
  );
};

module.exports = { generateToken };