const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

// Generate JWT Token & Store in Cookie
const generateToken = (res, userId) => {
  const token = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );

  // Save token in cookie
  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return token;
};

// ==========================================
// @desc Register User
// @route POST /auth/register
// @access Public
// ==========================================
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Check existing user
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (user) {
      // Generate Token
      const token = generateToken(res, user._id);

      return res.status(201).json({
        success: true,
        message: "Registration successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid user data",
      });
    }
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================================
// @desc Login User
// @route POST /auth/login
// @access Public
// ==========================================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    // Check password
    if (user && (await bcrypt.compare(password, user.password))) {
      // Generate Token
      const token = generateToken(res, user._id);

      return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    } else {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================================
// @desc Logout User
// @route POST /auth/logout
// @access Private
// ==========================================
const logoutUser = async (req, res) => {
  try {
    res.cookie("jwt", "", {
      httpOnly: true,
      expires: new Date(0),
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
};

 
//  const firebaseLogin = async (req, res) => {
//  const { token } = req.body;

//   try {
//     // ✅ Verify Firebase token
//     const decoded = await admin.auth().verifyIdToken(token);

//     const { email, name, uid } = decoded;

//     if (!email) {
//       return res.status(400).json({ error: "Invalid Firebase token" });
//     }

//     // 🔍 Check if user already exists in DB
//     let user = await User.findOne({ email });

//     if (!user) {
//       // 🔧 If not, create one
//       user = await User.create({
//         name,
//         email,
//         password: "", // leave empty for Firebase
//       });
//     }

//     generateToken(res, user._id);
//     return res.status(200).json({
//       message: "Login successful",
//       name: user.name,
//       email: user.email,
//     });
//   } catch (err) {
//     console.error("Firebase login error:", err);
//     return res.status(401).json({ error: "Invalid or expired Firebase token" });
//   }
// };


// // controllers/authController.js
// const checkAuth = async (req, res) => {
//   const token = req.cookies.jwt;
//   if (!token) return res.status(401).json({ error: "Not authenticated" });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const user = await User.findById(decoded.id).select("-password");
//     if (!user) throw new Error();
//     res.json({ authenticated: true, user });
//   } catch (err) {
//     res.status(401).json({ error: "Invalid token" });
//   }
// };


