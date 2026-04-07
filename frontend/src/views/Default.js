import React from 'react';

const Default = ({ user }) => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Bienvenido a Patitas y Gorritas 🐾</h1>
      {user && (
        <p style={{ color: '#666' }}>
          Usuario: <strong>{user.nombres || user.usuario}</strong>
        </p>
      )}
    </div>
  );
};

export default Default;