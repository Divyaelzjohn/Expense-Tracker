import React, { useState, useEffect } from "react";
import Expense from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    const updated = expenses.filter((exp) => exp.id !== id);
    setExpenses(updated);
  };

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <div className="flex flex-col items-center justify-center w-screen w-full min-h-screen bg-emerald-700 p-4">
      <div className="w-full max-w-lg text-center">
        <h1 className="text-4xl font-bold mb-6 text-white">Expense Tracker</h1>
        <Expense onAddExpense={addExpense} />
        {expenses.length === 0 ? (
          <p className="text-xl font-medium mt-4 text-white">
            No expenses yet. Add one above!
          </p>
        ) : (
          <ExpenseList expenses={expenses} onDelete={deleteExpense}/>
        )}
      </div>
    </div>
  );
}

export default App;
