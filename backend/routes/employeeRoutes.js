import express from "express";
import {
  getAllEmployees,
  registerEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all routes and allow only admin
router.use(protect);
router.use(authorize("admin"));

router.get("/", getAllEmployees);           // Get all employees
router.post("/register", registerEmployee); // Register new employee
router.delete("/:id", deleteEmployee);      // Delete employee

export default router;
