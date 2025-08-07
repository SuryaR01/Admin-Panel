


import React, { useState } from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const initialCustomers = [
  {
    id: 1,
    name: "Ravi Kumar",
    email: "ravi.kumar@example.com",
    phone: "+91 98765 43210",
    location: "Mumbai",
    joined: "2023-11-15",
    orders: 12,
    spend: 15800,
    status: "Active",
    address: "123, MG Road, Andheri, Mumbai, Maharashtra, 400053",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 91234 56789",
    location: "Delhi",
    joined: "2024-02-10",
    orders: 5,
    spend: 8200,
    status: "Inactive",
    address: "456, Lajpat Nagar, South Delhi, Delhi, 110024",
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit.verma@example.com",
    phone: "+91 98700 11122",
    location: "Bangalore",
    joined: "2023-08-21",
    orders: 18,
    spend: 24300,
    status: "Active",
    address: "789, Koramangala, Bengaluru, Karnataka, 560095",
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha.joshi@example.com",
    phone: "+91 99888 12345",
    location: "Pune",
    joined: "2024-04-05",
    orders: 3,
    spend: 4100,
    status: "Active",
    address: "101, FC Road, Pune, Maharashtra, 411005",
  },
  {
    id: 5,
    name: "Rahul Singh",
    email: "rahul.singh@example.com",
    phone: "+91 90000 22233",
    location: "Chennai",
    joined: "2022-12-19",
    orders: 22,
    spend: 30200,
    status: "Inactive",
    address: "202, T Nagar, Chennai, Tamil Nadu, 600017",
  },
  {
    id: 6,
    name: "Neha Kapoor",
    email: "neha.kapoor@example.com",
    phone: "+91 92222 34567",
    location: "Hyderabad",
    joined: "2023-09-08",
    orders: 9,
    spend: 11700,
    status: "Active",
    address: "303, Banjara Hills, Hyderabad, Telangana, 500034",
  },
  {
    id: 7,
    name: "Manish Patel",
    email: "manish.patel@example.com",
    phone: "+91 93333 45678",
    location: "Ahmedabad",
    joined: "2023-06-17",
    orders: 7,
    spend: 6800,
    status: "Active",
    address: "404, CG Road, Navrangpura, Ahmedabad, Gujarat, 380009",
  },
  {
    id: 8,
    name: "Anjali Mehta",
    email: "anjali.mehta@example.com",
    phone: "+91 94444 56789",
    location: "Jaipur",
    joined: "2024-01-12",
    orders: 2,
    spend: 2300,
    status: "Inactive",
    address: "505, MI Road, Jaipur, Rajasthan, 302001",
  },
  {
    id: 9,
    name: "Vikram Reddy",
    email: "vikram.reddy@example.com",
    phone: "+91 95555 67890",
    location: "Visakhapatnam",
    joined: "2023-10-25",
    orders: 10,
    spend: 9400,
    status: "Active",
    address: "606, RK Beach Road, Visakhapatnam, Andhra Pradesh, 530003",
  },
  {
    id: 10,
    name: "Divya Nair",
    email: "divya.nair@example.com",
    phone: "+91 96666 78901",
    location: "Kochi",
    joined: "2023-11-30",
    orders: 6,
    spend: 7600,
    status: "Active",
    address: "707, MG Road, Kochi, Kerala, 682035",
  },
];


