import validator from "validator";
import bcrypt from "bcrypt";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

const createtoken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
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

    const exists = await userModel.findOne({ email });
    if (exists) {
      res.json({ success: false, message: "User already exists" });
    }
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
    //hashing user password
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
    const { about, exp, details } = req.body;
    const image = req.file;
        console.log("Update request received:");

    let parsedDetails;
    try {
      parsedDetails = details
        ? JSON.parse(details)
        : { contact: "", address: "" };
    } catch {
      parsedDetails = { contact: "", address: "" };
    }

    const images = [image].filter((item) => item !== undefined);
    let imageUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );
    const updateData = {
      about,
      exp,
      details: parsedDetails,
    };
if (imageUrl.length > 0 && imageUrl[0]) updateData.image = imageUrl[0];
    console.log(updateData);

    const user = await userModel
      .findByIdAndUpdate(
        userId,
        { $set: updateData },
        { new: true, runValidators: true }
      )
      .select("-password");

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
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
