const userModel = require("../models/user.model");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/jwt.util");
const jwt = require("jsonwebtoken");

module.exports.registerUser = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    const isUserExist = await userModel.findOne({ email });

    if (isUserExist) {
      res
        .status(400)
        .json({ message: "User already existed with this email !" });
    }

    const user = await userModel.create({ fullName, email, password });

    res.status(201).json({ message: "User Register Successfully", user });
  } catch (error) {
    res.status(500).json({ message: "User is not created !", error });
  }
};

module.exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      res.status(401).json({ message: "Invalid email or password !" });
    }

    const isMatch = user.comparePassword(password);

    if (!isMatch) {
      res.status(401).json({ message: "Invalid email or password !" });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    res.status(200).json({
      message: "User Login Successfully",
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Interal Server Error !", error });
  }
};

module.exports.refreshToken = async (req, res, next) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      return res.status(400).json({ message: "refresh token is required !" });
    }

    const user = await userModel.findOne({ refresh_token });

    if (!user) {
      return res.status(404).json({ message: "User not found !" });
    }

    jwt.verify(
      refresh_token,
      process.env.REFRESH_TOKEN_SECRET,
      (err, decode) => {
        if (err) {
          return res.status(403).json({ message: "Invalid token !" });
        }

        const newAccessToken = generateAccessToken(decode.userId);
        res.json({ accessToken: newAccessToken });
      }
    );
  } catch (error) {
    res.status(500).json({ message: "Interal Server Error !", error });
  }
};
