



import React, { useState } from "react";
import { FaEdit, FaEye, FaTrash } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";

const initialUsers = [
  {
    id: "USR001",
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    role: "Retail",
    address: "Chennai, India",
  },
  {
    id: "USR002",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "9123456780",
    role: "Wholesale",
    address: "Bangalore, India",
  },
  {
    id: "USR003",
    name: "Arjun Patel",
    email: "arjun@example.com",
    phone: "9988776655",
    role: "Retail",
    address: "Mumbai, India",
  },
];

const RetailUsers = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [sortAZ, setSortAZ] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState("view");

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
      toast.success("User deleted");
    }
  };

  const handleView = (user) => {
    setModalType("view");
    setSelectedUser(user);
  };

  const handleEdit = (user) => {
    setModalType("edit");
    setSelectedUser(user);
  };

  const handleModalClose = () => {
    setSelectedUser(null);
  };

  const handleSave = () => {
    setUsers((prev) =>
      prev.map((u) => (u.id === selectedUser.id ? selectedUser : u))
    );
    toast.success("User updated");
    handleModalClose();
  };

  const filtered = users
    .filter((u) =>
      `${u.name} ${u.email} ${u.role}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortAZ ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );

  return (
    <div className="p-6 bg-white rounded-xl shadow min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">All Users</h2>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name, email or role..."
          className="w-full md:w-1/2 border px-4 py-2 rounded-lg focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border px-3 py-2 rounded-lg w-full md:w-[150px]"
          value={sortAZ ? "az" : "za"}
          onChange={(e) => setSortAZ(e.target.value === "az")}
        >
          <option value="az">Sort A–Z</option>
          <option value="za">Sort Z–A</option>
        </select>
      </div>

      {/* Mobile view */}
      <div className="md:hidden space-y-4">
        {filtered.length === 0 ? (
          <p className="text-gray-500">No users found.</p>
        ) : (
          filtered.map((user) => (
            <div key={user.id} className="bg-orange-50 rounded-lg p-4 shadow">
              <p><strong>ID:</strong> {user.id}</p>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Address:</strong> {user.address}</p>
              <div className="flex justify-end gap-2 mt-2">
                <button onClick={() => handleView(user)} className="text-blue-600">
                  <FaEye />
                </button>
                <button onClick={() => handleEdit(user)} className="text-yellow-600">
                  <FaEdit />
                </button>
                <button onClick={() => handleDelete(user.id)} className="text-red-600">
                  <FaTrash />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop view */}
      {filtered.length > 0 && (
        <div className="hidden md:block mt-4">
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-orange-50 text-black">
              <tr>
                <th className="text-left px-4 py-3">ID</th>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Phone</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Address</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{user.id}</td>
                  <td className="px-4 py-2">{user.name}</td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.phone}</td>
                  <td className="px-4 py-2">{user.role}</td>
                  <td className="px-4 py-2">{user.address}</td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleView(user)}
                        className="text-gray-600 border p-2 rounded hover:text-blue-600 hover:bg-blue-50"
                      >
                        <FaEye />
                      </button>
                      <button
                        onClick={() => handleEdit(user)}
                        className="text-gray-600 border p-2 rounded hover:text-yellow-600 hover:bg-yellow-50"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-gray-600 border p-2 rounded hover:text-red-600 hover:bg-red-50"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <div className="bg-white rounded-lg p-6 w-full max-w-md relative shadow-lg">
              <h2 className="text-xl font-semibold mb-4">
                {modalType === "view" ? "View User" : "Edit User"}
              </h2>
              <div className="space-y-3">
                {["name", "email", "phone", "role", "address"].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium capitalize">
                      {field}
                    </label>
                    {modalType === "view" ? (
                      <p className="text-gray-800">{selectedUser[field]}</p>
                    ) : (
                      <input
                        type="text"
                        className="w-full border px-3 py-2 rounded"
                        value={selectedUser[field]}
                        onChange={(e) =>
                          setSelectedUser({
                            ...selectedUser,
                            [field]: e.target.value,
                          })
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-4 gap-2">
                <button
                  onClick={handleModalClose}
                  className="px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Close
                </button>
                {modalType === "edit" && (
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Save
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RetailUsers;
