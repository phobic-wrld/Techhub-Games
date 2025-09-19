import express from "express";
import { getProfile, getUsers, deleteUser, createEmployee } from "../controllers/userController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Logged-in user profile
router.get("/profile", protect, getProfile);

// ✅ Get all users (Admin only)
router.get("/", protect, authorize("admin"), getUsers);

// ✅ Delete user (Admin only)
router.delete("/:id", protect, authorize("admin"), deleteUser);

// ✅ Admin creates employee
router.post("/employee", protect, authorize("admin"), createEmployee);

export default router;
