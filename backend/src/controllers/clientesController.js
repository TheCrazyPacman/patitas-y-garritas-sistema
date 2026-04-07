const db = require('../config/db');

const clientesController = {
    registrar: (req, res) => {
        const { nombres, apellido_paterno, apellido_materno, tipo_doc, num_doc, direccion, telefono, num_emergencia, nacionalidad, fecha_nac, registrado_por } = req.body;
        const sql = `INSERT INTO clientes (nombres, apellido_paterno, apellido_materno, tipo_doc, num_doc, direccion, telefono, num_emergencia, nacionalidad, fecha_nac, registrado_por) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        
        db.run(sql, [nombres, apellido_paterno, apellido_materno, tipo_doc, num_doc, direccion, telefono, num_emergencia, nacionalidad, fecha_nac, registrado_por], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, message: "Cliente registrado" });
        });
    },

    listar: (req, res) => {
        const { nombre, numDoc } = req.query;
        let sql = `SELECT * FROM clientes WHERE 1=1`;
        const params = [];

        if (nombre) { sql += ` AND nombres LIKE ?`; params.push(`%${nombre}%`); }
        if (numDoc) { sql += ` AND num_doc = ?`; params.push(numDoc); }

        db.all(sql, params, (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        });
    }
};

module.exports = clientesController;