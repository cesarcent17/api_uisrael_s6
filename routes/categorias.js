const express = require("express");
const db = require("../db");
const router = express.Router();

/* ============================================================
   GET — Listar todas las categorías
   ============================================================ */
router.get("/", (req, res) => {
  db.query("SELECT * FROM categorias", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

/* ============================================================
   POST — Crear categoría
   Body JSON: { "nombre": "Ejemplo" }
   ============================================================ */
router.post("/", (req, res) => {
  const { nombre } = req.body;

  db.query("INSERT INTO categorias (nombre) VALUES (?)",
    [nombre],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Categoría creada", id: result.insertId });
    });
});

/* ============================================================
   PUT — Actualizar categoría por ID
   Body JSON: { "nombre": "Nuevo nombre" }
   ============================================================ */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;

  db.query(
    "UPDATE categorias SET nombre = ? WHERE id = ?",
    [nombre, id],
    (err, result) => {
      if (err) throw err;

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Categoría no encontrada" });
      }

      res.json({ message: "Categoría actualizada" });
    }
  );
});

/* ============================================================
   DELETE — Eliminar categoría por ID
   ============================================================ */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM categorias WHERE id = ?",
    [id],
    (err, result) => {
      if (err) throw err;

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Categoría no encontrada" });
      }

      res.json({ message: "Categoría eliminada" });
    }
  );
});

module.exports = router;
