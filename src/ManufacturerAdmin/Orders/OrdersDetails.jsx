import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const OrderDetails = () => {
  const location = useLocation();
  const passedOrder = location?.state;

  // Fallback dummy data if no order is passed
  const dummyOrder = {
    customerName: "John Doe",
    customerPhone: "+91 9876543210",
    address: {
      street: "123 MG Road",
      area: "Indiranagar",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560038",
      country: "India",
    },
    status: "Processing",
    products: [
      {
        name: "Nike Running Shoes",
        quantity: 1,
        price: 4999,
        image: "/Images/3.jpg",
        size: "10",
        color: "Black",
        discount: 500,
      },
      {
        name: "Puma T-Shirt",
        quantity: 2,
        price: 999,
        image: "/Images/2.jpg",
        size: "M",
        color: "Red",
        discount: 100,
      },
    ],
  };

  const order = dummyOrder;
  const [currentStatus, setCurrentStatus] = useState(order?.status || "Order Placed");
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { label: "Order Placed", time: "Aug 2, 2025 - 09:00 AM" },
    { label: "Processing", time: "Aug 2, 2025 - 10:30 AM" },
    { label: "Shipped", time: "Aug 3, 2025 - 08:00 AM" },
    { label: "Out for Delivery", time: "Aug 3, 2025 - 02:00 PM" },
    { label: "Delivered", time: "Aug 3, 2025 - 06:45 PM" },
  ];

  useEffect(() => {
    const stepIndex = steps.findIndex((s) => s.label === currentStatus);
    if (stepIndex !== -1) setActiveStep(stepIndex);
  }, [currentStatus]);

  return (
    <div className="p-6 w-full max-w-7xl mx-auto space-y-8">

      {/* Product Details Table */}
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h4 className="text-sm font-semibold mb-4">Ordered Products</h4>
        {order.products?.length > 0 ? (
          <div className="overflow-x-auto rounded-xl">
            <table className="min-w-[640px] w-full text-sm">
              <thead className="bg-bgcolor">
                <tr className=" text-left">
                  <th className="px-4 py-4">Product</th>
                  <th className="px-4 py-4">Image</th>
                  <th className="px-4 py-4">Size</th>
                  <th className="px-4 py-4">Color</th>
                  <th className="px-4 py-4">Qty</th>
                  <th className="px-4 py-4">Price</th>
                  <th className="px-4 py-4">Discount</th>
                  <th className="px-4 py-4">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.products.map((product, idx) => (
                  <tr key={idx} className="">
                    <td className="px-4 py-3">{product.name}</td>
                    <td className="px-4 py-3">
                      <img src={product.image} alt={product.name} className="w-12 h-12 rounded-md" />
                    </td>
                    <td className="px-4 py-3">{product.size || "-"}</td>
                    <td className="px-4 py-3">{product.color || "-"}</td>
                    <td className="px-4 py-3">{product.quantity}</td>
                    <td className="px-4 py-3">₹{product.price}</td>
                    <td className="px-4 py-3 text-green-600">₹{product.discount || 0}</td>
                    <td className="px-4 py-3 font-semibold">
                      ₹{(product.quantity * product.price - (product.discount || 0)).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-500">No products found.</p>
        )}
      </div>
      {/* Order Status Tracker */}
      <div className="bg-white rounded-xl p-6 shadow-sm w-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Order Status</h3>
          <select
            value={currentStatus}
            onChange={(e) => setCurrentStatus(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6a00]"
          >
            {steps.map((step) => (
              <option key={step.label} value={step.label}>
                {step.label}
              </option>
            ))}
          </select>
        </div>

        {/* Step Tracker */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-0 justify-between relative">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 flex flex-col items-center text-center relative">
              <div
                className={`w-8 h-8 rounded-full z-10 flex items-center justify-center text-sm font-semibold ${index <= activeStep
                    ? "bg-[#ff6a00] text-white"
                    : "bg-gray-200 text-gray-500"
                  }`}
              >
                {index + 1}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-medium text-gray-700">{step.label}</div>
              <div className="text-[11px] text-gray-500">{step.time}</div>

              {index < steps.length - 1 && (
                <div className="hidden sm:block absolute top-4  w-full h-0.5 transform translate-x-1/2 bg-gray-300 z-0">
                  <div
                    className={`h-0.5 absolute top-0 left-0 transition-all duration-300 ${index < activeStep ? "bg-[#ff6a00]" : "bg-transparent"
                      }`}
                    style={{ width: "100%" }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Customer and Delivery Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h4 className="font-bold text-sm mb-4">Customer</h4>
          <div className="flex flex-col  ">

            <p><strong>Name:</strong> {order.customerName}</p>
            <p><strong>Phone:</strong> {order.customerPhone}</p>
            <p><strong>Address:</strong> {order.address.street}, {order.address.area}, {order.address.city}, {order.address.state} - {order.address.pincode}, {order.address.country}</p>
            <p><strong>Status:</strong> {order.status}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <h4 className="font-bold text-sm mb-4">Delivery Agent</h4>
          <div className="flex flex-col ">

            <p className="text-sm font-medium">Delivery Boy</p>
            <p><strong>Name:</strong> {order.customerName}</p>
            <p><strong>Phone:</strong> {order.customerPhone}</p>
            <p><strong>Address:</strong> {order.address.street}, {order.address.area}, {order.address.city}, {order.address.state} - {order.address.pincode}, {order.address.country}</p>
            <p><strong>Status:</strong> {order.status}</p>
          </div>
        </div>
      </div>


    </div>
  );
};

export default OrderDetails;
