import React from "react";

const transactions = [
  { name: "Trip", type: "Sport", date: "19/10/2023", status: "Paid", amount: "$3952" },
  { name: "Rasia", type: "Shopping", date: "18/08/2023", status: "Cancel", amount: "$7717" },
  { name: "Moreen", type: "Shopping", date: "10/07/2023", status: "Cancel", amount: "$9324" },
  { name: "Lorinda", type: "Sport", date: "27/09/2023", status: "Paid", amount: "$4184" },
  { name: "Lorinda", type: "Food", date: "09/02/2023", status: "Refund", amount: "$8751" },
  { name: "Rasia", type: "Food", date: "28/06/2023", status: "Paid", amount: "$2711" },
  { name: "Tiphanie", type: "Food", date: "07/08/2023", status: "Refund", amount: "$7723" },
  { name: "Moreen", type: "Food", date: "19/03/2023", status: "Paid", amount: "$1727" },
  { name: "Trip", type: "Sport", date: "25/05/2023", status: "Paid", amount: "$7329" },
  { name: "Tiphanie", type: "Sport", date: "27/04/2023", status: "Refund", amount: "$7704" },
];

const statusColor = {
  Paid: "text-green-500",
  Cancel: "text-red-500",
  Refund: "text-orange-500",
};

const Wallet = () => {
  return (
    <div className="min-h-screen p-4 ">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Transactions */}
        <div className="lg:col-span-2">
          

         

          {/* Desktop View - Table */}
          <div className="md:hidden lg:flex overflow-x-auto mt-10 rounded-xl">
          <table className="min-w-[640px] w-full text-sm">
            <thead className="bg-bgcolor">
                <tr>
                  <th className="py-4 px-4">Name</th>
                  <th className="py-4 px-4">Type</th>
                  <th className="py-4 px-4">Date</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-4">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t, idx) => (
                  <tr key={idx} className=" hover:bg-gray-50">
                    <td className="py-4 px-4">{t.name}</td>
                    <td className="py-4 px-4">{t.type}</td>
                    <td className="py-4 px-4">{t.date}</td>
                    <td className={`py-4 px-4 font-medium ${statusColor[t.status]}`}>
                      {t.status}
                    </td>
                    <td className="py-4 px-4">{t.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel - Balance & Stats */}
        <div className="space-y-6 py-10 lg:mt-0">
          {/* Balance Card */}
          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-2xl shadow-lg relative">
            <div className="mb-2 text-sm">Current Balance</div>
            <div className="text-3xl font-bold mb-3">$78,984</div>
            <div className="text-lg tracking-widest font-mono">8432 6594 6547</div>
            <div className="absolute bottom-4 right-4 text-xs">08/27</div>
            <div className="absolute top-4 right-4 flex flex-col items-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              </div>
              <div className="text-xs mt-1 text-white">mastercard</div>
            </div>
          </div>

          {/* Earning Amount */}
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Earning Amount</div>
            <div className="text-xl font-semibold">$54,654.54</div>
            <div className="text-sm text-green-500 mt-1">⬆ 23%</div>
          </div>

          {/* Selling Amount */}
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-gray-600 text-sm">Selling Amount</div>
            <div className="text-xl font-semibold">$12,321.12</div>
            <div className="text-sm text-red-500 mt-1">⬇ -12%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;

