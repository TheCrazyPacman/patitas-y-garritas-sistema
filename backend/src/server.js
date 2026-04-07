
const express = require('express');
const cors = require('cors');
// Si server.js está dentro de src, las rutas son relativas a su posición:
const usuarioRoutes = require('./routes/usuarios'); 
const usuariosController = require('./controllers/usuariosController');

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/usuarios', usuarioRoutes);
app.post('/login', usuariosController.login);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Servidor de Patitas y Gorritas corriendo en http://localhost:${PORT}`);
});


app.put('/usuarios/:id', usuariosController.actualizar);

// Endpoint para guardar cliente
app.post('/api/clientes', (req, res) => {
    const { nombres, apellido_paterno, apellido_materno, tipo_doc, num_doc, direccion, telefono, num_emergencia, nacionalidad, fecha_nac, registrado_por } = req.body;
    
    const sql = `INSERT INTO clientes (nombres, apellido_paterno, apellido_materno, tipo_doc, num_doc, direccion, telefono, num_emergencia, nacionalidad, fecha_nac, registrado_por) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    db.run(sql, [nombres, apellido_paterno, apellido_materno, tipo_doc, num_doc, direccion, telefono, num_emergencia, nacionalidad, fecha_nac, registrado_por], function(err) {
        if (err) return res.status(500).json({ message: "Error al guardar cliente" });
        res.json({ id: this.lastID });
    });
});