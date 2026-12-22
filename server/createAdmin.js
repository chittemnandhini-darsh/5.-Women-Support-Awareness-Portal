
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

async function createAdmin() {
    try {
        // Check admin details
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, MONGODB_URI } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || !MONGODB_URI) {
            throw new Error('Please check your admin details and MongoDB URI in .env');
        }

        // Connect to MongoDB
        await mongoose.connect(MONGODB_URI);
        console.log('MongoDB Connected!');

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({
            email: ADMIN_EMAIL.toLowerCase()
        });

        if (existingAdmin) {
            console.log('Admin account already exists!');
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        // Create admin
        const newAdmin = new Admin({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            password: hashedPassword,
            role: 'admin'
        });

        await newAdmin.save();

        console.log('Admin account created successfully!');
        console.log('Admin Email:', ADMIN_EMAIL);

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
