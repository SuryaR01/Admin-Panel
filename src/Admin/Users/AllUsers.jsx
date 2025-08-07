



import React, { useState } from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const sampleUsers = [
  {
    id: "USR001",
    name: "John Doe",
    email: "john@example.com",
    role: "Retail",
    phone: "9876543210",
    address: "Chennai, India",
  },
  {
    id: "USR002",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Wholesale",
    phone: "9123456780",
    address: "Bangalore, India",
  },
  {
    id: "USR003",
    name: "Arjun Patel",
    email: "arjun@example.com",
    role: "Retail",
    phone: "9988776655",
    address: "Mumbai, India",
  },
];

const AllUsers = () => {
  const [users, setUsers] = useState(sampleUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(""); // 'view' or 'edit'

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((user) => user.id !== id));
    }
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setModalType("view");
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setModalType("edit");
  };

  const handleModalClose = () => {
    setSelectedUser(null);
    setModalType("");
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setSelectedUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateUser = () => {
    setUsers((prev) =>
      prev.map((u) => (u.id === selectedUser.id ? selectedUser : u))
    );
    handleModalClose();
  };

  const filteredUsers = users
    .filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.id.toLowerCase().includes(searchTerm.toLowerCase()) 
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  return (
    <div className="p-6 bg-white min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">All Users</h2>

      {/* Search and Sort Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name, email or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="asc">Sort A-Z</option>
          <option value="desc">Sort Z-A</option>
        </select>
      </div>

      {filteredUsers.length === 0 ? (
        <p className="text-gray-500">No users available.</p>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredUsers.map((user) => (
              <div key={user.id} className="bg-gray-50 border rounded-lg p-4 shadow-sm">
                <div className="text-sm">
                  <p><strong>ID:</strong> {user.id}</p>
                  <p><strong>Name:</strong> {user.name}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone}</p>
                  <p><strong>Role:</strong> {user.role}</p>
                  <p><strong>Address:</strong> {user.address}</p>
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <button onClick={() => handleView(user)} className="text-blue-600 hover:text-blue-800">
                    <FaEye />
                  </button>
                  <button onClick={() => handleEdit(user)} className="text-yellow-600 hover:text-yellow-800">
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-800">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="overflow-x-auto mt-10 rounded-xl">
            <table className="min-w-[640px] w-full text-sm">
              <thead className="bg-bgcolor">
                <tr>
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Phone</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Address</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition">
                    <td className="py-3 px-4">{user.id}</td>
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">{user.phone}</td>
                    <td className="py-3 px-4">{user.role}</td>
                    <td className="py-3 px-4">{user.address}</td>
                    <td className="p-3">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleView(user)} className="text-gray-600 border p-2 rounded hover:text-blue-600 hover:bg-blue-50">
                          <FaEye />
                        </button>
                        <button onClick={() => handleEdit(user)} className="text-gray-600 border p-2 rounded hover:text-yellow-600 hover:bg-yellow-50">
                          <FaEdit />
                        </button>
                        <button onClick={() => handleDelete(user.id)} className="text-gray-600 border p-2 rounded hover:text-red-600 hover:bg-red-50">
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/80 bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-md shadow-lg relative">
            <button
              onClick={handleModalClose}
              className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              ×
            </button>

            <h3 className="text-xl font-semibold mb-4">
              {modalType === "view" ? "User Details" : "Edit User"}
            </h3>

            {modalType === "view" ? (
              <div className="space-y-2 text-sm">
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
                  type="text"
                  name="name"
                  value={selectedUser.name}
                  onChange={handleEditChange}
                  placeholder="Name"
                  className="w-full border border-gray-300 text-gray-500 px-3 py-2 rounded"
                />
                <input
                  type="email"
                  name="email"
                  value={selectedUser.email}
                  onChange={handleEditChange}
                  placeholder="Email"
                  className="w-full border border-gray-300 text-gray-500 px-3 py-2 rounded"
                />
                <input
                  type="text"
                  name="phone"
                  value={selectedUser.phone}
                  onChange={handleEditChange}
                  placeholder="Phone"
                  className="w-full border border-gray-300 text-gray-500 px-3 py-2 rounded"
                />
                <input
                  type="text"
                  name="role"
                  value={selectedUser.role}
                  onChange={handleEditChange}
                  placeholder="Role"
                  className="w-full border border-gray-300 text-gray-500 px-3 py-2 rounded"
                />
                <input
                  type="text"
                  name="address"
                  value={selectedUser.address}
                  onChange={handleEditChange}
                  placeholder="Address"
                  className="w-full border border-gray-300 text-gray-500 px-3 py-2 rounded"
                />

                <button
                  onClick={handleUpdateUser}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 mt-2"
                >
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllUsers;
