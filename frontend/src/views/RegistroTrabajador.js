import React from 'react';
import { styles } from '../styles/styles';

function RegistroTrabajador({ 
  formTrabajador, 
  setFormTrabajador, // Recibimos el setter para actualizar el estado desde aquí
  user, 
  resetForm, 
  setView, 
  setShowConfirm 
}) {

  // --- 1. LISTA DE PAÍSES (Movida de App.js) ---
  const listaPaises = [
    "Afganistán", "Albania", "Alemania", "Andorra", "Angola", "Argentina", "Australia", "Austria", 
    "Bolivia", "Brasil", "Bélgica", "Canadá", "Chile", "China", "Colombia", "Corea del Sur", 
    "Costa Rica", "Cuba", "Ecuador", "Egipto", "El Salvador", "España", "Estados Unidos", 
    "Filipinas", "Francia", "Guatemala", "Haití", "Honduras", "Italia", "Japón", "México", 
    "Nicaragua", "Panamá", "Paraguay", "Perú", "Portugal", "Reino Unido", "República Dominicana", 
    "Rusia", "Suiza", "Tailandia", "Uruguay", "Venezuela"
  ].sort();

  // --- 2. FUNCIONES DE LIMPIEZA Y VALIDACIÓN (Movidas de App.js) ---
  const limpiarEspacios = (texto) => {
    return texto.trim().replace(/\s+/g, ' ');
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    
    if (['nombres', 'apellidoP', 'apellidoM'].includes(name)) {
      const soloLetras = value.replace(/[0-9]/g, '');
      setFormTrabajador({ ...formTrabajador, [name]: soloLetras });
      return;
    }

    if (name === 'telefono') {
      let v = value;
      if (v.startsWith('+')) { v = '+' + v.substring(1).replace(/\D/g, ''); } 
      else { v = v.replace(/\D/g, ''); }
      if (v.startsWith('9')) { if (v.length <= 9) setFormTrabajador({ ...formTrabajador, [name]: v }); } 
      else if (v.startsWith('01')) { if (v.length <= 9) setFormTrabajador({ ...formTrabajador, [name]: v }); } 
      else if (v.startsWith('+51')) {
        if (v.length >= 4 && v[3] !== '9') return; 
        if (v.length <= 12) setFormTrabajador({ ...formTrabajador, [name]: v });
      } else if (v.startsWith('+')) { if (v.length <= 16) setFormTrabajador({ ...formTrabajador, [name]: v }); } 
      else if (v === '') { setFormTrabajador({ ...formTrabajador, [name]: '' }); }
      return;
    }

    if (name === 'numDoc') {
      const limpio = formTrabajador.tipoDoc === 'DNI' ? value.replace(/\D/g, '').substring(0, 8) : value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().substring(0, 10);
      setFormTrabajador({ ...formTrabajador, [name]: limpio });
      return;
    }

    if (name === 'tipoDoc') { setFormTrabajador({ ...formTrabajador, tipoDoc: value, numDoc: '' }); return; }

    if (name === 'fechaNac') {
      let v = value.replace(/\D/g, '').substring(0, 8);
      let final = v;
      if (v.length > 2) final = v.substring(0, 2) + '/' + v.substring(2);
      if (v.length > 4) final = v.substring(0, 2) + '/' + v.substring(2, 4) + '/' + v.substring(4);
      setFormTrabajador({ ...formTrabajador, [name]: final });
      return;
    }

    setFormTrabajador({ ...formTrabajador, [name]: value });
  };

  const handleBlurClean = (e) => {
    const { name, value } = e.target;
    if (['nombres', 'apellidoP', 'apellidoM', 'direccion'].includes(name)) {
      setFormTrabajador(prev => ({ ...prev, [name]: limpiarEspacios(value) }));
    }
    if (name === 'numDoc' && formTrabajador.tipoDoc === 'DNI' && value.length > 0 && value.length < 8) {
      alert("El DNI debe tener 8 dígitos.");
      setFormTrabajador(prev => ({ ...prev, numDoc: '' }));
    }
    if (name === 'fechaNac' && value.length > 0) {
      if (value.length !== 10) { alert("Formato de fecha incompleto. Use DD/MM/AAAA"); setFormTrabajador(prev => ({ ...prev, fechaNac: '' })); return; }
      const [dia, mes, anio] = value.split('/').map(Number);
      const hoy = new Date();
      const fechaNacimiento = new Date(anio, mes - 1, dia);
      let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
      const m = hoy.getMonth() - fechaNacimiento.getMonth();
      if (m < 0 || (m === 0 && hoy.getDate() < fechaNacimiento.getDate())) { edad--; }
      if (dia < 1 || dia > 31) { alert("Día inválido (01-31)"); setFormTrabajador(prev => ({ ...prev, fechaNac: '' })); } 
      else if (mes < 1 || mes > 12) { alert("Mes inválido (01-12)"); setFormTrabajador(prev => ({ ...prev, fechaNac: '' })); } 
      else if (edad < 15) { alert(`El trabajador tiene ${edad} años. Debe cumplir los 15 años para ser registrado.`); setFormTrabajador(prev => ({ ...prev, fechaNac: '' })); } 
      else if (edad > 100) { alert("La edad máxima permitida es 100 años."); setFormTrabajador(prev => ({ ...prev, fechaNac: '' })); }
    }
    if (name === 'telefono' && value.length > 0) {
      if (value.startsWith('9') && value.length !== 9) { alert("Un número celular de Perú que inicia con 9 debe tener 9 dígitos."); setFormTrabajador(prev => ({ ...prev, telefono: '' })); }
      else if (value.startsWith('01') && value.length !== 9) { alert("Un número fijo de Lima (01) debe tener 9 dígitos."); setFormTrabajador(prev => ({ ...prev, telefono: '' })); }
      else if (value.startsWith('+51')) {
        if (value.length !== 12) { alert("El formato +51 debe tener 12 caracteres."); setFormTrabajador(prev => ({ ...prev, telefono: '' })); } 
        else if (value[3] !== '9') { alert("Después del prefijo +51, el número debe comenzar con 9."); setFormTrabajador(prev => ({ ...prev, telefono: '' })); }
      }
      else if (value.startsWith('+')) { if (value.length < 11 || value.length > 16) { alert("Para prefijos internacionales, use entre 11 y 16 caracteres."); setFormTrabajador(prev => ({ ...prev, telefono: '' })); } }
    }
  };

  return (
    <div style={styles.containerRegistro}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Registro de Trabajadores</h2>
      <div style={styles.formWrapper}>
        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Nombres</label>
          <input name="nombres" style={styles.inputLateral} value={formTrabajador.nombres} onChange={handleFormChange} onBlur={handleBlurClean} />
        </div>
        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Apellido Paterno</label>
          <input name="apellidoP" style={styles.inputLateral} value={formTrabajador.apellidoP} onChange={handleFormChange} onBlur={handleBlurClean} />
        </div>
        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Apellido Materno</label>
          <input name="apellidoM" style={styles.inputLateral} value={formTrabajador.apellidoM} onChange={handleFormChange} onBlur={handleBlurClean} />
        </div>
        
        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Rol Asignado</label>
          <select name="rol" style={styles.inputLateral} value={formTrabajador.rol} onChange={handleFormChange}>
            {user?.rol === 'admin_principal' ? (
              <><option value="admin">Administrador</option><option value="trabajador">Trabajador</option></>
            ) : ( <option value="trabajador">Trabajador</option> )}
          </select>
        </div>

        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Nacionalidad</label>
          <select name="nacionalidad" style={styles.inputLateral} value={formTrabajador.nacionalidad} onChange={handleFormChange}>
            {listaPaises.map(pais => <option key={pais} value={pais}>{pais}</option>)}
          </select>
        </div>

        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Tipo Documento</label>
          <select name="tipoDoc" style={styles.inputLateral} value={formTrabajador.tipoDoc} onChange={handleFormChange}>
            <option value="DNI">DNI</option>
            <option value="PASAPORTE">Pasaporte</option>
            <option value="CE">CE</option>
          </select>
        </div>

        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Número Doc.</label>
          <input name="numDoc" style={styles.inputLateral} value={formTrabajador.numDoc} onChange={handleFormChange} onBlur={handleBlurClean} />
        </div>

        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Dirección</label>
          <input name="direccion" style={styles.inputLateral} value={formTrabajador.direccion} onChange={handleFormChange} onBlur={handleBlurClean} />
        </div>

        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Fecha Nac.</label>
          <input name="fechaNac" placeholder="DD/MM/AAAA" style={styles.inputLateral} value={formTrabajador.fechaNac} onChange={handleFormChange} onBlur={handleBlurClean} />
        </div>

        <div style={styles.formRow}>
          <label style={styles.labelLateral}>Teléfono</label>
          <input name="telefono" placeholder="9... o 01... o +51..." style={styles.inputLateral} value={formTrabajador.telefono} onChange={handleFormChange} onBlur={handleBlurClean} />
        </div>
      </div>

      <div style={styles.footerButtons}>
        <button onClick={() => { resetForm(); setView('admin_trabajadores'); }} style={styles.btnVolverSmall}>Volver</button>
        <button style={styles.btnRegistrarCenter} onClick={() => setShowConfirm(true)}>Registrar Trabajador</button>
      </div>
    </div>
  );
}

export default RegistroTrabajador;