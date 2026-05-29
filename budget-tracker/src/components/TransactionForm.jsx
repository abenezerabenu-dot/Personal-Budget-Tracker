import React, { useState } from 'react';

function TransactionForm({ onAdd }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return alert("Please add a description and amount");
    onAdd(text, amount);
    setText('');
    setAmount('');
  };

  return (
    <form onSubmit={onSubmit} className="transaction-form">
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Description" />
      <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (+ income, - expense)" />
      <button type="submit">Add Transaction</button>
    </form>
  );
}

export default TransactionForm;