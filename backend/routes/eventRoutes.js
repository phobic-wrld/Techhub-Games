import express from "express";
import multer from "multer";
import path from "path";
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// ⚡ Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save in /uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique name
  },
});

const upload = multer({ storage });

// 📌 CREATE event (with image upload)
router.post(
  "/",
  protect,
  authorize("employee", "admin"),
  upload.single("image"),
  createEvent
);

// 📌 READ all events
router.get("/", getEvents);

// 📌 READ single event
router.get("/:id", getEventById);

// 📌 UPDATE event (with optional new image)
router.put(
  "/:id",
  protect,
  authorize("employee", "admin"),
  upload.single("image"),
  updateEvent
);

// 📌 DELETE event
router.delete("/:id", protect, authorize("admin"), deleteEvent);

export default router;
