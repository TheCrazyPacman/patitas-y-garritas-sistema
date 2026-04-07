import React from 'react';
import { styles } from '../styles/styles';

function ConfirmModal({ isOpen, data, onConfirm, onEdit, onCancel }) {
  // Si el modal no debe estar abierto, no renderiza nada
  if (!isOpen) return null;

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContent}>
        <h3>Confirmar Datos del Registro</h3>
        <div style={{ textAlign: 'left', marginBottom: '20px', fontSize: '15px', lineHeight: '1.8' }}>
          <p><strong>Trabajador:</strong> {data.nombres} {data.apellidoP} {data.apellidoM}</p>
          <p><strong>Rol a Asignar:</strong> <span style={{color: 'blue', fontWeight: 'bold'}}>{data.rol?.toUpperCase()}</span></p>
          <p><strong>Documento ({data.tipoDoc}):</strong> {data.numDoc}</p>
          <p><strong>Nacionalidad:</strong> {data.nacionalidad}</p>
          <p><strong>Teléfono:</strong> {data.telefono}</p>
          <p><strong>Dirección:</strong> {data.direccion}</p>
          <p><strong>Fecha Nac.:</strong> {data.fechaNac}</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button style={styles.btnAceptar} onClick={onConfirm}>Aceptar</button>
          <button style={styles.btnEditar} onClick={onEdit}>Editar</button>
          <button style={styles.btnCancelar} onClick={onCancel}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;