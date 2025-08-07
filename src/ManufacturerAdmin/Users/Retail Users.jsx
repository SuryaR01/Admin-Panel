import React, { useState } from "react";
import { FaEdit, FaEye, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

const initialUsers = [
  {
    id: "RU001",
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    address: "123, Main Street, City",
  },
  {
    id: "RU002",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "8765432109",
    address: "45, Elm Avenue, Town",
  },
  {
    id: "RU003",
    name: "Arun Kumar",
    email: "arun@example.com",
    phone: "9988776655",
    address: "77, MG Road, Metro City",
  },
];

const RetailUsers = () => {
  const [users, setUsers] = useState(initialUsers);

  const handleDelete = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this user?");
    if (confirm) {
      const updated = users.filter((user) => user.id !== id);
      setUsers(updated);
      toast.success("User deleted successfully");
    }
  };

  const handleEdit = (id) => {
    toast(`Edit clicked for ID: ${id}`);
    // Navigate or open modal for edit
  };

  const handleView = (id) => {
    toast(`View clicked for ID: ${id}`);
    // Navigate or show modal with user details
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md min-h-screen">
      {/* <h2 className="text-xl font-semibold mb-6 text-gray-800">Retail Users</h2> */}

      {users.length === 0 ? (
        <p className="text-gray-500">No retail users found.</p>
      ) : (
       <div className="hidden md:block bg-white shadow rounded-lg overflow-x-auto mt-4">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-bgcolor text-black">
              <tr>
                <th className="text-left px-4 py-3">User ID</th>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Phone</th>
                <th className="text-left px-4 py-3">Address</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className=" hover:bg-gray-50">
                  <td className="px-4 py-3">{user.id}</td>
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.phone}</td>
                  <td className="px-4 py-3">{user.address}</td>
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

export default RetailUsers;

