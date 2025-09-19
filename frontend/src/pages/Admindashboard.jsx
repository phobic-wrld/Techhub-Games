import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { authAPI, employeeAPI, reportAPI } from "../services/api";
import { Menu, X } from "lucide-react";

// Components
import Overview from "../components/Overview";
import UsersPage from "../components/Users";
import EventsPage from "../components/Events";
import ReportsPage from "../components/Reports";
import TicketsPage from "../components/Tickets";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true); // ✅ default open
  const [admin, setAdmin] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({ name: "", email: "", password: "" });
  const [employeeError, setEmployeeError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 📌 Reset sidebar on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true); // always open on desktop
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch admin profile + employees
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
    } catch (err) {
      setEmployeeError(err.response?.data?.message || "Failed to register employee.");
    }
  };

  // Delete employee
  const handleDeleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await employeeAPI.remove(id);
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
    { key: "overview", label: "Overview" },
    { key: "users", label: "Users" },
    { key: "events", label: "Events" },
    { key: "reports", label: "Reports" },
    { key: "tickets", label: "Tickets" },
    { key: "employees", label: "Employees" },
  ];

  if (loading) return <p className="text-center text-white text-xl min-h-screen">Loading...</p>;

  if (error)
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

  return (
    <div className="flex min-h-screen bg-gray-950 text-white relative">
      {/* Mobile toggle button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute top-4 left-4 z-50 p-2 rounded-md bg-gray-800 text-white lg:hidden"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar with Framer Motion animation */}
      <motion.aside
        initial={{ width: 0 }}
        animate={{ width: sidebarOpen ? 256 : 0 }} // 64 * 4 = 256px
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className={`fixed lg:static top-0 left-0 h-full bg-black/80 backdrop-blur-md shadow-lg border-r border-purple-500/30 flex flex-col z-40 overflow-hidden`}
      >
        <div className="p-4 border-b border-purple-500/20">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400">
            Admin Dashboard
          </h1>
          {admin && <p className="text-sm text-gray-300 mt-1">{admin.name}</p>}
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                setActiveSection(item.key);
                if (window.innerWidth < 1024) setSidebarOpen(false); // ✅ close only on mobile
              }}
              className={`flex items-center w-full px-3 py-2 rounded-lg text-left transition-all ${
                activeSection === item.key
                  ? "bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 text-white shadow-md"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-purple-500/20">
          <button
            onClick={logout}
            className="flex items-center w-full px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/20 transition-all"
          >
            Logout
          </button>
        </div>
      </motion.aside>

      {/* Overlay for mobile */}
      {sidebarOpen && window.innerWidth < 1024 && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 p-4 sm:p-6 bg-gray-900/60 backdrop-blur-lg overflow-auto transition-all lg:ml-64">
        {activeSection === "overview" && <Overview />}
        {activeSection === "users" && <UsersPage />}
        {activeSection === "events" && <EventsPage />}
        {activeSection === "reports" && <ReportsPage onDownload={handleDownloadReports} />}
        {activeSection === "tickets" && <TicketsPage />}
        {activeSection === "employees" && (
          <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-lg shadow-md">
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
              <ul className="space-y-2">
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
                      Delete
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
