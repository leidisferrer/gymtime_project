const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "No autorizado",
    });
  }

  try {

    const verified = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = verified;

    next();

  } catch (error) {

    res.status(401).json({
      message: "Token inválido",
    });

  }

};

module.exports = auth;