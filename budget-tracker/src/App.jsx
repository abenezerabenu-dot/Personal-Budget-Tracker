import React, { useState, useEffect } from 'react';
import Header from "./components/Header";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

function App() {
  // 1. Initialize state with localStorage data or empty array
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('budget_data');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Automatically save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem('budget_data', JSON.stringify(transactions));
  }, [transactions]);

  // 3. Function to add a new transaction
  const addTransaction = (text, amount) => {
    const newTransaction = {
      id: crypto.randomUUID(),
      text: text,
      amount: parseFloat(amount)
    };
    setTransactions([newTransaction, ...transactions]);
  };

  // 4. Function to delete a transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

return (
  <div className="container">
    <Header />
    <Balance transactions={transactions} />
    {/* Notice 'onAdd' matches the name inside TransactionForm */}
    <TransactionForm onAdd={addTransaction} /> 
    <TransactionList transactions={transactions} onDelete={deleteTransaction} />
  </div>
);
}

export default App;