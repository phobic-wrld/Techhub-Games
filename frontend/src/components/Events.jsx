import React, { useEffect, useState } from "react";
import { eventAPI } from "../services/api";

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    price: "",
    image: null,
  });
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [previewImage, setPreviewImage] = useState(null);
  const [message, setMessage] = useState("");

  // Load events
  const loadEvents = async () => {
    try {
      setLoading(true);
      const { data } = await eventAPI.getAll();
      setEvents(data);
    } catch (err) {
      console.error("❌ Failed to fetch events:", err);
      setMessage("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      const file = files[0];
      setFormData({ ...formData, image: file });
      setPreviewImage(file ? URL.createObjectURL(file) : null);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Create or update event
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date || !formData.time) {
      setMessage("Please fill in all required fields");
      return;
    }

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) data.append(key, value);
      });

      if (editingEvent) {
        await eventAPI.update(editingEvent._id, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Event updated successfully ✅");
      } else {
        await eventAPI.create(data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Event created successfully ✅");
      }

      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        location: "",
        price: "",
        image: null,
      });
      setPreviewImage(null);
      setEditingEvent(null);
      loadEvents();
    } catch (err) {
      console.error("❌ Failed to save event:", err);
      setMessage("Failed to save event. Check console for details.");
    }
  };

  // Delete event with confirmation
  const deleteEvent = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this event?");
    if (!confirmed) return;

    try {
      await eventAPI.delete(id);
      setEvents(events.filter((ev) => ev._id !== id));
      setMessage("Event deleted successfully ✅");
    } catch (err) {
      console.error("❌ Failed to delete event:", err);
      setMessage("Failed to delete event");
    }
  };

  // Edit event
  const editEvent = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
      price: event.price,
      image: null,
    });
    setPreviewImage(event.image || null);
    setMessage("");
  };

  return (
    <div className="bg-gray-900/80 p-6 rounded-xl shadow-lg border border-purple-500/20">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-6">
        📅 Event Management
      </h2>

      {message && (
        <div className="mb-4 p-2 bg-green-600 text-white rounded">{message}</div>
      )}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-gray-800/60 p-4 rounded-lg shadow-md mb-8"
      >
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 text-white border border-gray-600 focus:border-purple-400 focus:outline-none"
          required
        />
        <textarea
          name="description"
          placeholder="Event Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 text-white border border-gray-600 focus:border-purple-400 focus:outline-none"
          rows="3"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="p-2 rounded bg-gray-900 text-white border border-gray-600 focus:border-purple-400 focus:outline-none"
            required
          />
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="p-2 rounded bg-gray-900 text-white border border-gray-600 focus:border-purple-400 focus:outline-none"
            required
          />
        </div>
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 text-white border border-gray-600 focus:border-purple-400 focus:outline-none"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 text-white border border-gray-600 focus:border-purple-400 focus:outline-none"
        />
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-900 text-white border border-gray-600"
        />

        {previewImage && (
          <img
            src={previewImage}
            alt="Preview"
            className="w-32 h-20 object-cover rounded mt-2 border border-gray-600"
          />
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 py-2 rounded-lg font-semibold text-white hover:opacity-90 transition"
        >
          {editingEvent ? "Update Event" : "Create Event"}
        </button>
      </form>

      {/* Events List */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800/70 text-pink-400">
              <th className="p-3">Image</th>
              <th className="p-3">Title</th>
              <th className="p-3">Date & Time</th>
              <th className="p-3">Location</th>
              <th className="p-3">Price</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-6 text-gray-400">
                  No events created yet 🚫
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event._id} className="hover:bg-gray-800/50 text-gray-300">
                  <td className="p-3">
                    {event.image ? (
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-12 w-20 object-cover rounded"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td className="p-3">{event.title}</td>
                  <td className="p-3">
                    {new Date(event.date).toLocaleDateString()} @ {event.time}
                  </td>
                  <td className="p-3">{event.location}</td>
                  <td className="p-3">KES {event.price}</td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => editEvent(event)}
                      className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteEvent(event._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EventsPage;
