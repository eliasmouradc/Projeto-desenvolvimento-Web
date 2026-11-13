const express = require("express");
const app = express();
const PORTA = 3000;
const cors = require("cors");

const produtoRoutes = require("./routes/produtoRoutes");

app.use(express.json());
app.use(cors());

app.use("/api",produtoRoutes);

app.listen(PORTA , () =>{
    console.log(`Servidor executando na porta ${PORTA}`);
});



