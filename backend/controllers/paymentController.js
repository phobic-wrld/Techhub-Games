// import dotenv from "dotenv";
import axios from "axios";
import Ticket from "../models/Ticket.js";
import Event from "../models/Event.js";



// 🔹 Hardcoded MPESA credentials and config
const MPESA_ENV = "sandbox"; // or "production"
const MPESA_CONSUMER_KEY = "PRCcAwcY5AfONH483EzZWHS5RBYObC4LL0GkZpsjvGqqTxqi";
const MPESA_CONSUMER_SECRET = "CCSOXbbNvzMPCTWtr6QxqMNgwB92IOoQE0ESohSbWc0PGs1u51ZCoG6n80TL8EpL";
const MPESA_SHORTCODE = "174379"; 
const MPESA_PASSKEY = "bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b7aada1ed2c919";
const MPESA_CALLBACK_URL = "https://20649fd2c7aa.ngrok-free.app/api/payments/callback";

const BASE_URL =
  MPESA_ENV === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";

const basicAuth = Buffer.from(
  `${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`
).toString("base64");

// 🔹 Helper: get MPESA access token
const getAccessToken = async () => {
  const { data } = await axios.get(
    `${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${basicAuth}` }, timeout: 10000 }
  );
  return data.access_token;
};

// 🔹 Helper: generate timestamp
const timestamp = () => {
  const d = new Date();
  const pad = (n) => (n < 10 ? "0" + n : n);
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
};

// 🔹 Helper: build STK password
const buildPassword = (ts) =>
  Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${ts}`).toString("base64");

// ✅ STK Push helper
const stkPush = async ({ amount, phone, accountReference, transactionDesc }) => {
  const ts = timestamp();
  const token = await getAccessToken();

  const formattedPhone = phone.startsWith("254") ? phone : phone.replace(/^0/, "254");

  const payload = {
    BusinessShortCode: MPESA_SHORTCODE,
    Password: buildPassword(ts),
    Timestamp: ts,
    TransactionType: "CustomerPayBillOnline",
    Amount: amount,
    PartyA: formattedPhone,
    PartyB: MPESA_SHORTCODE,
    PhoneNumber: formattedPhone,
    CallBackURL: MPESA_CALLBACK_URL,
    AccountReference: accountReference || "TECH_EVENTS",
    TransactionDesc: transactionDesc || "Ticket purchase",
  };

  const { data } = await axios.post(
    `${BASE_URL}/mpesa/stkpush/v1/processrequest`,
    payload,
    { headers: { Authorization: `Bearer ${token}` }, timeout: 15000 }
  );

  return data;
};

// 🟢 Initiate STK Push
export const initiateSTKPush = async (req, res) => {
  try {
    let { phone, amount, eventId } = req.body;
    amount = parseInt(amount) > 0 ? parseInt(amount) : 1;

    // Normalize phone
    if (phone.startsWith("0")) phone = `254${phone.substring(1)}`;
    else if (phone.startsWith("+")) phone = phone.substring(1);

    // Reserve ticket before payment
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const ticket = await Ticket.create({
      event: event._id,
      user: req.user._id,
      phone,
      quantity: 1,
      priceAtPurchase: event.price,
      total: amount,
      paymentStatus: "pending",
    });

    // 🔗 Call STK Push
    const response = await stkPush({
      amount,
      phone,
      accountReference: `TICKET-${event._id}`,
      transactionDesc: `Payment for ${event.title}`,
    });

    // Save CheckoutRequestID
    ticket.checkoutRequestID = response.CheckoutRequestID;
    await ticket.save();

    res.json({ message: "STK Push initiated", response, ticketId: ticket._id });
  } catch (error) {
    console.error("❌ STK Push Error:", error.message);
    if (error.response) console.error(error.response.data);
    res.status(500).json({ message: "STK push failed", error: error.response?.data || error.message });
  }
};

// 🟠 Handle MPESA Callback
export const mpesaCallback = async (req, res) => {
  try {
    const { Body } = req.body;
    const stkCallback = Body?.stkCallback;
    if (!stkCallback) return res.json({ message: "No callback data received" });

    const checkoutRequestID = stkCallback.CheckoutRequestID;
    const ticket = await Ticket.findOne({ checkoutRequestID });
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    if (stkCallback.ResultCode === 0) {
      ticket.paymentStatus = "paid";

      const items = stkCallback.CallbackMetadata?.Item || [];
      ticket.mpesaReceiptNumber = items.find((i) => i.Name === "MpesaReceiptNumber")?.Value;

      const event = await Event.findById(ticket.event);
      if (event) {
        event.soldTickets += ticket.quantity;
        await event.save();
      }
    } else {
      ticket.paymentStatus = "failed";
    }

    await ticket.save();
    res.json({ message: "Callback processed successfully", ticket });
  } catch (error) {
    console.error("❌ Callback Error:", error.message);
    res.status(500).json({ message: "Callback failed", error: error.message });
  }
};
