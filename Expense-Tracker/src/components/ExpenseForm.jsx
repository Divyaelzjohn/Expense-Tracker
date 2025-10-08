import { useState } from "react";

export default function Expense({ onAddExpense }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name ||!/\D/.test(name)|| !amount || !date) return;
    onAddExpense({ id: Date.now(), name, amount, date });
    setName("");
    setAmount("");
    setDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/90 backdrop-blur-sm max-w-md mx-auto p-6 rounded-2xl shadow-xl border border-gray-100 transition-transform "
    >
      <h2 className="text-2xl font-semibold text-emerald-700 text-center mb-4">
        Add New Expense
      </h2>

      <div className="flex justify-between space-x-3">
        <div className="flex-1">
          <label className="block text-sm text-gray-600 mb-1">
            Expense Name
          </label>
          <input
            type="text"
            placeholder="Expense Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-gray-800"
          />
        </div>

        <div className="w-28">
          <label className="block text-sm text-gray-600 mb-1">Amount</label>
          <input
            type="number"
            placeholder="₹0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-gray-800"
          />
        </div>
      </div>

      <div className="flex items-end justify-between mt-4 space-x-3">
        <div className="flex-1">
          <label className="block text-sm text-gray-600 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-gray-500"
          />
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-md bg-emerald-600 text-white font-medium shadow-md hover:bg-emerald-700 focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-200"
        >
          Add
        </button>
      </div>
    </form>
  );
}
