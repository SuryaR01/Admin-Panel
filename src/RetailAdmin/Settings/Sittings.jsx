import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { Dialog } from "@headlessui/react";

const initialAdmin = {
  name: "Surya Kumar",
  email: "admin@example.com",
  phone: "+91 98765 43210",
  role: "Super Admin",
  joined: "2023-01-15",
  location: "Chennai, India",
};

const Sittings = () => {
  const [admin, setAdmin] = useState(initialAdmin);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(initialAdmin);

  const handleEditClick = () => {
    setForm(admin);
    setIsEditing(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setAdmin(form);
    setIsEditing(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="bg-white shadow-md rounded-xl p-6 relative">
        <h2 className="text-xl font-semibold mb-4">Admin Profile</h2>

        <div className="space-y-2 text-sm text-gray-700">
          <p><strong>Name:</strong> {admin.name}</p>
          <p><strong>Email:</strong> {admin.email}</p>
          <p><strong>Phone:</strong> {admin.phone}</p>
          <p><strong>Role:</strong> {admin.role}</p>
          <p><strong>Location:</strong> {admin.location}</p>
          <p><strong>Joined:</strong> {admin.joined}</p>
        </div>

        <button
          onClick={handleEditClick}
          className="absolute top-4 right-4 text-blue-600 hover:text-blue-800"
        >
          <FaEdit size={18} />
        </button>
      </div>

      {/* Modal */}
      <Dialog open={isEditing} onClose={() => setIsEditing(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-xl p-6 shadow-lg">
            <Dialog.Title className="text-lg font-semibold mb-4">Edit Admin Details</Dialog.Title>

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full px-3 py-2 border rounded"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-3 py-2 border rounded"
              />
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full px-3 py-2 border rounded"
              />
              <input
                type="text"
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="Role"
                className="w-full px-3 py-2 border rounded"
              />
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full px-3 py-2 border rounded"
              />
              <input
                type="date"
                name="joined"
                value={form.joined}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded"
              />
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default Sittings;
