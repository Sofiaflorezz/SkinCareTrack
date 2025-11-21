const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

const SECRET = process.env.JWT_SECRET || "secret123";
const router = express.Router();

const openDb = async () => {
  return open({
    filename: "./skincare.db",
    driver: sqlite3.Database,
  });
};

// POST /api/login
router.post("/", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Datos incompletos" });

  try {
    const db = await openDb();
    const user = await db.get("SELECT * FROM users WHERE email = ?", [email]);

    console.log("Usuario encontrado:", user);
    console.log("Password recibida:", password);

    if (!user) return res.status(400).json({ message: "Usuario no encontrado" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET,
      { expiresIn: "2h" }
    );

    res.json({ message: "Login exitoso", token });
  } catch (err) {
    console.error("Error completo:", err);
    res.status(500).json({ message: "Error en login" });
  }
});

// ¡No olvides exportar el router!
module.exports = router;