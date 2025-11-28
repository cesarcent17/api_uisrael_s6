const express = require("express");
const db = require("../db");
const router = express.Router();

// GET — Listar todos los productos
router.get("/", (req, res) => {
  db.query(`
    SELECT p.*, c.nombre AS categoria 
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
  `, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// GET — Filtrar productos por categoría
router.get("/categoria/:id", (req, res) => {
  const { id } = req.params;
  db.query(`
    SELECT p.*, c.nombre AS categoria 
    FROM productos p 
    LEFT JOIN categorias c ON p.categoria_id = c.id
    WHERE p.categoria_id = ?
  `, [id], (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// POST — Crear producto
router.post("/", (req, res) => {
  const { nombre, marca, modelo, estado, serie, categoria_id } = req.body;

  db.query(`
    INSERT INTO productos 
    (nombre, marca, modelo, estado, serie, categoria_id) 
    VALUES (?, ?, ?, ?, ?, ?)
  `,
    [nombre, marca, modelo, estado, serie, categoria_id],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Producto creado", id: result.insertId });
    });
});

// PUT — Editar producto
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, marca, modelo, estado, serie, categoria_id } = req.body;

  db.query(`
    UPDATE productos SET
    nombre=?, marca=?, modelo=?, estado=?, serie=?, categoria_id=?
    WHERE id=?
  `,
    [nombre, marca, modelo, estado, serie, categoria_id, id],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Producto actualizado" });
    });
});

// DELETE — Eliminar producto
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM productos WHERE id=?", [id], (err) => {
    if (err) throw err;
    res.json({ message: "Producto eliminado" });
  });
});

// GET — Productos filtrados por categoría
router.get("/categoria/:id", (req, res) => {
  const categoriaId = req.params.id;

  const query = `
    SELECT p.*, c.nombre AS categoria
    FROM productos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    WHERE p.categoria_id = ?
  `;

  db.query(query, [categoriaId], (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});


module.exports = router;
