const express = require("express");
const router = express.Router();
const { createNotice, getNotices, deleteNotice } = require("../controllers/noticeController");
const auth = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Define routes
router.post("/create", auth, upload.single("noticeFile"), createNotice);
router.get("/all", getNotices);
router.delete("/delete/:id", auth, deleteNotice);

module.exports = router;
