import React, { useEffect, useState } from "react";
import { ticketAPI } from "../services/api";

const TicketsPage = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Normalize tickets safely
  const normalizeTickets = (tickets) =>
    (Array.isArray(tickets) ? tickets : []).map((ticket) => ({
      ...ticket,
      price: typeof ticket.price === "number" ? ticket.price : ticket.price?.amount ?? 0,
      user: ticket.user && typeof ticket.user === "object" ? ticket.user : { name: "Guest" },
      event: ticket.event && typeof ticket.event === "object" ? ticket.event : { title: "Unknown Event" },
      status: ticket.status ?? "pending",
    }));

  // Load tickets
  const loadTickets = async () => {
    setLoading(true);
    try {
      const { data } = await ticketAPI.getAll();
      setTickets(normalizeTickets(data));
    } catch (err) {
      console.error("❌ Failed to fetch tickets:", err);
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  // Approve ticket
  const approveTicket = async (id) => {
    try {
      await ticketAPI.update(id, { status: "approved" });
      loadTickets();
    } catch (err) {
      console.error("❌ Failed to approve ticket:", err);
    }
  };

  // Delete ticket
  const deleteTicket = async (id) => {
    if (!window.confirm("Delete this ticket?")) return;
    try {
      await ticketAPI.delete(id);
      loadTickets();
    } catch (err) {
      console.error("❌ Failed to delete ticket:", err);
    }
  };

  // Download CSV
  const downloadTickets = async () => {
    try {
      const response = await ticketAPI.exportCsv();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "tickets.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("❌ Failed to download tickets:", err);
      alert("Download failed.");
    }
  };

  if (loading)
    return <div className="text-white text-center py-10">Loading tickets...</div>;

  return (
    <div className="bg-gray-900/80 p-6 rounded-xl shadow-lg border border-pink-500/20">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 mb-4">
        🎟 Tickets Management
      </h2>
      <button
        onClick={downloadTickets}
        className="mb-4 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
      >
        Download CSV
      </button>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-800/70 text-pink-400">
            <th className="p-3">Event</th>
            <th className="p-3">User</th>
            <th className="p-3">Price</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center p-6 text-gray-400">
                No tickets booked yet 🎫
              </td>
            </tr>
          ) : (
            tickets.map((ticket) => (
              <tr
                key={ticket._id ?? Math.random()}
                className="hover:bg-gray-800/50 text-gray-300"
              >
                <td className="p-3">{ticket.event.title}</td>
                <td className="p-3">{ticket.user.name}</td>
                <td className="p-3">${ticket.price}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-lg text-sm ${
                      ticket.status === "approved"
                        ? "bg-green-600/70 text-white"
                        : "bg-yellow-600/70 text-white"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </td>
                <td className="p-3 space-x-2">
                  {ticket.status !== "approved" && (
                    <button
                      onClick={() => approveTicket(ticket._id)}
                      className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      Approve
                    </button>
                  )}
                  <button
                    onClick={() => deleteTicket(ticket._id)}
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
  );
};

export default TicketsPage;
