const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "GymTime API funcionando" });
});

app.listen(3001, () => {
  console.log("Servidor activo");
});