const AllCustomers = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  const handleDelete = (id) => {
    setCustomers(customers.filter((cust) => cust.id !== id));
    setSelectedCustomer(null);
  };

  const handleEdit = (cust) => {
    setIsEditing(true);
    setEditForm(cust);
    setSelectedCustomer(cust);
  };

  const handleUpdate = () => {
    setCustomers(customers.map((c) => (c.id === editForm.id ? editForm : c)));
    setIsEditing(false);
    setSelectedCustomer(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">All Customers</h2>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white shadow-2xl rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 border-b text-gray-700 font-semibold">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((cust) => (
              <tr key={cust.id} className=" shadow hover:bg-gray-50 hover:cursor-pointer">
                <td className="px-4 py-3 font-bold">{cust.name}</td>
                <td className="px-4 py-3">{cust.email}</td>
                <td className="px-4 py-3">{cust.phone}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${cust.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {cust.status}
                  </span>
                </td>
                <td className="px-4 py-3 flex space-x-2">
                  <button onClick={() => setSelectedCustomer(cust)} className="text-gray-600 hover:text-blue-700 border p-1 rounded">
                    <FaEye />
                  </button>
                  <button onClick={() => handleEdit(cust)} className="text-gray-600 hover:text-yellow-600 border p-1 rounded">
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(cust.id)} className="text-gray-600 hover:text-red-600 border p-1 rounded">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View */}
      <div className="md:hidden space-y-4">
        {customers.map((cust) => (
          <div key={cust.id} className="bg-white rounded-lg shadow p-4 border">
            <div className="flex justify-between items-center">
              <div className="font-semibold">{cust.name}</div>
              <div className="flex space-x-2">
                <button onClick={() => setSelectedCustomer(cust)} className="text-blue-600"><FaEye /></button>
                <button onClick={() => handleEdit(cust)} className="text-yellow-600"><FaEdit /></button>
                <button onClick={() => handleDelete(cust.id)} className="text-red-600"><FaTrash /></button>
              </div>
            </div>
            <div className="text-sm text-gray-500">{cust.email}</div>
            <div className="text-sm text-gray-500">{cust.phone}</div>
          </div>
        ))}
      </div>

      {/* View or Edit Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-xl w-full relative">
            <button
              className="absolute top-2 right-3 text-gray-600 hover:text-black text-xl"
              onClick={() => {
                setSelectedCustomer(null);
                setIsEditing(false);
              }}
            >
              &times;
            </button>
            <h3 className="text-xl font-semibold mb-4">
              {isEditing ? "Edit Customer" : "Customer Details"}
            </h3>

            {isEditing ? (
              <div className="space-y-3 text-sm">
                {["name", "email", "phone", "location", "address", "joined", "status"].map((field) => (
                  <div key={field}>
                    <label className="block font-medium capitalize">{field}</label>
                    <input
                      type="text"
                      name={field}
                      value={editForm[field]}
                      onChange={handleChange}
                      className="w-full border rounded px-3 py-1.5"
                    />
                  </div>
                ))}
                <div className="flex justify-end mt-4 gap-2">
                  <button
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                    onClick={() => {
                      setIsEditing(false);
                      setSelectedCustomer(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    onClick={handleUpdate}
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-sm text-gray-700">
                <p className=" "><strong className=" text-lg">Name :</strong> {selectedCustomer.name}</p>
                <p className=" "><strong className=" text-lg">Email : </strong> {selectedCustomer.email}</p>
                <p className=" "><strong className=" text-lg">Phone :</strong> {selectedCustomer.phone}</p>
                <p className=" "><strong className=" text-lg">Location : </strong> {selectedCustomer.location}</p>
                <p className=" "><strong className=" text-lg">Address : </strong> {selectedCustomer.address}</p>
                <p className=" "><strong className=" text-lg">Joined : </strong> {selectedCustomer.joined}</p>
                <p className=" "><strong className=" text-lg">Status : </strong> {selectedCustomer.status}</p>
                <p className=" "><strong className=" text-lg">Orders : </strong> {selectedCustomer.orders}</p>
                <p className=" "><strong className=" text-lg">Total Spend : </strong> ₹{selectedCustomer.spend.toLocaleString()}</p>
                <div className="flex justify-end mt-4 gap-2">
                  <button
                    className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                    onClick={() => handleEdit(selectedCustomer)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    onClick={() => handleDelete(selectedCustomer.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllCustomers;



