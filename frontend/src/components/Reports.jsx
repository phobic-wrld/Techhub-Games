import React, { useEffect, useState } from "react";
import { Trash2, Download, Edit2 } from "lucide-react";
import { reportAPI } from "../services/api";

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadReports = async () => {
    setLoading(true);
    try {
      const { data } = await reportAPI.getAll();
      setReports(Array.isArray(data) ? data : data.reports || []);
    } catch (err) {
      console.error("❌ Failed to fetch reports:", err);
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadReports(); }, []);

  const deleteReport = async (id) => {
    if (!window.confirm("Delete this report?")) return;
    try {
      await reportAPI.delete(id);
      loadReports();
    } catch (err) {
      alert("Failed to delete report.");
    }
  };

  const downloadReports = async () => {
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
      alert("Failed to download reports.");
    }
  };

  if (loading) return <div className="text-white text-center py-10">Loading reports...</div>;

  return (
    <div className="bg-gray-900/80 p-6 rounded-xl shadow-lg border border-cyan-500/20">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">📝 Reports</h2>
        <button onClick={downloadReports} className="flex items-center px-3 py-1 bg-cyan-600 rounded hover:bg-cyan-700">
          <Download size={16} className="mr-2"/> Download
        </button>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-800/70 text-purple-400">
            <th className="p-3">User</th>
            <th className="p-3">Report</th>
            <th className="p-3">Date</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.length === 0 ? (
            <tr><td colSpan="4" className="text-center p-6 text-gray-400">No reports found 📭</td></tr>
          ) : (
            reports.map((report) => (
              <tr key={report._id} className="hover:bg-gray-800/50 text-gray-300">
                <td className="p-3">{report.user?.name || "Anonymous"}</td>
                <td className="p-3">{report.message}</td>
                <td className="p-3">{new Date(report.createdAt).toLocaleDateString()}</td>
                <td className="p-3 flex space-x-2">
                  {/* Edit button (if you want editable reports) */}
                  <button className="px-2 py-1 bg-blue-500 rounded hover:bg-blue-600 flex items-center">
                    <Edit2 size={14} />
                  </button>
                  {/* Delete button */}
                  <button onClick={() => deleteReport(report._id)} className="px-2 py-1 bg-red-500 rounded hover:bg-red-600 flex items-center">
                    <Trash2 size={14} />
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

export default ReportsPage;
