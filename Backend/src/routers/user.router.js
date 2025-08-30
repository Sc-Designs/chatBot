import express from "express";
import { userRegister, userLogin, getProfile } from "../controllers/user.controllers.js";
import { body } from "express-validator";
import isLoggedInUser from "../middlewares/isLoggedInUser.js";
const router = express.Router();

router.post(
  "/register",
  [
    body("name")
      .notEmpty()
      .isString()
      .isLength({ min: 3, max: 25 })
      .withMessage("Name between 3 to 25 charecter accepted Only."),
    body("email").isEmail().notEmpty().withMessage("Email is not register"),
    body("password")
      .notEmpty()
      .isString()
      .isLength({ min: 8, max: 25 })
      .withMessage("password 8 to 25 charecter avaliable."),
  ],
  userRegister
);
router.post(
  "/login",
  [
    body("email").isEmail().notEmpty().withMessage("Email is not register"),
    body("password")
      .notEmpty()
      .isString()
      .isLength({ min: 8, max: 25 })
      .withMessage("password 8 to 25 charecter avaliable."),
  ],
  userLogin
);

router.get("/profile", isLoggedInUser, getProfile)

export default router;
