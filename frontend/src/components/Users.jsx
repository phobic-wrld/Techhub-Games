import React, { useEffect, useState } from "react";
import { userAPI } from "../services/api";

const UsersPage = () => {
  const [users, setUsers] = useState([]);

  // 🔄 Load users
  const loadUsers = async () => {
    try {
      const { data } = await userAPI.getAll();
      setUsers(data);
    } catch (err) {
      console.error("❌ Failed to fetch users:", err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // 🚫 Block/Unblock
  const toggleBlock = async (id, isBlocked) => {
    try {
      await userAPI.update(id, { isBlocked: !isBlocked });
      loadUsers();
    } catch (err) {
      console.error("❌ Failed to update user:", err);
    }
  };

  // 🗑 Delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await userAPI.delete(id);
      loadUsers();
    } catch (err) {
      console.error("❌ Failed to delete user:", err);
    }
  };

  return (
    <div className="bg-gray-900/80 p-6 rounded-xl shadow-lg border border-cyan-500/20">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-6">
        👥 User Management
      </h2>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-800/70 text-cyan-400">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center p-6 text-gray-400">
                No users found 🚫
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-800/50 text-gray-300">
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3 capitalize">{user.role || "user"}</td>
                <td className="p-3">
                  {user.isBlocked ? (
                    <span className="px-3 py-1 bg-red-600/70 text-white rounded-lg text-sm">
                      Blocked
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-green-600/70 text-white rounded-lg text-sm">
                      Active
                    </span>
                  )}
                </td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={() => toggleBlock(user._id, user.isBlocked)}
                    className={`px-3 py-1 rounded-lg text-white ${
                      user.isBlocked
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-yellow-500 hover:bg-yellow-600"
                    }`}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>
                  <button
                    onClick={() => deleteUser(user._id)}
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

export default UsersPage;
