const express = require("express");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");
const authenticate = require("../middleware/auth");

const router = express.Router();

// Función para abrir la base de datos con la ruta correcta
const openDb = () => {
  const dbPath = path.join(__dirname, "../skincare.db"); // << ruta correcta
  return open({ filename: dbPath, driver: sqlite3.Database });
};

// POST /api/entries
router.post("/", authenticate, async (req, res) => {
  const { hydration, sun_exposure, sunscreen_use, notes, date } = req.body;

  if (
    hydration === undefined ||
    sun_exposure === undefined ||
    sunscreen_use === undefined ||
    !date
  ) {
    return res.status(400).json({ message: "Faltan datos obligatorios" });
  }

  try {
    const db = await openDb();

    await db.run(
      `INSERT INTO entries (user_id, hydration, sun_exposure, sunscreen_use, notes, date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, hydration, sun_exposure, sunscreen_use, notes || "", date]
    );

    res.status(201).json({ message: "Entrada creada" });
  } catch (err) {
    console.error("Error creando entrada:", err);
    res.status(500).json({ message: "Error creando entrada", error: err.message });
  }
});

module.exports = router;
