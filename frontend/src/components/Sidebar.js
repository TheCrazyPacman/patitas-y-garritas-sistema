import React from 'react';
import { styles } from '../styles/styles';

function Sidebar({ setView, user }) {
  // Verificamos si es admin para mostrar opciones restringidas
  const isAdmin = user?.rol === 'admin' || user?.rol === 'admin_principal';

  return (
    <div style={styles.sidebarStyle}>
      {/* OPCIONES DISPONIBLES PARA TODOS (TRABAJADOR Y ADMIN) */}
      <button 
        onClick={() => setView('clientes')} 
        style={styles.menuBtnStyle}
      >
        Clientes
      </button>

      <button 
        onClick={() => setView('historial_medico')} 
        style={styles.menuBtnStyle}
      >
        Historial Médico
      </button>

      <button 
        onClick={() => setView('citas')} 
        style={styles.menuBtnStyle}
      >
        Citas
      </button>

      <button 
        onClick={() => setView('inventario')} 
        style={styles.menuBtnStyle}
      >
        Inventario
      </button>

      <button 
        onClick={() => setView('ventas')} 
        style={styles.menuBtnStyle}
      >
        Ventas
      </button>
      
      {/* OPCIONES SOLO PARA ADMIN */}
      {isAdmin && (
        <button 
          onClick={() => setView('admin_trabajadores')} 
          style={{ ...styles.menuBtnStyle, background: '#e74c3c', color: 'white', marginTop: '20px' }}
        >
          Admin Trabajadores
        </button>
      )}
    </div>
  );
}

export default Sidebar;