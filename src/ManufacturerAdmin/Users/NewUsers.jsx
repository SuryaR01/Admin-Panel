
import React, { useState } from "react";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { MdPersonAdd } from "react-icons/md";

const initialUsers = [
  {
    id: "USR001",
    name: "Karan Verma",
    email: "karan@example.com",
    phone: "9876543210",
    role: "Retail",
  },
  {
    id: "USR002",
    name: "Anjali Sharma",
    email: "anjali@example.com",
    phone: "9876543211",
    role: "Wholesale",
  },
  {
    id: "USR003",
    name: "Ravi Kumar",
    email: "ravi@example.com",
    phone: "9876543212",
    role: "Retail",
  },
];

const NewUsers = () => {
  const [users, setUsers] = useState(initialUsers);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleView = (user) => {
    alert(`User Details:\n\nName: ${user.name}\nEmail: ${user.email}\nPhone: ${user.phone}\nRole: ${user.role}`);
  };

  const handleEdit = (user) => {
    const newName = prompt("Edit name:", user.name);
    if (newName) {
      const updatedUsers = users.map((u) =>
        u.id === user.id ? { ...u, name: newName } : u
      );
      setUsers(updatedUsers);
    }
  };

  return (
    <div className="p-6 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        {/* <h2 className="text-xl font-bold">New Users</h2> */}
        {/* <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
          <MdPersonAdd className="mr-2" />
          Add User
        </button> */}
      </div>

      {users.length === 0 ? (
        <p className="text-gray-500">No new users found.</p>
      ) : (
       <div className="hidden md:block bg-white shadow rounded-lg overflow-x-auto mt-4">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-bgcolor text-black">
              <tr>
                <th className="py-3 px-4 text-left">User ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Phone</th>
                <th className="py-3 px-4 text-left">Role</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className=" hover:bg-gray-50">
                  <td className="py-3 px-4">{user.id}</td>
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">{user.phone}</td>
                  <td className="py-3 px-4">{user.role}</td>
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

export default NewUsers;
