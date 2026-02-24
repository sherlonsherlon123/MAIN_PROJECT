const mongoose = require("mongoose");
const User = require("./models/user"); // Adjust path if needed
require("dotenv").config();

async function checkUsers() {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`✅ Connected to MongoDB Database: "${conn.connection.name}"`);

        const users = await User.find({});
        console.log(`\n📊 Total Users in 'users' collection: ${users.length}`);
        console.log("---------------------------------------------------");
        users.forEach(u => {
            console.log(`- [${u.role.toUpperCase()}] ${u.name} (${u.email}) | Status: ${u.status}`);
        });
        console.log("---------------------------------------------------");

        process.exit(0);
    } catch (error) {
        console.error("❌ Error:", error);
        process.exit(1);
    }
}

checkUsers();
