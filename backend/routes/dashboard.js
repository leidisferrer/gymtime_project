const express = require("express");

const router = express.Router();

const db = require("../db");

router.get("/", async (req, res) => {

  try {

    const usuarios = await db.query(
      "SELECT COUNT(*) FROM usuarios"
    );

    const asistencias = await db.query(
      "SELECT COUNT(*) FROM asistencias"
    );

    res.json({
      usuarios: usuarios.rows[0].count,
      asistencias: asistencias.rows[0].count,
      ingresos: 8500,
    });

  } catch (error) {

    res.status(500).json(error);

  }

});

module.exports = router;