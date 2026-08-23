import express from "express";
import User from "../models/User.js";

const router = express.Router();

// 1. REGISTER API
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required!" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "Email is already registered!" });
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    return res
      .status(201)
      .json({ success: true, message: "Registered successfully!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// 2. LOGIN API
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and Password required!" });
    }

    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid Email or Password!" });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
