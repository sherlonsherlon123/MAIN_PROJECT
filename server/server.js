const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const path = require("path");

dotenv.config();

// Connect to Database
const connectDB = require("./config/db");
connectDB();


// ✅ CREATE APP FIRST
const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
const authRoutes = require("./routes/authRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const studentRoutes = require("./routes/studentRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/notices", require("./routes/noticeRoutes"));
app.use("/api/resources", require("./routes/resourceRoutes"));
app.use("/api/activities", require("./routes/activityRoutes"));
app.use("/api/schedule", require("./routes/scheduleRoutes"));
app.use("/api/assignments", require("./routes/assignmentRoutes"));

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// server start
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
