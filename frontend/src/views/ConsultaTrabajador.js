import React, { useState } from 'react';
import { obtenerTrabajadores, actualizarTrabajador } from '../services/api';
import { styles } from '../styles/styles';

const formatearFechaParaInput = (fecha) => {
    if (!fecha) return "";
    if (fecha.includes('/')) {
        const [dia, mes, año] = fecha.split('/');
        return `${año}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
    }
    const d = new Date(fecha);
    if (isNaN(d.getTime())) return "";
    return d.toISOString().split('T')[0];
};

const ConsultaTrabajador = () => {
    const [filtros, setFiltros] = useState({ nombre: '', apPaterno: '', apMaterno: '', tipoDoc: '', numDoc: '' });
    const [trabajadores, setTrabajadores] = useState([]);
    const [editando, setEditando] = useState(null); 
    const [formEdit, setFormEdit] = useState({});
    const [viendo, setViendo] = useState(false);
    const [formVer, setFormVer] = useState({});

    const paises = ["Perú", "Argentina", "Bolivia", "Brasil", "Chile", "Colombia", "Ecuador", "España", "México", "Paraguay", "Uruguay", "Venezuela", "Estados Unidos"];

    // --- VALIDACIONES ---
    const validarLetras = (valor) => valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ ]/g, '');
    const validarNumeros = (valor) => valor.replace(/[^0-9]/g, '');
    const validarAlfanumerico = (valor) => valor.replace(/[^a-zA-Z0-9 ]/g, '');
    
    const validarDocumento = (valor, tipo) => {
        if (tipo === 'DNI') return valor.replace(/[^0-9]/g, '').slice(0, 8);
        return valor.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12);
    };

    const validarTelefonoManual = (valor) => {
        let limpio = valor.replace(/[^0-9+]/g, '');
        if (limpio.startsWith('+51')) {
            let resto = limpio.substring(3);
            if (resto.length > 0 && resto[0] !== '9') resto = ''; 
            return '+51' + resto.replace(/[^0-9]/g, '').slice(0, 9);
        } 
        if (limpio.startsWith('9') && !limpio.includes('+')) return limpio.slice(0, 9);
        if (limpio.startsWith('+')) return limpio.slice(0, 13);
        return limpio.replace(/[^0-9]/g, '').slice(0, 12);
    };

    const validarRangoFecha = (fechaSeleccionada) => {
        const hoy = new Date();
        const fechaNac = new Date(fechaSeleccionada);
        let edad = hoy.getFullYear() - fechaNac.getFullYear();
        const m = hoy.getMonth() - fechaNac.getMonth();
        if (m < 0 || (m === 0 && hoy.getDate() < fechaNac.getDate())) edad--;
        if (edad < 15 || edad > 100) {
            alert("La edad debe estar entre 15 y 100 años.");
            return false;
        }
        return true;
    };

    const manejarBusqueda = () => {
        obtenerTrabajadores(filtros).then(res => setTrabajadores(res.data));
    };

    const abrirEditor = (t) => {
        setEditando(t.id);
        setFormEdit({ ...t, fecha_nac: formatearFechaParaInput(t.fecha_nac) });
    };

    const abrirVistaDetalle = (t) => {
        setViendo(true);
        setFormVer({ ...t, fecha_nac: formatearFechaParaInput(t.fecha_nac) });
    };

    const guardarEdicion = () => {
        if (!formEdit.nombres || !formEdit.apellido_paterno || !formEdit.num_doc || !formEdit.direccion) {
            alert("Campos obligatorios incompletos.");
            return;
        }
        if (!validarRangoFecha(formEdit.fecha_nac)) return;

        actualizarTrabajador(editando, formEdit)
            .then(() => {
                alert("Datos actualizados correctamente");
                setEditando(null);
                manejarBusqueda();
            })
            .catch(err => alert("Error: " + err.response?.data?.message));
    };

    return (
        <div style={{ padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h2 style={{ borderBottom: '2px solid #34495e', paddingBottom: '10px' }}>Consulta de Trabajadores</h2>
            
            {/* Buscador */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <div><label>Nombres:</label><input style={styles.inputStyle} value={filtros.nombre} onChange={e => setFiltros({...filtros, nombre: validarLetras(e.target.value)})} /></div>
                <div><label>Apellido Paterno:</label><input style={styles.inputStyle} value={filtros.apPaterno} onChange={e => setFiltros({...filtros, apPaterno: validarLetras(e.target.value)})} /></div>
                <div><label>Apellido Materno:</label><input style={styles.inputStyle} value={filtros.apMaterno} onChange={e => setFiltros({...filtros, apMaterno: validarLetras(e.target.value)})} /></div>
                <div>
                    <label>Tipo Documento:</label>
                    <select style={styles.inputStyle} value={filtros.tipoDoc} onChange={e => setFiltros({...filtros, tipoDoc: e.target.value, numDoc: ''})}>
                        <option value="">-- Seleccione --</option>
                        <option value="DNI">DNI</option><option value="CE">CE</option><option value="PASAPORTE">PASAPORTE</option>
                    </select>
                </div>
                <div>
                    <label>Número Doc:</label>
                    <input style={styles.inputStyle} value={filtros.numDoc} disabled={!filtros.tipoDoc} onChange={e => setFiltros({...filtros, numDoc: validarDocumento(e.target.value, filtros.tipoDoc)})} />
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button onClick={manejarBusqueda} style={{ ...styles.btnStyle, width: '100%', height: '40px' }}>BUSCAR</button>
                </div>
            </div>

            <hr />

            {/* Tabla */}
            <h2>Lista de Trabajadores</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                <thead style={{ background: '#34495e', color: 'white' }}>
                    <tr>
                        <th style={{ padding: '10px' }}>Nombres</th>
                        <th style={{ padding: '10px' }}>Apellidos</th>
                        <th style={{ padding: '10px' }}>Usuario</th>
                        <th style={{ padding: '10px' }}>Documento</th>
                        <th style={{ padding: '10px' }}>Teléfono</th>
                        <th style={{ padding: '10px' }}>LOG</th>
                    </tr>
                </thead>
                <tbody>
                    {trabajadores.map(t => (
                        <tr key={t.id} style={{ borderBottom: '1px solid #ddd', textAlign: 'center' }}>
                            <td style={{ padding: '10px' }}>{t.nombres}</td>
                            <td style={{ padding: '10px' }}>{`${t.apellido_paterno} ${t.apellido_materno}`}</td>
                            <td style={{ padding: '10px' }}>{t.usuario}</td>
                            <td style={{ padding: '10px' }}>{t.num_doc}</td>
                            <td style={{ padding: '10px' }}>{t.telefono}</td>
                            <td style={{ padding: '10px' }}>
                                <span style={styles.disabledLink} onClick={() => alert("Historial en desarrollo")}>Historial</span>
                                {" | "}
                                <span style={styles.linkStyle} onClick={() => abrirVistaDetalle(t)}>Ver</span>
                                {" | "}
                                <span style={styles.linkStyle} onClick={() => abrirEditor(t)}>Editar</span>
                                {" | "}
                                <span style={styles.disabledLink} onClick={() => alert("Eliminar inhabilitado")}>Eliminar</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* MODAL DE VER (RESTABLECIDO TODOS LOS CAMPOS) */}
            {viendo && (
                <div style={styles.modalOverlay}>
                    <div style={{ ...styles.modalBox, width: '85%', maxWidth: '900px' }}>
                        <h3 style={{ color: '#34495e' }}>Información Completa: {formVer.usuario}</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', textAlign: 'left' }}>
                            <div><label>Nombres:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.nombres} readOnly /></div>
                            <div><label>Ap. Paterno:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.apellido_paterno} readOnly /></div>
                            <div><label>Ap. Materno:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.apellido_materno} readOnly /></div>
                            
                            <div><label>Usuario:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.usuario} readOnly /></div>
                            <div><label>Contraseña:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.password} readOnly /></div>
                            <div><label>Rol:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.rol} readOnly /></div>
                            
                            <div><label>Tipo Doc:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.tipo_doc} readOnly /></div>
                            <div><label>Número Doc:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.num_doc} readOnly /></div>
                            <div><label>Nacionalidad:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.nacionalidad} readOnly /></div>
                            
                            <div><label>Teléfono:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.telefono} readOnly /></div>
                            <div><label>Fecha Nac.:</label><input type="date" style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.fecha_nac} readOnly /></div>
                            <div><label>Dirección:</label><input style={{...styles.inputStyle, backgroundColor: '#f4f4f4'}} value={formVer.direccion} readOnly /></div>
                        </div>
                        <div style={{ marginTop: '25px', display: 'flex', justifyContent: 'center' }}>
                            <button onClick={() => setViendo(false)} style={{ ...styles.btnVolverSmall, width: '200px' }}>Volver</button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL DE EDICIÓN (RESTABLECIDO TODOS LOS CAMPOS) */}
            {editando && (
                <div style={styles.modalOverlay}>
                    <div style={{ ...styles.modalBox, width: '85%', maxWidth: '900px' }}>
                        <h3>Editar Trabajador: {formEdit.usuario}</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', textAlign: 'left' }}>
                            <div>
                                <label>Nombres:</label>
                                <input style={styles.inputStyle} value={formEdit.nombres} onChange={e => setFormEdit({...formEdit, nombres: validarLetras(e.target.value)})} />
                            </div>
                            <div>
                                <label>Ap. Paterno:</label>
                                <input style={styles.inputStyle} value={formEdit.apellido_paterno} onChange={e => setFormEdit({...formEdit, apellido_paterno: validarLetras(e.target.value)})} />
                            </div>
                            <div>
                                <label>Ap. Materno:</label>
                                <input style={styles.inputStyle} value={formEdit.apellido_materno} onChange={e => setFormEdit({...formEdit, apellido_materno: validarLetras(e.target.value)})} />
                            </div>
                            
                            <div>
                                <label>Usuario:</label>
                                <input style={styles.inputStyle} value={formEdit.usuario} onChange={e => setFormEdit({...formEdit, usuario: validarAlfanumerico(e.target.value)})} />
                            </div>
                            <div>
                                <label>Contraseña:</label>
                                <input style={styles.inputStyle} value={formEdit.password} onChange={e => setFormEdit({...formEdit, password: e.target.value})} />
                            </div>
                            <div>
                                <label>Rol:</label>
                                <select style={styles.inputStyle} value={formEdit.rol} onChange={e => setFormEdit({...formEdit, rol: e.target.value})}>
                                    <option value="trabajador">Trabajador</option><option value="admin">Administrador</option>
                                </select>
                            </div>

                            <div>
                                <label>Tipo Doc:</label>
                                <select style={styles.inputStyle} value={formEdit.tipo_doc} onChange={e => setFormEdit({...formEdit, tipo_doc: e.target.value, num_doc: ''})}>
                                    <option value="DNI">DNI</option><option value="CE">CE</option><option value="PASAPORTE">PASAPORTE</option>
                                </select>
                            </div>
                            <div>
                                <label>Número Doc:</label>
                                <input style={styles.inputStyle} value={formEdit.num_doc} onChange={e => setFormEdit({...formEdit, num_doc: validarDocumento(e.target.value, formEdit.tipo_doc)})} />
                            </div>
                            <div>
                                <label>Nacionalidad:</label>
                                <select style={styles.inputStyle} value={formEdit.nacionalidad} onChange={e => setFormEdit({...formEdit, nacionalidad: e.target.value})}>
                                    {paises.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>

                            <div>
                                <label>Teléfono:</label>
                                <input style={styles.inputStyle} value={formEdit.telefono} onChange={e => setFormEdit({...formEdit, telefono: validarTelefonoManual(e.target.value)})} />
                            </div>
                            <div>
                                <label>Fecha Nacimiento:</label>
                                <input type="date" style={styles.inputStyle} value={formEdit.fecha_nac} onChange={e => setFormEdit({...formEdit, fecha_nac: e.target.value})} />
                            </div>
                            <div>
                                <label>Dirección:</label>
                                <input style={styles.inputStyle} value={formEdit.direccion} onChange={e => setFormEdit({...formEdit, direccion: e.target.value})} />
                            </div>
                        </div>
                        <div style={{ marginTop: '25px', display: 'flex', justifyContent: 'center' }}>
                            <button onClick={guardarEdicion} style={{ ...styles.btnStyle, width: '200px' }}>Guardar Cambios</button>
                            <button onClick={() => setEditando(null)} style={{ ...styles.btnVolverSmall, marginLeft: '15px', width: '200px' }}>Cancelar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ConsultaTrabajador;