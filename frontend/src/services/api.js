import axios from 'axios';

const API_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
});

// Estas son las funciones que App.js usará para comunicarse con el servidor
export const login = (loginData) => api.post('/login', loginData);

export const registrarTrabajador = (formFinal) => api.post('/usuarios/registrar', formFinal);

export const updatePassword = (updData) => api.post('/usuarios/update-password', {
  usuario: updData.usuario,
  oldPassword: updData.oldPassword,
  newPassword: updData.newPassword
});
//Import Datos
export const obtenerTrabajadores = (filtros = {}) => 
    api.get('/usuarios/todos', { params: filtros });



export const actualizarTrabajador = (id, datos) => api.put(`/usuarios/${id}`, datos);
// En frontend/src/services/api.js
export const guardarCliente = (datos) => axios.post(`${API_URL}/clientes`, datos);
export const obtenerClientes = (filtros) => axios.get(`${API_URL}/clientes`, { params: filtros });

export default api;