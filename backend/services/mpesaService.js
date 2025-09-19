// import axios from "axios";

// 🔹 Hardcoded MPESA credentials and config
const MPESA_ENV = "sandbox"; // or "production"
const MPESA_CONSUMER_KEY = "PRCcAwcY5AfONH483EzZWHS5RBYObC4LL0GkZpsjvGqqTxqi";
const MPESA_CONSUMER_SECRET = "CCSOXbbNvzMPCTWtr6QxqMNgwB92IOoQE0ESohSbWc0PGs1u51ZCoG6n80TL8EpL";
const MPESA_SHORTCODE = "174379"; // Till number or shortcode
const MPESA_PASSKEY = "bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b7aada1ed2c919";
const MPESA_CALLBACK_URL = "https://20649fd2c7aa.ngrok-free.app/api/payments/callback";

const BASE_URL =
  MPESA_ENV === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";

const basicAuth = Buffer.from(
  `${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`
).toString("base64");

const getAccessToken = async () => {
  const { data } = await axios.get(
    `${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${basicAuth}` }, timeout: 10000 }
  );
  return data.access_token;
};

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

const buildPassword = (ts) =>
  Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${ts}`).toString("base64");

// ✅ STK Push helper
export const stkPush = async ({ amount, phone, accountReference, transactionDesc }) => {
  const ts = timestamp();
  const token = await getAccessToken();

  const formattedPhone = phone.startsWith("254")
    ? phone
    : phone.replace(/^0/, "254");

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
