const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hola desde AWS EC2 con CI/CD para el Laboratorio. Soy Sergio De La Hoz :P");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
