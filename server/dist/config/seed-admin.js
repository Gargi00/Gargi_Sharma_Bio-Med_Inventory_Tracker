import bcrypt from "bcryptjs";
import User from "../models/user-model.js";
const seedAdmin = async () => {
    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin";
    const existingAdmin = await User.findOne({ username: adminUsername });
    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        await User.create({
            username: adminUsername,
            password: hashedPassword
        });
        console.log("Admin user created");
    }
    else {
        console.log("Admin already exists");
    }
};
export default seedAdmin;
