const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Ruta correcta a la base de datos
const dbPath = path.join(__dirname, "skincare.db");

// Abrir la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error al abrir la base de datos:", err);
  } else {
    console.log("Base de datos conectada");

    // Crear tabla USERS si no existe
    db.run(
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        name TEXT,
        age INTEGER,
        skin_type TEXT,
        password TEXT
      )`,
      (err) => {
        if (err) console.log("Error creando tabla users:", err);
        else {
          console.log("Tabla users lista");
          // Agregar columna email si no existe (para bases de datos existentes)
          db.run(
            `ALTER TABLE users ADD COLUMN email TEXT`,
            (err) => {
              if (err && !err.message.includes('duplicate column name')) {
                console.log("Error agregando columna email:", err);
              }
            }
          );
        }
      }
    );

    // Crear tabla entries
    db.run(
      `CREATE TABLE IF NOT EXISTS entries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        hydration INTEGER,
        sun_exposure INTEGER,
        sunscreen_use INTEGER,
        notes TEXT,
        date TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id)
      )`,
      (err) => {
        if (err) console.log("Error creando tabla entries:", err);
        else console.log("Tabla entries lista");
      }
    );
  }
});

module.exports = db;