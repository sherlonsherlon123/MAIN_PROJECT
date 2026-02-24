const express = require("express");
const { login, register, getPendingUsers, updateUserStatus, updateProfile } = require("../controllers/authController");

const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.put("/update-profile", auth, updateProfile);
router.get("/pending-users", auth, getPendingUsers);
router.put("/update-status/:id", auth, updateUserStatus);

module.exports = router;
