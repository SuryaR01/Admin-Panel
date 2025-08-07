


import React, { useState } from "react";
import { FaEdit, FaTrash, FaEye, FaSearch, FaSortAlphaDown, FaSortAlphaUp } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";

const initialUsers = [
  { id: "USR001", name: "Karan Verma", email: "karan@example.com", phone: "9876543210", role: "Retail" },
  { id: "USR002", name: "Anjali Sharma", email: "anjali@example.com", phone: "9876543211", role: "Wholesale" },
  { id: "USR003", name: "Ravi Kumar", email: "ravi@example.com", phone: "9876543212", role: "Retail" },
];

const NewUsers = () => {
  const [users, setUsers] = useState(initialUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  const filteredUsers = users
    .filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery)
    )
    .sort((a, b) =>
      sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setIsEdit(false);
  };

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsEdit(true);
  };

  const handleUpdateUser = (updatedUser) => {
    const updatedList = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
    setUsers(updatedList);
    setSelectedUser(null);
  };

  return (
    <div className="p-4">
      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3">
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            placeholder="Search by name, email, or phone"
            className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-500" />
        </div>
        <button
          className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600"
          onClick={() => setSortAsc(!sortAsc)}
        >
          {sortAsc ? <FaSortAlphaDown /> : <FaSortAlphaUp />}
          {sortAsc ? "Sort A-Z" : "Sort Z-A"}
        </button>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white shadow rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-black">
            <tr>
              <th className="py-3 px-4">User ID</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Phone</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="py-3 px-4">{user.id}</td>
                <td className="py-3 px-4">{user.name}</td>
                <td className="py-3 px-4">{user.email}</td>
                <td className="py-3 px-4">{user.phone}</td>
                <td className="py-3 px-4">{user.role}</td>
                <td className="py-3 px-4 text-center">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => handleView(user)} className="text-gray-500 border p-1 rounded hover:cursor-pointer hover:text-blue-800">
                      <FaEye />
                    </button>
                    <button onClick={() => handleEditClick(user)} className="text-gray-500 border p-1 rounded hover:cursor-pointer hover:text-yellow-800">
                      <FaEdit />
                    </button>
                    <button onClick={() => handleDelete(user.id)} className="text-gray-500 border p-1 rounded hover:cursor-pointer hover:text-red-800">
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View */}
      <div className="md:hidden space-y-4 mt-4">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-white shadow rounded-lg p-4">
            <p><strong>User ID:</strong> {user.id}</p>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <div className="flex justify-end gap-3 mt-3">
              <button onClick={() => handleView(user)} className="text-blue-600 hover:text-blue-800"><FaEye /></button>
              <button onClick={() => handleEditClick(user)} className="text-yellow-600 hover:text-yellow-800"><FaEdit /></button>
              <button onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-800"><FaTrash /></button>
            </div>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-lg w-full max-w-md"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
            >
              <h2 className="text-lg font-bold mb-4">{isEdit ? "Edit User" : "User Details"}</h2>
              {isEdit ? (
                <EditForm
                  user={selectedUser}
                  onClose={() => setSelectedUser(null)}
                  onSave={handleUpdateUser}
                />
              ) : (
                <>
                  <p><strong>Name:</strong> {selectedUser.name}</p>
                  <p><strong>Email:</strong> {selectedUser.email}</p>
                  <p><strong>Phone:</strong> {selectedUser.phone}</p>
                  <p><strong>Role:</strong> {selectedUser.role}</p>
                  <button onClick={() => setSelectedUser(null)} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Close
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Edit form component
const EditForm = ({ user, onClose, onSave }) => {
  const [editedUser, setEditedUser] = useState({ ...user });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(editedUser);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input
          type="text"
          name="name"
          value={editedUser.name}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          type="email"
          name="email"
          value={editedUser.email}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Phone</label>
        <input
          type="text"
          name="phone"
          value={editedUser.phone}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Role</label>
        <input
          type="text"
          name="role"
          value={editedUser.role}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-500"
        />
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Save</button>
      </div>
    </form>
  );
};

export default NewUsers;
