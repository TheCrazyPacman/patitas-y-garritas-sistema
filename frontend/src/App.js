import React, { useState, useEffect, useCallback, useRef } from 'react';
import { styles } from './styles/styles';
// 1. Importamos las funciones desde nuestro nuevo servicio de API
import { registrarTrabajador, login, updatePassword } from './services/api';

// 2. Importamos los componentes y vistas
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ConfirmModal from './components/ConfirmModal'; 
import Login from './views/Login';
import RegistroTrabajador from './views/RegistroTrabajador';
import AdminUsuarios from './views/AdminUsuarios';
import ConsultaTrabajador from './views/ConsultaTrabajador'; 
import GestionClientes from './views/GestionClientes'; // O la ruta donde lo hayas guardado

//Orden de Carpetas
import Default from './views/Default'; // Pantalla de Inicio
import HistorialMedico from './views/2HistorialMedico';
function App() {
  // --- ESTADOS ---
  const [loginData, setLoginData] = useState({ usuario: '', password: '' });
  const [updData, setUpdData] = useState({ usuario: '', oldPassword: '', newPassword: '' });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [view, setView] = useState('default');
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [credenciales, setCredenciales] = useState({ u: '', p: '' });
  

  
  // Referencia para el temporizador de sesión
  const timerRef = useRef(null);

  const [formTrabajador, setFormTrabajador] = useState({
    nombres: '', apellidoP: '', apellidoM: '', tipoDoc: 'DNI', numDoc: '', 
    direccion: '', fechaNac: '', telefono: '', nacionalidad: 'Perú', rol: 'trabajador'
  });

  // --- LÓGICA DE APOYO ---
  const resetForm = useCallback(() => {
    setFormTrabajador({
      nombres: '', apellidoP: '', apellidoM: '', tipoDoc: 'DNI', numDoc: '', 
      direccion: '', fechaNac: '', telefono: '', nacionalidad: 'Perú', 
      rol: user?.rol === 'admin_principal' ? 'admin' : 'trabajador'
    });
  }, [user]);

  const logout = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setShowConfirm(false); 
    setShowSuccess(false); 
    resetForm(); 
    setView('default');
    setIsLoggedIn(false); 
    setUser(null);
  }, [resetForm]);

  // --- MANEJO DE SESIÓN (AUTO-LOGOUT) ---
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    
    if (isLoggedIn) {
      // 300000 ms = 5 minutos exactos
      timerRef.current = setTimeout(() => {
        logout();
      }, 300000);
    }
  }, [isLoggedIn, logout]);

  useEffect(() => {
    if (!isLoggedIn) return;

    // Eventos que detectan actividad del usuario
    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart'];
    
    const handleActivity = () => resetTimer();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setView(prev => (prev === 'reg_trabajador' ? 'admin_trabajadores' : 'default'));
        setShowConfirm(false); 
        setShowSuccess(false);
      }
      resetTimer();
    };

    // Agregar escuchadores
    events.forEach(event => window.addEventListener(event, handleActivity));
    window.addEventListener('keydown', handleKeyDown);

    // Iniciar el contador la primera vez
    resetTimer();

    return () => {
      // Limpieza de eventos y timer al salir
      events.forEach(event => window.removeEventListener(event, handleActivity));
      window.removeEventListener('keydown', handleKeyDown);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isLoggedIn, resetTimer]);

  // --- ACCIONES USANDO EL SERVICIO API ---
  const handleLoginSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    login(loginData) 
      .then(res => {
        setUser(res.data.user);
        setIsLoggedIn(true);
        setView('default');
        setLoginData({ usuario: '', password: '' });
      })
      .catch(err => {
        console.error("Error en login:", err);
        alert("Acceso denegado: Usuario o contraseña incorrectos");
      });
  };

  const ejecutarCambioPassword = () => {
    updatePassword(updData)
      .then(() => {
        alert("Contraseña actualizada con éxito");
        setView('default'); 
        setUpdData({ usuario: '', oldPassword: '', newPassword: '' }); 
      })
      .catch(err => alert("Error: " + (err.response?.data?.message || "No se pudo actualizar")));
  };

  const ejecutarRegistro = () => {
    registrarTrabajador(formTrabajador)
      .then(res => {
        setCredenciales({ u: res.data.usuario, p: res.data.password });
        setShowConfirm(false); 
        setShowSuccess(true); 
        resetForm();
      })
      .catch(err => alert("Error: " + (err.response?.data?.message || "Error de servidor")));
  };

  // --- RENDER DE LOGIN Y CAMBIO DE CLAVE ---
  if (!isLoggedIn) {
    if (view === 'updatePassword') {
      return (
        <div style={styles.fullPageCenter}>
          <div style={styles.boxStyle}>
            <div style={{ fontSize: '40px' }}>🔐</div>
            <h2>Actualizar Contraseña</h2>
            <div style={{ textAlign: 'left', marginTop: '10px' }}>
              <input 
                placeholder="Usuario" 
                style={styles.inputStyle} 
                value={updData.usuario} 
                onChange={e => setUpdData({...updData, usuario: e.target.value})} 
              />
              <input 
                type="password" 
                placeholder="Contraseña Actual" 
                style={styles.inputStyle} 
                value={updData.oldPassword} 
                onChange={e => setUpdData({...updData, oldPassword: e.target.value})} 
              />
              <input 
                type="password" 
                placeholder="Nueva Contraseña" 
                style={styles.inputStyle} 
                value={updData.newPassword} 
                onChange={e => setUpdData({...updData, newPassword: e.target.value})} 
              />
            </div>
            <button style={styles.btnStyle} onClick={ejecutarCambioPassword}>
              Actualizar Ahora
            </button>
            <button 
              style={{ ...styles.btnVolverSmall, width: '100%', marginTop: '10px' }} 
              onClick={() => setView('default')}
            >
              Cancelar
            </button>
          </div>
        </div>
      );
    }

    return (
      <Login 
        loginData={loginData} 
        setLoginData={setLoginData} 
        handleLogin={handleLoginSubmit} 
        setView={setView} 
      />
    );
  }

  // --- RENDER PRINCIPAL ---
  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5', fontFamily: 'Arial' }}>
      <Header user={user} onLogout={logout} />

      <div style={{ display: 'flex', height: 'calc(100vh - 50px)' }}>
        <Sidebar setView={setView} user={user} />

        <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
          {view === 'default' && <Default user={user} />}
          {view === 'gestion_clientes' && (<GestionClientes user={user} /> )}
          {view === 'admin_trabajadores' && <AdminUsuarios setView={setView} />}
          {view === 'historial_medico' && <HistorialMedico setView={setView} />}

          {view === 'reg_trabajador' && (
            <RegistroTrabajador 
              formTrabajador={formTrabajador}
              setFormTrabajador={setFormTrabajador} 
              user={user}
              resetForm={resetForm}
              setView={setView}
              setShowConfirm={setShowConfirm}
            />
          )}

          {view === 'consulta_trabajadores' && (
            <div style={styles.containerContent}>
              <button 
                onClick={() => setView('admin_trabajadores')} 
                style={{ ...styles.btnVolverSmall, marginBottom: '10px' }}
              >
                ← Volver
              </button>
              <ConsultaTrabajador />
            </div>
          )}

          

          
          
        </div>
      </div>

      <ConfirmModal 
        isOpen={showConfirm} 
        data={formTrabajador} 
        onConfirm={ejecutarRegistro} 
        onEdit={() => setShowConfirm(false)}
        onCancel={() => { resetForm(); setShowConfirm(false); setView('admin_trabajadores'); }}
      />

      {showSuccess && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalBox}>
            <h3 style={{ color: 'green' }}>¡Éxito!</h3>
            <p><strong>Usuario:</strong> {credenciales.u}</p>
            <p><strong>Contraseña:</strong> {credenciales.p}</p>
            <button 
              onClick={() => { setShowSuccess(false); setView('default'); }} 
              style={styles.btnStyle}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;