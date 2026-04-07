import React, { useState } from 'react';
import { guardarCliente } from '../services/api';
import { styles } from '../styles/styles';

const RegistroCliente = ({ user, setVista }) => {
    const [formCliente, setFormCliente] = useState({
        // Datos del Dueño
        nombres: '', apellidoP: '', apellidoM: '', 
        tipoDoc: 'DNI', numDoc: '', direccion: '', 
        telefono: '', nacionalidad: 'Perú',
        // Datos de la Mascota
        tipoMascota: 'Perro', 
        nombreMascota: '',
        razaMascota: '',
        edadMascota: '',
        sexoMascota: 'Macho',
        numEmergencia: '' 
    });

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setFormCliente({ ...formCliente, [name]: value });
    };

    const enviarFormulario = (e) => {
        if (e) e.preventDefault();
        
        // Validación de campos obligatorios
        if (!formCliente.nombres || !formCliente.telefono || !formCliente.nombreMascota) {
            alert("Por favor, completa los campos obligatorios: Nombre del dueño, WhatsApp y Nombre de la mascota.");
            return;
        }

        const datosFinales = {
            ...formCliente,
            registradoPor: user?.usuario || 'admin' 
        };

        guardarCliente(datosFinales)
            .then(() => {
                alert("Registro completado con éxito");
                setVista('menu'); // Navegación automática al terminar
            })
            .catch(err => {
                console.error(err);
                alert("Error al registrar: " + (err.response?.data?.message || "Error de servidor"));
            });
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%', padding: '20px' }}>
            <div style={{ ...styles.boxStyle, width: '550px', padding: '30px', boxShadow: '0px 4px 10px rgba(0,0,0,0.1)' }}>
                
                <h2 style={{ textAlign: 'center', marginBottom: '5px', color: '#2c3e50' }}>Registro de Clientes</h2>
                <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '20px', fontSize: '14px' }}>Ficha de Ingreso Veterinaria</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    
                    {/* Trazabilidad - Usuario Compacto */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
                        <div style={{ textAlign: 'center' }}>
                            <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#7f8c8d' }}>REGISTRADO POR:</label>
                            <input 
                                type="text" 
                                value={user?.usuario || 'admin'} 
                                readOnly 
                                style={{ 
                                    ...styles.inputStyle, 
                                    width: '160px', 
                                    textAlign: 'center', 
                                    backgroundColor: '#f8f9fa', 
                                    height: '28px',
                                    fontSize: '13px',
                                    border: '1px solid #ddd',
                                    marginTop: '2px'
                                }} 
                            />
                        </div>
                    </div>

                    <h4 style={{ borderBottom: '2px solid #27ae60', paddingBottom: '5px', color: '#27ae60', fontSize: '16px' }}>Datos del Propietario</h4>
                    
                    <input name="nombres" placeholder="Nombres del Dueño *" style={styles.inputStyle} onChange={manejarCambio} />
                    
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input name="apellidoP" placeholder="Ap. Paterno" style={styles.inputStyle} onChange={manejarCambio} />
                        <input name="apellidoM" placeholder="Ap. Materno" style={styles.inputStyle} onChange={manejarCambio} />
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <select name="tipoDoc" style={{ ...styles.inputStyle, width: '160px' }} onChange={manejarCambio}>
                            <option value="DNI">DNI</option>
                            <option value="Carnet de Extranjería">Carnet de Extranjería</option>
                            <option value="Pasaporte">Pasaporte</option>
                        </select>
                        <input name="numDoc" placeholder="N° Documento" style={{ ...styles.inputStyle, flex: 1 }} onChange={manejarCambio} />
                    </div>

                    <input name="telefono" placeholder="WhatsApp / Teléfono *" style={styles.inputStyle} onChange={manejarCambio} />

                    <h4 style={{ borderBottom: '2px solid #2980b9', paddingBottom: '5px', marginTop: '10px', color: '#2980b9', fontSize: '16px' }}>Datos de la Mascota</h4>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ fontSize: '12px', fontWeight: '600' }}>Especie:</label>
                            <select name="tipoMascota" style={styles.inputStyle} onChange={manejarCambio}>
                                <option value="Perro">Perro</option>
                                <option value="Gato">Gato</option>
                                <option value="Ave">Ave</option>
                                <option value="Roedor">Roedor</option>
                                <option value="Exotico">Exótico</option>
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ fontSize: '12px', fontWeight: '600' }}>Nombre Mascota *:</label>
                            <input name="nombreMascota" placeholder="Nombre" style={styles.inputStyle} onChange={manejarCambio} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input name="razaMascota" placeholder="Raza" style={styles.inputStyle} onChange={manejarCambio} />
                        <select name="sexoMascota" style={styles.inputStyle} onChange={manejarCambio}>
                            <option value="Macho">Macho</option>
                            <option value="Hembra">Hembra</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input name="edadMascota" placeholder="Edad" style={styles.inputStyle} onChange={manejarCambio} />
                        <input name="numEmergencia" placeholder="Telf. Emergencia (Opcional)" style={styles.inputStyle} onChange={manejarCambio} />
                    </div>

                </div>

                {/* Botones finales */}
                <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button 
                        onClick={() => setVista('menu')} 
                        style={{ ...styles.btnVolverSmall, backgroundColor: '#7f8c8d', color: 'white', width: '110px' }}
                    >
                        Volver
                    </button>
                    <button 
                        onClick={enviarFormulario} 
                        style={{ ...styles.btnStyle, backgroundColor: '#27ae60', width: '220px', margin: 0, fontWeight: 'bold' }}
                    >
                        Finalizar Registro
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegistroCliente;