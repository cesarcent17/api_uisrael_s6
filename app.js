const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const categoriasRoutes = require("./routes/categorias");
const productosRoutes = require("./routes/productos");

const app = express();

app.use(cors());
app.use(bodyParser.json());


app.use("/categorias", categoriasRoutes);
app.use("/productos", productosRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API ejecutándose en http://localhost:${PORT}`);
});
