import express from "express";
import { registerUser, loginUser, registerEmployee } from "../controllers/authController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Normal user registration
router.post("/register", registerUser);

// Login (all roles)
router.post("/login", loginUser);

// Employee registration (admin-only)
router.post("/register-employee", protect, authorize("admin"), registerEmployee);

export default router;
