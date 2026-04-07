const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, '../../patitas.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error("Error al abrir DB", err);
    else console.log("Base de datos Patitas y Gorritas conectada.");
});

db.serialize(() => {
    // 1. Tabla de Usuarios (Trabajadores)
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombres TEXT,
        apellido_paterno TEXT,
        apellido_materno TEXT,
        usuario TEXT UNIQUE,
        password TEXT,
        rol TEXT, 
        tipo_doc TEXT,
        num_doc TEXT UNIQUE,
        direccion TEXT,
        fecha_nac TEXT,
        telefono TEXT,
        nacionalidad TEXT
    )`);

    // 2. NUEVA: Tabla de Clientes
    // Incluye num_emergencia, registrado_por y fecha_registro automática
    db.run(`CREATE TABLE IF NOT EXISTS clientes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombres TEXT NOT NULL,
        apellido_paterno TEXT NOT NULL,
        apellido_materno TEXT,
        tipo_doc TEXT,
        num_doc TEXT UNIQUE,
        direccion TEXT,
        telefono TEXT,
        num_emergencia TEXT, -- Campo opcional
        nacionalidad TEXT,
        fecha_nac TEXT,
        registrado_por TEXT, -- Almacena el 'usuario' del trabajador logueado
        fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP -- Fecha y hora automática
    )`, (err) => {
        if (err) console.error("Error al crear la tabla clientes:", err.message);
        else console.log("Estructura de Clientes lista.");
    });

    // 3. Insertar Admin (Tu lógica existente)
    db.get("SELECT count(*) as count FROM usuarios WHERE usuario = 'admin'", (err, row) => {
        if (row && row.count === 0) {
            const sqlAdmin = `INSERT INTO usuarios (
                nombres, apellido_paterno, apellido_materno, usuario, password, 
                rol, tipo_doc, num_doc, direccion, fecha_nac, telefono, nacionalidad
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

            db.run(sqlAdmin, [
                'Juan Juan', 'Juan', 'Juan', 
                'admin', 
                'admin1234', 
                'admin_principal',
                'DNI', 
                '99999999', 
                'Narnia', 
                '26/02/1999', 
                '999999999', 
                'Perú'
            ]);
            console.log("Usuario Admin Principal creado con éxito.");
        }
    });
});

module.exports = db;