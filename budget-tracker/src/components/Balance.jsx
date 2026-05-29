import React from 'react';

function Balance({ transactions }) {
  // 1. Get an array of just the amounts: [55, -5]
  const amounts = transactions.map(transaction => transaction.amount);

  // 2. Sum them up
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

  return (
    <div className="balance-box">
      <h2>Current Balance</h2>
      {/* 3. Display the real total */}
      <h3>${total}</h3>
    </div>
  );
}

export default Balance;