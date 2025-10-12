import React from "react";

export default function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="bg-white/90 backdrop-blur-sm max-w-md mx-auto p-4 rounded-2xl shadow-xl border border-gray-100 mb-3">
      <div className="flex justify-between items-center mb-3">
        <span className="text-gray-500 text-sm">{expense.date}</span>
        <button
          onClick={() => onDelete(expense.id)}
          className="px-2 py-0.5 rounded-md bg-gray-400 text-white text-xs hover:bg-gray-500 transition mt-1"
        >
          Delete
        </button>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-gray-800 font-semibold">{expense.name}</span>
        <span className="text-gray-900 font-medium">₹{expense.amount}</span>
      </div>
    </li>
  );
}
