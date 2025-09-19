import React, { useEffect, useState } from "react";
import { userAPI, eventAPI, ticketAPI, reportAPI } from "../services/api";

const Overview = () => {
  const [stats, setStats] = useState({
    users: 0,
    events: 0,
    tickets: 0,
    reports: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const users = await userAPI.getAll();
        const events = await eventAPI.getAll();
        const tickets = await ticketAPI.getAll();
        const reports = await reportAPI.getSales();

        setStats({
          users: users.data?.length || 0,
          events: events.data?.length || 0,
          tickets: tickets.data?.length || 0,
          reports: reports.data?.length || 0,
        });
      } catch (err) {
        console.error("❌ Failed to load stats:", err);
        setError("Failed to load dashboard stats.");
      }
    };
    loadStats();
  }, []);

  const cards = [
    { title: "Users", value: stats.users, color: "from-purple-500 to-pink-500" },
    { title: "Events", value: stats.events, color: "from-cyan-400 to-purple-500" },
    { title: "Tickets", value: stats.tickets, color: "from-pink-400 to-cyan-400" },
    { title: "Reports", value: stats.reports, color: "from-red-400 to-pink-500" },
  ];

  if (error) {
    return (
      <div className="text-red-400 text-center mt-6">
        {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((stat) => (
        <div
          key={stat.title}
          className="bg-gray-900/80 border border-purple-500/30 rounded-xl p-6 shadow-lg hover:shadow-pink-500/40 transition-all"
        >
          <h3
            className={`text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}
          >
            {stat.title}
          </h3>
          <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default Overview;
