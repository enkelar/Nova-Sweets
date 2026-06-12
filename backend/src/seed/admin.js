const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const connectDB = require('../../db');
const { User } = require('../../models/userModel');
const Category = require('../../models/categoryModel');

dotenv.config();

async function createAdmin() {
    await connectDB();

    const categories = ['Cake', 'Waffle', 'Pastry', 'Coffee'];
    for (const name of categories) {
        const existingCategory = await Category.findOne({ name });
        if (!existingCategory) {
            await Category.create({ name });
        }
    }

    const email = admin_email ;
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
        console.log('Admin user already exists.');
        return process.exit(0);
    }

    const password = admin_password ; 
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new User({
        name: 'Nova Admin',
        email,
        password: hashedPassword,
        role: 'admin',
    });

    await admin.save();
    console.log('Admin user created successfully.');
    process.exit(0);
}

createAdmin().catch((error) => {
    console.error('Failed to create admin user:', error.message);
    process.exit(1);
});
