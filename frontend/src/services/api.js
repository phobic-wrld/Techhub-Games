import axios from "axios";

// Create axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach token to all requests
API.interceptors.request.use((req) => {
  const token =
    localStorage.getItem("token") || localStorage.getItem("employeeToken");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// =================== AUTH ===================
export const authAPI = {
  login: (data) => API.post("/auth/login", data),
  register: (data) => API.post("/auth/register", data),
  adminLogin: (data) => API.post("/auth/admin/login", data),
  updateAdminPassword: (data) =>
    API.put("/auth/admin/update-password", data),
  getProfile: () => API.get("/users/profile"),
};

// =================== USERS ===================
export const userAPI = {
  getAll: () => API.get("/users"),
  remove: (id) => API.delete(`/users/${id}`),
};

// =================== EMPLOYEES ===================
export const employeeAPI = {
  getAll: () => API.get("/employee"),
  register: (data) => API.post("/employee", data),
  remove: (id) => API.delete(`/employee/${id}`),
};

// =================== EVENTS ===================
export const eventAPI = {
  getAll: () => API.get("/events"),
  create: (data) => API.post("/events", data),
  update: (id, data) => API.put(`/events/${id}`, data),
  remove: (id) => API.delete(`/events/${id}`),
};

// =================== TICKETS ===================
export const ticketAPI = {
  getAll: () => API.get("/tickets"),
  update: (id, data) => API.put(`/tickets/${id}`, data),
  remove: (id) => API.delete(`/tickets/${id}`),
};

// =================== REPORTS ===================
export const reportAPI = {
  getAll: () => API.get("/reports/sales"),
  getSales: () => API.get("/reports/sales"),
  getSalesByEvent: (eventId) => API.get(`/reports/sales/event/${eventId}`),
  exportCsv: () =>
    API.get("/reports/sales/export/csv", { responseType: "blob" }),
};

export default API;
