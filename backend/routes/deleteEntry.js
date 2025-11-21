const express = require("express");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const authenticate = require("../middleware/auth");

const router = express.Router();

const openDb = () =>
  open({ filename: "./skincare.db", driver: sqlite3.Database });

// DELETE /api/entries/:id
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const db = await openDb();

    const result = await db.run(
      "DELETE FROM entries WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );

    if (result.changes === 0) {
      return res.status(404).json({
        message: "Entrada no encontrada o no pertenece al usuario",
      });
    }

    res.json({ message: "Entrada eliminada" });
  } catch (err) {
    console.error("Error eliminando entrada:", err);
    res.status(500).json({ message: "Error eliminando entrada" });
  }
});

module.exports = router;