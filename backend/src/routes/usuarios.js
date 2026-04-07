const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

// Definición de rutas
router.post('/registrar', usuariosController.registrar);
router.post('/login', usuariosController.login);
router.post('/update-password', usuariosController.updatePassword);
router.get('/todos', usuariosController.obtenerTodos);

module.exports = router;