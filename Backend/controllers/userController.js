import validator from "validator";
import bcrypt from "bcrypt";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";

const createtoken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

//Route for uselogin
const loginuser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User doesn't exists" });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      const token = createtoken(user._id);
      res.json({
        success: true,
        message: "User Logged in successfully",
        token,
      });
    } else {
      res.json({ success: false, message: "Invalid Credentials" });
    }
  } catch (error) {
    res.json({ sucess: false, message: error.message });
  }
};

//Route for userRegister
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //checking user already exists or not
    const exists = await userModel.findOne({ email });
    if (exists) {
      res.json({ success: false, message: "User already exists" });
    }
    //validating emailformat & strong password
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });
    }
    //hashing usr password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newuser = new userModel({
      name,
      email,
      password: hashedPassword,
    });
    const user = await newuser.save();

    const token = createtoken(user._id);

    res.json({ success: true, token });
  } catch (error) {
    res.json({ sucess: false, message: error.message });
  }
};

const getUserdata = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
const updatedetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    if (req.body.image !== undefined) user.image = req.body.image;
    if (req.body.about !== undefined) user.about = req.body.about;
    if (req.body.exp !== undefined) user.exp = req.body.exp;
    await user.save();
    return res.json({ success: true, user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
const deleteProfile = async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.user.id);
    res.json({ success: true, message: "Id deleted successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
const Listusers = async (req, res) => {
  try {
    const userId = req.user.id;
    const contractors = await userModel.find({}).select("-password");
    res.json({ success: true, contractors });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  loginuser,
  registerUser,
  getUserdata,
  updatedetails,
  deleteProfile,
  Listusers,
};
