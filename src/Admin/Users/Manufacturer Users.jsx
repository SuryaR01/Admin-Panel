


import React, { useState } from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const ManufacturerUsers = () => {
  const [users, setUsers] = useState([
    {
      id: "MU001",
      name: "Rajesh Mehta",
      email: "rajesh@manuco.com",
      phone: "9876543210",
      role: "Manufacturer",
      address: "Mumbai, India",
    },
    {
      id: "MU002",
      name: "Neha Patel",
      email: "neha@textilehub.com",
      phone: "9090909090",
      role: "Manufacturer",
      address: "Surat, India",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(""); // 'view' or 'edit'

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleModal = (type, user) => {
    setModalType(type);
    setSelectedUser(user);
  };

  const handleSaveEdit = () => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === selectedUser.id ? { ...selectedUser } : u
      )
    );
    setSelectedUser(null);
    setModalType("");
  };

  const filteredUsers = users
    .filter((user) =>
      `${user.name} ${user.email} ${user.role}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAsc
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  return (
    <div className="p-6 bg-white min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Manufacturer Users </h2>

      {/* Search and Sort */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by name, email or role..."
          className="border rounded px-4 py-2 w-full md:w-1/2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="border rounded px-4 py-2 w-full md:w-[150px]"
          value={sortAsc ? "asc" : "desc"}
          onChange={(e) => setSortAsc(e.target.value === "asc")}
        >
          <option value="asc">Sort A–Z</option>
          <option value="desc">Sort Z–A</option>
        </select>
      </div>

      {/* User Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left border border-gray-200">
          <thead className="bg-orange-50 text-black">
            <tr>
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Phone</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Address</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 border-t">
                  <td className="py-3 px-4">{user.id}</td>
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">{user.phone}</td>
                  <td className="py-3 px-4">{user.role}</td>
                  <td className="py-3 px-4">{user.address}</td>
                  <td className="p-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleModal("view", user)}
                        className="text-gray-700 border p-2 rounded hover:text-blue-600 hover:bg-blue-50"
                      >
                        <FaEye />
                      </button>
                      <button
                        onClick={() => handleModal("edit", user)}
                        className="text-gray-700 border p-2 rounded hover:text-yellow-600 hover:bg-yellow-50"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-gray-700 border p-2 rounded hover:text-red-600 hover:bg-red-50"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">
              {modalType === "view" ? "User Details" : "Edit User"}
            </h3>

            {modalType === "view" ? (
              <div className="space-y-2">
                <p><strong>ID:</strong> {selectedUser.id}</p>
                <p><strong>Name:</strong> {selectedUser.name}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Phone:</strong> {selectedUser.phone}</p>
                <p><strong>Role:</strong> {selectedUser.role}</p>
                <p><strong>Address:</strong> {selectedUser.address}</p>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  className="w-full border rounded px-3 py-2"
                  value={selectedUser.name}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, name: e.target.value })
                  }
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  value={selectedUser.email}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, email: e.target.value })
                  }
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  value={selectedUser.phone}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, phone: e.target.value })
                  }
                />
                <input
                  className="w-full border rounded px-3 py-2"
                  value={selectedUser.address}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, address: e.target.value })
                  }
                />
              </div>
            )}

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => {
                  setSelectedUser(null);
                  setModalType("");
                }}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Close
              </button>
              {modalType === "edit" && (
                <button
                  onClick={handleSaveEdit}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManufacturerUsers;
