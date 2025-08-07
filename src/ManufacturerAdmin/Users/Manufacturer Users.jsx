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

  const handleView = (user) => {
    alert(`Viewing details for ${user.name}`);
  };

  const handleEdit = (user) => {
    alert(`Editing user: ${user.name}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* <h2 className="text-2xl font-semibold mb-4">Manufacturer Users</h2> */}

      {users.length === 0 ? (
        <p className="text-gray-500">No manufacturer users found.</p>
      ) : (
         <div className="hidden md:block bg-white shadow rounded-lg overflow-x-auto mt-4">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-bgcolor text-black">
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
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">{user.id}</td>
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">{user.phone}</td>
                  <td className="py-3 px-4">{user.role}</td>
                  <td className="py-3 px-4">{user.address}</td>
                  <td className="p-3">
                                    <div className="flex justify-center gap-2">
                                      <button onClick={() => handleView(user)} className="text-gray-600 border p-2 rounded cursor-pointer hover:text-yellow-600 hover:bg-blue-50">
                                        <FaEye />
                                      </button>
                                      <button onClick={() => handleEditClick(user)} className="text-gray-600 border p-2 rounded cursor-pointer hover:text-yellow-600 hover:bg-yellow-50">
                                        <FaEdit />
                                      </button>
                                      <button onClick={() => handleDelete(user.id)} className="text-gray-600 border p-2 rounded cursor-pointer hover:text-yellow-600 hover:bg-red-50">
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
    </div>
  );
};

export default ManufacturerUsers;

