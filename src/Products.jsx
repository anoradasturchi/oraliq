import React from 'react';
import { Link } from 'react-router-dom';

const Products = () => {
  const products = JSON.parse(localStorage.getItem('duka_products')) || [];

  return (
    <div style={{ padding: '40px', backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
      <Link to="/home" style={{ marginBottom: '20px', display: 'block' }}>← Back to Home</Link>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        {products.map(p => (
          <div key={p.id} style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '20px', textAlign: 'center' }}>
            <img src={p.image} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '12px' }} />
            <h3 style={{ marginTop: '15px' }}>{p.name}</h3>
            <p style={{ fontWeight: 'bold', color: '#2A85FF' }}>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;