const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const db = require("../db");

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  try {

    const user = await db.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }

    const valid = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!valid) {
      return res.status(401).json({
        message: "Contraseña incorrecta",
      });
    }

    const token = jwt.sign(
      {
        id: user.rows[0].id,
        rol: user.rows[0].rol,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      token,
      user: user.rows[0],
    });

  } catch (error) {

    res.status(500).json(error);

  }

});
// REGISTER
router.post("/register", async (req, res) => {

  try {

    const {
      nombre,
      email,
      telefono,
      password,
    } = req.body;

    // VALIDAR SI EXISTE
    const existingUser = await db.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {

      return res.status(400).json({
        message: "El usuario ya existe",
      });

    }

    // ENCRIPTAR PASSWORD
    const hashedPassword =
      await bcrypt.hash(password, 10);

    // INSERTAR
    const user = await db.query(

      `
      INSERT INTO usuarios
      (
        nombre,
        email,
        telefono,
        password,
        rol
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,

      [
        nombre,
        email,
        telefono,
        hashedPassword,
        "admin"
      ]

    );

    res.json({
      message: "Usuario registrado",
      user: user.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

});

module.exports = router;