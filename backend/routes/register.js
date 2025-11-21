const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db"); // la DB que crea tablas automáticamente

const router = express.Router();

// POST /api/register
router.post("/", async (req, res) => {
  const { email, name, age, skin_type, password } = req.body;

  // Validación de datos
  if (!email || !name || !age || !skin_type || !password) {
    return res.status(400).json({ message: "Todos los campos son obligatorios" });
  }

  try {
    // Revisar si el usuario ya existe por email
    db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Error en la base de datos" });
      }

      if (user) {
        return res.status(400).json({ message: "Usuario ya existe" });
      }

      // Encriptar contraseña
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insertar usuario con email
      db.run(
        "INSERT INTO users (email, name, age, skin_type, password) VALUES (?, ?, ?, ?, ?)",
        [email, name, age, skin_type, hashedPassword],
        function (err) {
          if (err) {
            console.log(err);
            return res.status(500).json({ message: "Error al registrar usuario" });
          }

          return res.status(201).json({
            message: "Usuario registrado correctamente",
            user_id: this.lastID,
          });
        }
      );
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
});

module.exports = router;