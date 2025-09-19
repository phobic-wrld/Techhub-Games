import Ticket from "../models/Ticket.js";

// ✅ Get all tickets (Admin + Employee)
export const getTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate("event", "title price date")
      .populate("user", "name email role");

    res.json(tickets);
  } catch (error) {
    console.error("Get tickets error:", error);
    res.status(500).json({ message: "Failed to fetch tickets" });
  }
};
