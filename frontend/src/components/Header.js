import React from 'react';
import { styles } from '../styles/styles';

function Header({ user, onLogout }) {
  if (!user) return null;

  return (
    <div style={styles.headerStyle}>
      <div>
        <strong>{`${user.nombres} ${user.apellido_paterno} ${user.apellido_materno}`}</strong> | {user.rol.replace('_', ' ').toUpperCase()}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <span>PATITAS Y GARRITAS 🐾</span>
        <button onClick={onLogout} style={styles.logoutBtnStyle}>⏻</button>
      </div>
    </div>
  );
}

export default Header;