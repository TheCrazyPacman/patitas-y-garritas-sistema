import React, { useState, useEffect } from 'react';
import { obtenerClientes } from '../services/api';
import { styles } from '../styles/styles';

const ConsultaCliente = () => {
    const [filtros, setFiltros] = useState({ nombre: '', numDoc: '' });
    const [clientes, setClientes] = useState([]);

    const manejarBusqueda = () => {
        obtenerClientes(filtros).then(res => setClientes(res.data));
    };

    useEffect(() => { manejarBusqueda(); }, []);

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <div>
                    <label>Nombre del Cliente:</label>
                    <input 
                        style={styles.inputStyle} 
                        value={filtros.nombre} 
                        onChange={e => setFiltros({...filtros, nombre: e.target.value})} 
                    />
                </div>
                <div>
                    <label>Número Documento:</label>
                    <input 
                        style={styles.inputStyle} 
                        value={filtros.numDoc} 
                        onChange={e => setFiltros({...filtros, numDoc: e.target.value})} 
                    />
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button onClick={manejarBusqueda} style={styles.btnStyle}>BUSCAR</button>
                </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#34495e', color: 'white' }}>
                    <tr>
                        <th style={{ padding: '10px' }}>Cliente</th>
                        <th style={{ padding: '10px' }}>Documento</th>
                        <th style={{ padding: '10px' }}>Teléfono</th>
                        <th style={{ padding: '10px' }}>Registrado Por</th> {/* Historial trazable */}
                        <th style={{ padding: '10px' }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {clientes.map(c => (
                        <tr key={c.id} style={{ borderBottom: '1px solid #ddd', textAlign: 'center' }}>
                            <td style={{ padding: '10px' }}>{`${c.nombres} ${c.apellido_paterno}`}</td>
                            <td style={{ padding: '10px' }}>{c.num_doc}</td>
                            <td style={{ padding: '10px' }}>{c.telefono}</td>
                            <td style={{ padding: '10px' }}><strong>{c.registrado_por}</strong></td>
                            <td style={{ padding: '10px' }}>
                                <span style={styles.linkStyle}>Ver</span> | 
                                <span style={styles.linkStyle}> Editar</span> | 
                                <span style={styles.disabledLink}> Historial</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ConsultaCliente;