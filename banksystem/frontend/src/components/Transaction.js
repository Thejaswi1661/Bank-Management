import React, { useState } from 'react';

const Transaction = ({ accounts, onTransactionComplete }) => {
  const [formData, setFormData] = useState({
    accountId: '',
    amount: '',
    type: 'deposit'
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const API_URL = 'http://localhost:8080/api';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const endpoint = formData.type === 'deposit' 
      ? `${API_URL}/accounts/${formData.accountId}/deposit`
      : `${API_URL}/accounts/${formData.accountId}/withdraw`;

    try {
      const token = localStorage.getItem('token'); 
      const response = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ amount: parseFloat(formData.amount) })
      });

      if (response.ok) {
        setMessage({ 
          text: `${formData.type === 'deposit' ? 'Deposit' : 'Withdrawal'} successful!`, 
          type: 'success' 
        });
        setFormData({ ...formData, amount: '' });
        onTransactionComplete();
      } else {
        const error = await response.text();
        setMessage({ text: error || 'Transaction failed', type: 'error' });
      }
    } catch (error) {
      setMessage({ text: 'Error processing transaction: ' + error.message, type: 'error' });
    }
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Make a Transaction</h2>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Account</label>
          <select
            value={formData.accountId}
            onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
            required
          >
            <option value="">Choose an account...</option>
            {accounts.map(account => (
              <option key={account.id} value={account.id}>
                {account.accountHolderName} - {account.accountNumber} (Rs.{account.balance.toFixed(2)})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Transaction Type</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="deposit">Deposit</option>
            <option value="withdraw">Withdraw</option>
          </select>
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Process Transaction
        </button>
      </form>
    </div>
  );
};

export default Transaction;
