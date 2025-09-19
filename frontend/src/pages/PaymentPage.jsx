import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL; // ✅ Load from frontend .env

export default function PaymentPage() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Fetch event details
  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`${API_URL}/api/events/${eventId}`);
        if (!res.ok) throw new Error("Failed to fetch event");
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        console.error(err);
        setMessage("Error loading event.");
      } finally {
        setLoading(false);
      }
    }
    if (eventId) fetchEvent();
  }, [eventId]);

  // ✅ Trigger STK Push
  const handlePayment = async () => {
    if (!phone) {
      return setMessage("Please enter your phone number.");
    }

    try {
      const res = await fetch(`${API_URL}/api/payments/stkpush`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // must be logged in
        },
        body: JSON.stringify({
          phone,
          amount: event.price,
          eventId: event._id,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage(
          "✅ STK Push sent! Check your phone to complete the payment."
        );
      } else {
        setMessage(data.message || "Ticket purchase failed.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong.");
    }
  };

  if (loading) return <p>Loading event...</p>;
  if (!event) return <p>Event not found.</p>;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#0d1117",
        color: "#fff",
      }}
    >
      <div
        style={{
          width: "400px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          padding: "20px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        }}
      >
        <h2>{event.title}</h2>
        <p>{event.description}</p>
        <p>
          <strong>Date:</strong>{" "}
          {new Date(event.date).toLocaleDateString()}
        </p>
        <p>
          <strong>Location:</strong> {event.location}
        </p>
        <p>
          <strong>Price:</strong>{" "}
          {event.price === 0 ? "Free Event 🎉" : `KES ${event.price}`}
        </p>

        {event.price > 0 ? (
          <>
            <input
              type="text"
              placeholder="Enter phone e.g. 2547XXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#1a1a1a",
                color: "#fff",
                marginBottom: "10px",
              }}
            />
            <button
              onClick={handlePayment}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "none",
                background: "#00b14f",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Pay with M-Pesa
            </button>
          </>
        ) : (
          <p style={{ color: "#0f0" }}>
            ✅ Free entry! No payment required.
          </p>
        )}

        {message && <p style={{ marginTop: "15px" }}>{message}</p>}
      </div>
    </div>
  );
}
