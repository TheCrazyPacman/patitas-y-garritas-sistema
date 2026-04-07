const db = require('../config/db');

// Función de apoyo para formato de texto
const formatText = (text) => {
    if (!text) return "";
    return text.trim().toLowerCase().split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ').trim();
};

exports.registrar = (req, res) => {
    const { nombres, apellidoP, apellidoM, tipoDoc, numDoc, direccion, fechaNac, telefono, nacionalidad, rol } = req.body;

    const nombresClean = formatText(nombres);
    const apellidoPClean = formatText(apellidoP);
    const apellidoMClean = formatText(apellidoM);
    const direccionClean = formatText(direccion);
    
    let telefonoFinal = telefono;
    if (telefonoFinal && !telefonoFinal.startsWith('+')) {
        if (telefonoFinal.startsWith('9') && telefonoFinal.length === 9) {
            telefonoFinal = '+51' + telefonoFinal;
        }
    }

    // Generación de credenciales (Ejemplo: Luis Alberto Pepe Pepe -> LuisPP)
    const primerNombre = nombresClean.split(' ')[0];
    const credencialUsuario = `${primerNombre}${apellidoPClean.charAt(0).toUpperCase()}${apellidoMClean.charAt(0).toUpperCase()}`;
    const passwordInicial = numDoc; 

    // SQL actualizado con las 3 columnas de nombre por separado
    const sql = `INSERT INTO usuarios (
        nombres, 
        apellido_paterno, 
        apellido_materno, 
        usuario, 
        password, 
        rol, 
        tipo_doc, 
        num_doc, 
        direccion, 
        fecha_nac, 
        telefono, 
        nacionalidad
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
        nombresClean, 
        apellidoPClean, 
        apellidoMClean, 
        credencialUsuario, 
        passwordInicial, 
        rol, 
        tipoDoc, 
        numDoc, 
        direccionClean, 
        fechaNac, 
        telefonoFinal, 
        nacionalidad
    ];
    
    db.run(sql, params, function(err) {
        if (err) {
            console.error("Error en registro:", err.message);
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ message: "El documento o usuario ya existe." });
            }
            return res.status(500).json({ message: "Error de servidor interno" });
        }
        res.json({ success: true, usuario: credencialUsuario, password: passwordInicial });
    });
};

exports.login = (req, res) => {
    const { usuario, password } = req.body;
    db.get("SELECT * FROM usuarios WHERE usuario = ? AND password = ?", [usuario, password], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (row) {
            res.json({ success: true, user: row });
        } else {
            res.status(401).json({ success: false, message: "Usuario o contraseña incorrectos" });
        }
    });
};

exports.updatePassword = (req, res) => {
    const { usuario, oldPassword, newPassword } = req.body;
    db.run("UPDATE usuarios SET password = ? WHERE usuario = ? AND password = ?", 
        [newPassword, usuario, oldPassword], function(err) {
        if (err) return res.status(500).json({ message: "Error en el servidor" });
        if (this.changes === 0) return res.status(400).json({ message: "Credenciales antiguas incorrectas" });
        res.json({ success: true });
    });
};

exports.obtenerTodos = (req, res) => {
    const { nombre, apPaterno, apMaterno, tipoDoc, numDoc } = req.query;
    
    // Consulta optimizada filtrando por columnas específicas
    let query = "SELECT * FROM usuarios WHERE rol != 'admin_principal'";
    let params = [];

    if (nombre) { 
        query += " AND nombres LIKE ?"; 
        params.push(`${nombre}%`); // Busca que empiece con...
    }
    if (apPaterno) { 
        query += " AND apellido_paterno LIKE ?"; 
        params.push(`${apPaterno}%`); 
    }
    if (apMaterno) { 
        query += " AND apellido_materno LIKE ?"; 
        params.push(`${apMaterno}%`); 
    }
    
    if (tipoDoc && numDoc) { 
        query += " AND tipo_doc = ? AND num_doc LIKE ?"; 
        params.push(tipoDoc, `${numDoc}%`); 
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            console.error("Error en consulta:", err.message);
            return res.status(500).json({ message: "Error en la consulta" });
        }
        res.json(rows);
    });
};


// Añadir a usuariosController.js
exports.actualizar = (req, res) => {
    const { id } = req.params;
    const { nombres, apellido_paterno, apellido_materno, usuario, password, rol, tipo_doc, num_doc, direccion, fecha_nac, telefono, nacionalidad } = req.body;

    const sql = `UPDATE usuarios SET 
        nombres = ?, apellido_paterno = ?, apellido_materno = ?, 
        usuario = ?, password = ?, rol = ?, tipo_doc = ?, 
        num_doc = ?, direccion = ?, fecha_nac = ?, 
        telefono = ?, nacionalidad = ? 
        WHERE id = ?`;

    db.run(sql, [nombres, apellido_paterno, apellido_materno, usuario, password, rol, tipo_doc, num_doc, direccion, fecha_nac, telefono, nacionalidad, id], function(err) {
        if (err) return res.status(500).json({ message: "Error al actualizar" });
        res.json({ success: true });
    });
};

