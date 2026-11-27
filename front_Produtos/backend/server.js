
const express = require("express");
const cors = require("cors");

const app = express();
const PORTA = 3000;

const produtoRoutes = require("./routes/produtoRoutes");

app.use(cors());
app.use(express.json());

app.use("/api", produtoRoutes);

app.listen(PORTA, () => {
    console.log(`Servidor executando na porta ${PORTA}`);
});
