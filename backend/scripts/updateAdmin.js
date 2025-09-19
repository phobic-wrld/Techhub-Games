import dotenv from "dotenv";
import mongoose from "mongoose";
import { updateAdminPassword } from "../controllers/authController.js"; // ✅ fixed path

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

updateAdminPassword("1234567").then(() => process.exit());
