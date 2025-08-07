import React, { useState } from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";


const AddUsers = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "9876543210",
      type: "Retail",
      address: "Chennai, India",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "Retail",
    address: "",
    type: "",
    gst: "",
    businessDescription: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const newUser = {
      id: Date.now(),
      ...formData,
    };
    setUsers([...users, newUser]);
    setFormData({
      name: "",
      email: "",
      phone: "",
      type: "Retail",
      address: "",
    });
  };

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleView = (user) => {
    alert(`View User:\n${JSON.stringify(user, null, 2)}`);
  };

  const handleEditClick = (user) => {
    alert(`Edit User:\n${JSON.stringify(user, null, 2)}`);
  };

  return (
    <div className="p-6">
      {/* <h2 className="text-xl font-semibold mb-4">Add New User</h2> */}

      <form onSubmit={handleAddUser} className="space-y-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Phone Number
            </label>
            <input
              type="text"
              id="phone"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              User Type
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Retail">Retail</option>
              <option value="Manufacturer">Manufacturer</option>
              <option value="User">User's</option>
            </select>
          </div>

          {/* Conditionally render extra fields for Manufacturer */}
         <AnimatePresence>
  {formData.type === "Manufacturer" && (
    <motion.div
      key="manufacturerFields"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden"
    >
      <div className="mt-4">
        <label htmlFor="gst" className="block text-sm font-medium text-gray-700 mb-1">
          GST Number
        </label>
        <input
          type="text"
          id="gst"
          name="gst"
          value={formData.gst || ''}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter GST Number"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="businessDescription" className="block text-sm font-medium text-gray-700 mb-1">
          Business Description
        </label>
        <textarea
          id="businessDescription"
          name="businessDescription"
          value={formData.businessDescription || ''}
          onChange={handleChange}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Describe your business"
        />
      </div>
    </motion.div>
  )}
</AnimatePresence>


          <div className="md:col-span-2">
            <label
              htmlFor="address"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Address
            </label>
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-bgcolor text-black font-bold px-6 py-2 rounded hover:bg-bgcolor"
        >
          Add User
        </button>
      </form>

      <div className="bg-white shadow rounded-lg overflow-x-auto mt-4">
        <table className="min-w-full text-sm text-center">
          <thead className="bg-bgcolor text-black">
            <tr>
              <th className="px-3 py-4">Name</th>
              <th className="px-3 py-4">Email</th>
              <th className="px-3 py-4">Phone</th>
              <th className="px-3 py-4">Type</th>
              <th className="px-3 py-4">Address</th>
              <th className="px-3 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="text-center">
                <td className="px-3 py-4">{user.name}</td>
                <td className="px-3 py-4">{user.email}</td>
                <td className="px-3 py-4">{user.phone}</td>
                <td className="px-3 py-4">{user.type}</td>
                <td className="px-3 py-4">{user.address}</td>
                <td className="px-3 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleView(user)}
                      className="text-gray-600 border p-2 rounded hover:text-blue-600 hover:bg-blue-50"
                      title="View"
                    >
                      <FaEye />
                    </button>
                    <button
                      onClick={() => handleEditClick(user)}
                      className="text-gray-600 border p-2 rounded hover:text-yellow-600 hover:bg-yellow-50"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="text-gray-600 border p-2 rounded hover:text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddUsers;
