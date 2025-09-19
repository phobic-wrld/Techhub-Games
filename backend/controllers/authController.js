import React, { useState, useEffect } from "react";
import {
  Menu,
  Users,
  Calendar,
  FileText,
  Ticket,
  LogOut,
  UserPlus,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import { authAPI, employeeAPI, reportAPI } from "../services/api";

// Components
import Overview from "../components/Overview";
import UsersPage from "../components/Users";
import EventsPage from "../components/Events";
import ReportsPage from "../components/Reports";
import TicketsPage from "../components/Tickets";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({ name: "", email: "", password: "" });
  const [employeeError, setEmployeeError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch admin profile and employees
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      if (!token) return (window.location.href = "/admin/login");

      try {
        const { data: adminData } = await authAPI.getProfile();
        setAdmin(adminData);

        const { data: employeeList } = await employeeAPI.getAll();
        setEmployees(Array.isArray(employeeList) ? employeeList : []);

        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching data:", err);
        setError("Failed to fetch dashboard data. Please try again.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  };

  // Register new employee
  const handleEmployeeRegister = async (e) => {
    e.preventDefault();
    setEmployeeError("");

    try {
      const { data } = await employeeAPI.register(newEmployee);
      setEmployees([...employees, data]);
      setNewEmployee({ name: "", email: "", password: "" });
      alert("Employee registered successfully!");
    } catch (err) {
      setEmployeeError(err.response?.data?.message || "Failed to register employee.");
    }
  };

  // Delete employee
  const handleDeleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await employeeAPI.remove(id); // ensure this matches api.js
      setEmployees(employees.filter((emp) => emp._id !== id));
    } catch (err) {
      alert("Failed to delete employee.");
    }
  };

  // Download reports
  const handleDownloadReports = async () => {
    try {
      const response = await reportAPI.exportCsv();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "reports.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert("Failed to download report.");
    }
  };

  const menuItems = [
    { key: "overview", label: "Overview", icon: <Menu size={18} /> },
    { key: "users", label: "Users", icon: <Users size={18} /> },
    { key: "events", label: "Events", icon: <Calendar size={18} /> },
    { key: "reports", label: "Reports", icon: <FileText size={18} /> },
    { key: "tickets", label: "Tickets", icon: <Ticket size={18} /> },
    { key: "employees", label: "Employees", icon: <UserPlus size={18} /> },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white text-xl">
        Loading admin dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen text-red-400 text-lg">
        <p>{error}</p>
        <button
          onClick={logout}
          className="mt-4 px-4 py-2 bg-pink-600 rounded hover:bg-pink-700 transition"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -250 }}
        animate={{ x: sidebarOpen ? 0 : -250 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="fixed md:relative z-20 w-64 md:w-64 bg-black/90 backdrop-blur-md shadow-lg border-r border-purple-500/30 flex flex-col h-full"
      >
        <div className="p-4 border-b border-purple-500/20 flex justify-between items-center">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400">
            Admin Dashboard
          </h1>
          <button
            className="md:hidden text-gray-300"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={20} />
          </button>
        </div>
        {admin && <p className="text-sm text-gray-300 mt-2 px-4">{admin.name}</p>}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveSection(item.key)}
              className={`flex items-center w-full px-3 py-2 rounded-lg text-left transition-all ${
                activeSection === item.key
                  ? "bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 text-white shadow-md"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              {item.icon}
              <span className="ml-2">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-purple-500/20">
          <button
            onClick={logout}
            className="flex items-center w-full px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/20 transition-all"
          >
            <LogOut size={18} />
            <span className="ml-2">Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <main className="flex-1 p-4 md:p-6 ml-0 md:ml-64 bg-gray-900/60 backdrop-blur-lg overflow-auto transition-all">
        {activeSection === "overview" && <Overview />}
        {activeSection === "users" && <UsersPage />}
        {activeSection === "events" && <EventsPage />}
        {activeSection === "reports" && <ReportsPage onDownload={handleDownloadReports} />}
        {activeSection === "tickets" && <TicketsPage />}
        {activeSection === "employees" && (
          <div className="max-w-full md:max-w-lg mx-auto bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Register Employee</h2>
            <form onSubmit={handleEmployeeRegister} className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 placeholder-gray-300 text-white"
              />
              <input
                type="email"
                placeholder="Email"
                value={newEmployee.email}
                onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 placeholder-gray-300 text-white"
              />
              <input
                type="password"
                placeholder="Password"
                value={newEmployee.password}
                onChange={(e) => setNewEmployee({ ...newEmployee, password: e.target.value })}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 placeholder-gray-300 text-white"
              />
              <button
                type="submit"
                className="w-full py-2 rounded bg-pink-600 hover:bg-pink-700 transition"
              >
                Register
              </button>
              {employeeError && <p className="text-red-400 text-sm">{employeeError}</p>}
            </form>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">All Employees</h3>
              <ul className="space-y-2 max-h-64 overflow-auto">
                {employees.map((emp) => (
                  <li
                    key={emp._id}
                    className="p-2 bg-gray-700 rounded flex justify-between items-center"
                  >
                    <span>
                      {emp.name} ({emp.email})
                    </span>
                    <button
                      onClick={() => handleDeleteEmployee(emp._id)}
                      className="text-red-400 hover:text-red-600 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
