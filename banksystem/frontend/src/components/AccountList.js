import React from 'react';

const AccountList = ({ accounts, onRefresh, onSelectAccount }) => {
  const API_URL = 'http://localhost:8080/api';

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this account?')) {
      try {
        const token = localStorage.getItem('token'); 
        await fetch(`${API_URL}/accounts/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}` 
          }
        });
        onRefresh();
      } catch (error) {
        console.error('Error deleting account:', error);
      }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>All Accounts</h2>
        <button className="btn-primary" onClick={onRefresh}>Refresh</button>
      </div>
      
      {accounts.length === 0 ? (
        <div className="card">
          <p>No accounts found. Create your first account!</p>
        </div>
      ) : (
        <div className="account-grid">
          {accounts.map(account => (
            <div key={account.id} className="account-card">
              <h3>{account.accountHolderName}</h3>
              <p><strong>Account Number:</strong> {account.accountNumber}</p>
              <p className="balance">Rs.{account.balance.toFixed(2)}</p>
              <button className="btn-danger" onClick={() => handleDelete(account.id)}>
                Delete Account
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AccountList;
