import User from "./models/User.js";
import bcrypt from "bcryptjs";

const seedUsers = async () => {
  try {
    // Admin
    const adminExists = await User.findOne({ email: "admin@admin.com" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("1234567", 10);
      await User.create({
        name: "Admin User",
        email: "admin@admin.com",
        password: hashedPassword,
        role: "admin",
      });
      console.log("✅ Admin user created");
    }

    // Employee
    const employeeExists = await User.findOne({ email: "employee@employee.com" });
    if (!employeeExists) {
      const hashedPassword = await bcrypt.hash("1234567", 10);
      await User.create({
        name: "Employee User",
        email: "employee@employee.com",
        password: hashedPassword,
        role: "employee",
      });
      console.log("✅ Employee user created");
    }
  } catch (error) {
    console.error("❌ Error seeding users:", error);
  }
};

export default seedUsers;
