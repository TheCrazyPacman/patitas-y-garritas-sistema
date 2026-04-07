export const styles = {
  fullPageCenter: { height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f0f2f5' },
  boxStyle: { background: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', width: '380px' },
  inputStyle: { width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' },
  btnStyle: { width: '100%', padding: '10px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  headerStyle: { height: '50px', display: 'flex', justifyContent: 'space-between', padding: '0 20px', background: '#2c3e50', color: 'white', alignItems: 'center' },
  sidebarStyle: { width: '220px', background: '#ecf0f1', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  menuBtnStyle: { padding: '12px', textAlign: 'left', cursor: 'pointer', borderRadius: '5px', border: '1px solid #bdc3c7', background: 'white', width: '100%' },
  logoutBtnStyle: { background: '#e74c3c', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer' },
  actionBtn: { padding: '30px', background: '#3498db', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '16px', minWidth: '200px' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 },
  modalContent: { background: 'white', padding: '30px', borderRadius: '10px', width: '450px', textAlign: 'center' },
  modalBox: { background: 'white', padding: '30px', borderRadius: '10px', width: '350px', textAlign: 'center' },
  containerRegistro: { maxWidth: '650px', margin: 'auto', background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  formWrapper: { display: 'flex', flexDirection: 'column', gap: '12px' },
  formRow: { display: 'flex', alignItems: 'center', gap: '15px' },
  labelLateral: { width: '140px', textAlign: 'left', fontWeight: 'bold', fontSize: '14px' },
  inputLateral: { flex: 1, padding: '8px', borderRadius: '5px', border: '1px solid #ccc' },
  footerButtons: { display: 'flex', justifyContent: 'space-between', marginTop: '25px', alignItems: 'center' },
  btnRegistrarCenter: { padding: '12px 25px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  btnVolverSmall: { padding: '8px 15px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  btnAceptar: { padding: '10px 20px', background: 'green', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  btnEditar: { padding: '10px 20px', background: 'orange', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  btnCancelar: { padding: '10px 20px', background: 'red', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  // Estilos nuevos para la consulta
  searchContainer: { background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', marginBottom: '20px' },
  searchRow: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px', flexWrap: 'wrap' },
  inputSearch: { padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: 1, minWidth: '150px' },
  btnBuscar: { padding: '8px 25px', background: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  tableStyle: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  linkBlue: { color: 'blue', cursor: 'pointer', textDecoration: 'underline', margin: '0 5px' },

  // Añadir a tu archivo styles.js
  linkStyle: {
      color: '#3498db',
      cursor: 'pointer',
      textDecoration: 'underline',
      fontWeight: 'bold',
      margin: '0 5px'
  },
  disabledLink: {
      color: '#95a5a6',
      cursor: 'not-allowed',
      textDecoration: 'none',
      margin: '0 5px'
  }

};