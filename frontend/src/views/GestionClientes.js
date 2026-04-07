// frontend/src/views/GestionClientes.js
import React, { useState } from 'react';
import RegistroCliente from './RegistroCliente';
import ConsultaCliente from './ConsultaCliente';
import { styles } from '../styles/styles';

const GestionClientes = ({ user, setView }) => {
    const [vista, setVista] = useState('menu');

    // Función de seguridad para evitar el error "is not a function"
    const manejarVolverInicio = () => {
        if (typeof setView === 'function') {
            setView('default');
        } else {
            console.warn("La función setView no fue recibida. Redirigiendo por URL...");
            window.location.href = '/inicio'; 
        }
    };

    return (
        <div style={{ width: '100%', padding: '20px' }}>
            <h1 style={{ color: '#2c3e50', textAlign: 'center', marginBottom: '30px', fontFamily: 'Arial' }}>
                GESTIÓN DE CLIENTES
            </h1>

            {vista === 'menu' && (
                <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'center' }}>
                    
                    {/* Botones de acción */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px', marginBottom: '40px' }}>
                        <button 
                            onClick={() => setVista('registro')} 
                            style={{ ...styles.btnStyle, width: '250px', height: '70px', backgroundColor: '#3498db' }}
                        >
                            Registro de Clientes
                        </button>
                        <button 
                            onClick={() => setVista('consulta')} 
                            style={{ ...styles.btnStyle, width: '250px', height: '70px', backgroundColor: '#3498db' }}
                        >
                            Consulta de Datos de Cliente
                        </button>
                    </div>

                    {/* Botón Volver - Alineado a la izquierda del bloque central */}
                    <div style={{ width: '520px', display: 'flex', justifyContent: 'flex-start' }}>
                        <button 
                            onClick={manejarVolverInicio} 
                            style={{ 
                                ...styles.btnVolverSmall, 
                                backgroundColor: '#7f8c8d', 
                                color: 'white',
                                cursor: 'pointer',
                                border: 'none',
                                borderRadius: '4px',
                                padding: '8px 15px'
                            }}
                        >
                            ← Volver al Inicio
                        </button>
                    </div>
                </div>
            )}

            {vista === 'registro' && (
                <div style={{ width: '100%' }}>
                    <RegistroCliente user={user} setVista={setVista} /> 
                </div>
            )}

            {vista === 'consulta' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '10px' }}>
                        <button onClick={() => setVista('menu')} style={styles.btnVolverSmall}>
                            ← Volver al Menú
                        </button>
                    </div>
                    <ConsultaCliente />
                </div>
            )}
        </div>
    );
};

export default GestionClientes;