import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

const isLoggedInUser = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res
        .status(401)
        .json({ message: "No token, authorization denied!" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await userModel
      .findById(decoded._id)
      .select("-password -createdAt -updatedAt -__v ");

    if (!req.user) {
      return res.status(401).json({ message: "User not found!" });
    }

    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: "Invalid or expired token!" });
  }
};

export default isLoggedInUser;
