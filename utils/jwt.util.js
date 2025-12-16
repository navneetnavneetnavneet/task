const jwt = require("jsonwebtoken");

module.exports.generateAccessToken = async function (userId) {
  return await jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "1m",
  });
};

module.exports.generateRefreshToken = async function (userId) {
  return await jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "7d",
  });
};
