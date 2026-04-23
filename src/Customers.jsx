import React from 'react';
import { Link } from 'react-router-dom';

const Customers = () => {
  const mentors = JSON.parse(localStorage.getItem('duka_mentors')) || [];

  return (
    <div style={{ padding: '40px', backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
      <Link to="/home" style={{ marginBottom: '20px', display: 'block' }}>← Back to Home</Link>
      <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '24px' }}>
        <h2>Mentorlar Ro'yxati (Customers)</h2>
        <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #F0F0F0' }}>
              <th style={{ padding: '12px' }}>Rasm</th>
              <th>Ism</th>
              <th>Login</th>
              <th>Parol</th>
            </tr>
          </thead>
          <tbody>
            {mentors.map(m => (
              <tr key={m.id} style={{ borderBottom: '1px solid #F4F4F4' }}>
                <td style={{ padding: '12px' }}><img src={m.image} style={{ width: '40px', height: '40px', borderRadius: '50%' }} /></td>
                <td>{m.name}</td>
                <td>{m.login}</td>
                <td>****</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;