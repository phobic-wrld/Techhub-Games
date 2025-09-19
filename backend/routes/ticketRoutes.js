import express from "express";
import Ticket from "../models/Ticket.js";
import Event from "../models/Event.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { initiateSTKPush } from "../controllers/paymentController.js";
import { getTickets } from "../controllers/ticketController.js";

const router = express.Router();

/**
 * @route   POST /api/tickets/:eventId
 * @desc    Purchase tickets for an event (triggers M-Pesa STK Push)
 * @access  Private (User)
 */
router.post("/:eventId", protect, async (req, res) => {
  try {
    const { quantity, phone } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Quantity must be greater than 0" });
    }

    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.availableTickets < quantity) {
      return res.status(400).json({ message: "Not enough tickets available" });
    }

    const total = event.price * quantity;

    // create ticket with pending status
    const ticket = await Ticket.create({
      event: event._id,
      user: req.user._id,
      phone,
      quantity,
      priceAtPurchase: event.price,
      total,
      paymentStatus: "pending",
    });

    // ✅ Trigger M-Pesa STK push here
    const mpesaResponse = await initiateSTKPush(phone, total, ticket._id);

    res.status(201).json({
      message: "Ticket reserved, waiting for payment confirmation",
      ticket,
      mpesaResponse,
    });
  } catch (error) {
    console.error("❌ Ticket purchase error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * @route   GET /api/tickets
 * @desc    Get all tickets (Admin + Employee)
 * @access  Private
 */
router.get("/", protect, authorize("employee", "admin"), getTickets);

export default router;
