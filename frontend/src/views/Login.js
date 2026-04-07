import React from 'react';
import { styles } from '../styles/styles';

function Login({ loginData, setLoginData, handleLogin, setView }) {
  return (
    <div style={styles.fullPageCenter}>
      <div style={styles.boxStyle}>
        <div style={{ fontSize: '50px' }}>🐾</div>
        <h2>Patitas y Gorritas</h2>
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="Usuario" 
            style={styles.inputStyle} 
            value={loginData.usuario} 
            onChange={e => setLoginData({ ...loginData, usuario: e.target.value })} 
            required 
          />
          <input 
            type="password" 
            placeholder="Contraseña" 
            style={styles.inputStyle} 
            value={loginData.password} 
            onChange={e => setLoginData({ ...loginData, password: e.target.value })} 
            required 
          />
          <button type="submit" style={styles.btnStyle}>Iniciar Sesión</button>
        </form>
        <p style={{ marginTop: '15px' }}>
          ¿Eres nuevo? <span 
            style={{ color: 'blue', cursor: 'pointer' }} 
            onClick={() => setView('updatePassword')}
          >
            Cambiar contraseña
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;