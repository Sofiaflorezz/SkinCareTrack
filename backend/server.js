const express = require("express");
const cors = require("cors");
require("dotenv").config();
require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Importar rutas
app.use("/api/register", require("./routes/register"));
app.use("/api/login", require("./routes/login"));
app.use("/api/entries", require("./routes/getEntries"));
app.use("/api/entries", require("./routes/createEntry"));
app.use("/api/entries", require("./routes/updateEntry"));
app.use("/api/entries", require("./routes/deleteEntry"));

app.listen(PORT, () => {
  console.log(`Backend listening on ${PORT}`);
});
