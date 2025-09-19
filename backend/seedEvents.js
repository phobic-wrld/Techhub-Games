// seedEvents.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Event from "./models/Event.js";

dotenv.config();

const seedEvents = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Event.deleteMany();

    const events = [
  {
    title: "Tech Expo",
    description: "Annual Nairobi Tech Expo.",
    price: 1500,
    date: "2025-09-15",
    time: "10:00 AM",
    location: "Nairobi",
    availableTickets: 200,
  },
  {
    title: "Coding Bootcamp",
    description: "Learn coding in a week!",
    price: 2000,
    date: "2025-09-25",
    time: "9:00 AM",
    location: "iHub Nairobi",
    availableTickets: 50,
  },
  {
    title: "Startup Exhibition",
    description: "Exhibition for innovative startups.",
    price: 1000,
    date: "2025-10-01",
    time: "11:00 AM",
    location: "Westlands Convention Center, Nairobi",
    availableTickets: 120,
  },
  {
    title: "AI & Machine Learning Meetup",
    description: "Networking and workshops.",
    price: 2500,
    date: "2025-10-10",
    time: "2:00 PM",
    location: "Nairobi Garage, Kilimani",
    availableTickets: 80,
  },
];


    await Event.insertMany(events);

    console.log("✅ Events seeded successfully with tickets!");
    
  } catch (error) {
    console.error("❌ Error seeding events:", error);
    process.exit(1);
  }
};

export default seedEvents;
