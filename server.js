const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const pub = path.join(__dirname, "public");

app.disable("x-powered-by");
app.use(express.static(pub, { maxAge: "1h" }));
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use((_req, res) => res.status(404).sendFile(path.join(pub, "index.html")));

app.listen(PORT, "0.0.0.0", () => console.log("Servidor activo en el puerto " + PORT));
