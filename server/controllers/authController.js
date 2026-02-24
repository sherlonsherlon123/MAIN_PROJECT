const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const activityController = require("./activityController");

// LOGIN
// REGISTER
exports.register = async (req, res) => {
  const { name, email, password, role, registerNumber, teacherId, className, phone, semester } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user with pending status
    user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      registerNumber,
      teacherId,
      className,
      phone,
      semester,
      status: "pending", // Default status
    });

    await user.save();

    res.status(201).json({ message: "Registration successful. Please wait for admin approval." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password, role } = req.body;
  console.log(`Login attempt: email=${email}, role=${role}`);

  try {
    console.log("Searching for user in DB...");
    const user = await User.findOne({ email, role });
    console.log("User find result:", user ? "Found" : "Not Found");
    if (!user) return res.status(404).json({ message: "User not found" });


    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Check approval status (Skip for admin)
    if (role !== "admin" && user.status !== "approved") {
      return res.status(403).json({
        message: user.status === "pending"
          ? "Account is pending approval. Please wait for an admin to verify your account."
          : "Your account has been rejected. Please contact support."
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      role: user.role,
      name: user.name,
      userId: user._id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// GET PENDING USERS (Admin Only)
exports.getPendingUsers = async (req, res) => {
  try {
    const pendingUsers = await User.find({ status: "pending", role: { $ne: "admin" } }).select("-password");
    res.json(pendingUsers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE USER STATUS (Approve/Reject)
exports.updateUserStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'approved' or 'rejected'

  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.status = status;
    user.approvedAt = status === "approved" ? new Date() : null;

    // In a real app, you might set approvedBy from req.user.id here

    await user.save();

    // Log activity
    if (req.user) {
      await activityController.logActivity(
        req.user.id,
        "admin",
        "Updated User Status",
        `${status.charAt(0).toUpperCase() + status.slice(1)} ${user.role}: ${user.name}`,
        "User"
      );
    }

    res.json({ message: `User ${status} successfully`, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
// UPDATE PROFILE (Self)
exports.updateProfile = async (req, res) => {
  const { assignedClasses, phone, department, className } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (assignedClasses !== undefined) user.assignedClasses = assignedClasses;
    if (phone !== undefined) user.phone = phone;

    // Support both field names for transition
    if (className !== undefined) user.className = className;
    else if (department !== undefined) user.className = department;

    await user.save();
    res.json({
      message: "Profile updated successfully",
      user: {
        assignedClasses: user.assignedClasses,
        phone: user.phone,
        className: user.className
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
