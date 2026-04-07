import React from 'react';
import { styles } from '../styles/styles';

function AdminTrabajadores({ setView }) {
  return (
    <div style={{ width: '100%' }}>
      {/* Título centrado */}
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Administración de Trabajadores
      </h2>
      
      {/* Contenedor de botones de acción centrados */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
        <button 
          style={styles.actionBtn} 
          onClick={() => setView('reg_trabajador')}
        >
          Registro de Trabajadores
        </button>
        
        <button 
          style={styles.actionBtn}
          onClick={() => setView('consulta_trabajadores')}
        >
          Consulta de Trabajadores
        </button>
      </div>

      {/* CONTENEDOR PARA ALINEAR EL BOTÓN A LA IZQUIERDA */}
      <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
        <button 
          onClick={() => setView('default')} 
          style={{ ...styles.btnVolverSmall }}
        >
          ← Volver al Inicio
        </button>
      </div>
    </div>
  );
}

export default AdminTrabajadores;