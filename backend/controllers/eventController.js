import Event from "../models/Event.js";

// Create event (employee/admin only)
export const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, price, totalTickets } = req.body;

    const baseUrl = `${req.protocol}://${req.get("host")}`;

    const event = await Event.create({
      title,
      description,
      date,
      time,
      location,
      price,
      totalTickets,
      ticketsRemaining: totalTickets,
      createdBy: req.user._id,
      image: req.file ? `${baseUrl}/uploads/${req.file.filename}` : null, // ✅ absolute path
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all events (public)
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single event
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update event (employee/admin only)
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // Only creator or admin can update
    if (String(event.createdBy) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Apply updates
    event.title = req.body.title || event.title;
    event.description = req.body.description || event.description;
    event.date = req.body.date || event.date;
    event.time = req.body.time || event.time;
    event.location = req.body.location || event.location;
    event.price = req.body.price || event.price;
    event.totalTickets = req.body.totalTickets || event.totalTickets;
    event.ticketsRemaining = req.body.totalTickets
      ? req.body.totalTickets
      : event.ticketsRemaining;

    // ✅ Update image if new one is uploaded
    if (req.file) {
      event.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    await event.save();
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete event (employee/admin only)
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (String(event.createdBy) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    await event.deleteOne();
    res.json({ message: "Event removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
