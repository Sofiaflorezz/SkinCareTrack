const express = require("express");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const authenticate = require("../middleware/auth");

const router = express.Router();

// Ruta correcta a la base de datos
const openDb = () =>
  open({ filename: "./skincare.db", driver: sqlite3.Database });

// PUT /api/entries/:id
router.put("/:id", authenticate, async (req, res) => {
  const { hydration, sun_exposure, sunscreen_use, notes, date } = req.body;

  try {
    const db = await openDb();

    const result = await db.run(
      `UPDATE entries 
       SET hydration=?, sun_exposure=?, sunscreen_use=?, notes=?, date=?
       WHERE id=? AND user_id=?`,
      [
        hydration,
        sun_exposure,
        sunscreen_use,
        notes,
        date,
        req.params.id,
        req.user.id,
      ]
    );

    // Si no editó nada, el ID no existe o no pertenece al user
    if (result.changes === 0) {
      return res
        .status(404)
        .json({ message: "Entrada no encontrada o no pertenece al usuario" });
    }

    res.json({ message: "Entrada actualizada" });
  } catch (err) {
    console.error("Error actualizando entrada:", err);
    res.status(500).json({ message: "Error actualizando entrada", error: err.message });
  }
});

module.exports = router;
