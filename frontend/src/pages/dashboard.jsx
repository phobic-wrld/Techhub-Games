import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Map event titles to frontend images in public/
  const imageMap = {
    "Tech Expo": "/machine.jpg",
    "Startup Exhibition": "/coding.jpg",
    "Coding Bootcamp": "/code.jpg",
    "AI & Machine Learning Meetup": "/alex.jpg",
  };

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch("http://localhost:5000/api/events");
        if (!res.ok) throw new Error("Failed to fetch events");
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading events...</p>;
  if (error)
    return <p style={{ padding: "20px", color: "red" }}>Error: {error}</p>;

  return (
    <div className="dashboard" style={{ padding: "20px" }}>
      <h1>Welcome, User 👋</h1>

      {events.length === 0 ? (
        <p>No events found</p>
      ) : (
        <div
          className="events-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {events.map((event) => (
            <div
              key={event._id}
              className="event-card"
              style={{
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                background: "rgba(255, 255, 255, 0.2)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                display: "flex",
                flexDirection: "column",
                color: "#000",
              }}
            >
              {/* Image container */}
              <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
                <img
                  src={
                    event.image
                      ? event.image // ✅ direct backend image URL
                      : imageMap[event.title] || "/placeholder.jpg"
                  }
                  alt={event.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={(e) => {
                    e.target.src = "/placeholder.jpg";
                  }}
                />
              </div>

              {/* Event details */}
              <div
                style={{
                  padding: "15px",
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: "0 0 5px",
                      textShadow: "0 1px 3px rgba(0,0,0,0.3)",
                    }}
                  >
                    {event.title}
                  </h3>
                  <p
                    style={{
                      margin: "5px 0",
                      textShadow: "0 1px 2px rgba(0,0,0,0.2)",
                    }}
                  >
                    {event.description}
                  </p>
                  <p style={{ margin: "5px 0" }}>Price: KES {event.price}</p>
                  <p style={{ margin: "5px 0" }}>
                    Date: {new Date(event.date).toLocaleDateString()}
                  </p>
                  <p style={{ margin: "5px 0" }}>Location: {event.location}</p>
                </div>

                {/* Buy Ticket button */}
                <button
                  onClick={() => navigate(`/payment/${event._id}`)}
                  style={{
                    marginTop: "10px",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    background: "#007bff",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer",
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) => (e.target.style.background = "#0056b3")}
                  onMouseOut={(e) => (e.target.style.background = "#007bff")}
                >
                  Buy Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
