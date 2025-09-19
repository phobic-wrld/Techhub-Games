import React, { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const EmployeeDashboard = () => {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ title: "", description: "", location: "", date: "", time: "", amount: "", capacity: "", image: null });
  const [editingEvent, setEditingEvent] = useState(null);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await axios.get("http://localhost:5000/api/events", { headers });
    setEvents(res.data);
  };

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(newEvent).forEach(key => formData.append(key, newEvent[key]));
    if (editingEvent) {
      await axios.put(`http://localhost:5000/api/events/${editingEvent._id}`, formData, { headers });
      setEditingEvent(null);
    } else {
      await axios.post("http://localhost:5000/api/events", formData, { headers });
    }
    setNewEvent({ title: "", description: "", location: "", date: "", time: "", amount: "", capacity: "", image: null });
    fetchEvents();
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setNewEvent({
      title: event.title,
      description: event.description,
      location: event.location,
      date: event.date,
      time: event.time,
      amount: event.amount,
      capacity: event.capacity,
      image: null
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      await axios.delete(`http://localhost:5000/api/events/${id}`, { headers });
      fetchEvents();
    }
  };

  const incomeData = events.map(e => ({ name: e.title, value: e.amount * e.capacity }));
  const COLORS = ["#FF6384", "#36A2EB", "#FFCE56", "#8AFF33", "#FF33F6"];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Employee Dashboard</h1>

      {/* Events Form */}
      <form onSubmit={handleEventSubmit} className="mb-6 p-4 bg-white rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">{editingEvent ? "Edit Event" : "Add Event"}</h2>
        <div className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="Title" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} className="p-2 border rounded" required />
          <input type="text" placeholder="Location" value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} className="p-2 border rounded" required />
          <input type="date" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} className="p-2 border rounded" required />
          <input type="time" value={newEvent.time} onChange={e => setNewEvent({ ...newEvent, time: e.target.value })} className="p-2 border rounded" required />
          <input type="number" placeholder="Amount (Ksh)" value={newEvent.amount} onChange={e => setNewEvent({ ...newEvent, amount: e.target.value })} className="p-2 border rounded" required />
          <input type="number" placeholder="Capacity" value={newEvent.capacity} onChange={e => setNewEvent({ ...newEvent, capacity: e.target.value })} className="p-2 border rounded" required />
          <input type="file" onChange={e => setNewEvent({ ...newEvent, image: e.target.files[0] })} className="col-span-2" />
        </div>
        <button type="submit" className="mt-4 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700">
          {editingEvent ? "Update Event" : "Add Event"}
        </button>
      </form>

      {/* Events List */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Events</h2>
        <div className="grid grid-cols-3 gap-4">
          {events.map(ev => (
            <div key={ev._id} className="bg-white p-4 rounded shadow">
              <img src={`http://localhost:5000/${ev.image}`} alt={ev.title} className="h-40 w-full object-cover rounded mb-2"/>
              <h3 className="font-bold">{ev.title}</h3>
              <p>{ev.description}</p>
              <p>{ev.location} - {ev.date} {ev.time}</p>
              <p>Amount: Ksh {ev.amount} | Capacity: {ev.capacity}</p>
              <div className="flex gap-2 mt-2">
                <button onClick={() => handleEdit(ev)} className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">Edit</button>
                <button onClick={() => handleDelete(ev._id)} className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Income Charts */}
      <div className="grid grid-cols-2 gap-6">
        <PieChart width={400} height={300}>
          <Pie data={incomeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
            {incomeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>

        <BarChart width={400} height={300} data={incomeData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#82ca9d" />
        </BarChart>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
