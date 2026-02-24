const mongoose = require("mongoose");
require("dotenv").config();

console.log("Starting DB connection test...");
console.log("URI:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000 // 5 seconds timeout
})
    .then(() => {
        console.log("✅ Connection successful!");
        process.exit(0);
    })
    .catch(err => {
        console.error("❌ Connection failed!");
        console.error(err);
        process.exit(1);
    });
