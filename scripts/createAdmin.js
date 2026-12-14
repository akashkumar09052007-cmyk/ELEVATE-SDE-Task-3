require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Admin = require("../models/Admin");

const createAdmin = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const username = "demoAdmin";
        const password = "Admin@123";

        const existingAdmin = await Admin.findOne({ username });

        if (existingAdmin) {
            console.log("Demo admin already exists!");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await Admin.create({
            username,
            password: hashedPassword
        });

        console.log("Demo Admin Created Successfully!");
        console.log("Username:", username);
        console.log("Password:", password);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();