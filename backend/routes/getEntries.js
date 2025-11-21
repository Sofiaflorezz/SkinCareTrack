const express = require("express");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const authenticate = require("../middleware/auth");

const router = express.Router();

const openDb = () =>
  open({ filename: "./skincare.db", driver: sqlite3.Database });

// GET /api/entries
router.get("/", authenticate, async (req, res) => {
  try {
    const db = await openDb();

    console.log("Usuario autenticado:", req.user); // 🔥 ver ID del usuario

    const entries = await db.all(
      "SELECT * FROM entries WHERE user_id = ? ORDER BY date DESC",
      [req.user.id]
    );

    console.log("Entries encontradas:", entries); // 🔥 depuración

    res.json(entries);
  } catch (err) {
    console.error("🔥 ERROR COMPLETO GET ENTRIES:", err);
    res.status(500).json({ message: "Error obteniendo entradas", error: err.message });
  }
});

module.exports = router;