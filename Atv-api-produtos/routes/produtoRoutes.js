const express = require("express");
const router = express.Router();

const produtoController = require("../controllers/produtoController");

//listas dos produtos com get

router.get("/produtos",produtoController.listarProdutos);

router.get("/produtos/:id",produtoController.buscarProdutoPorId);

router.post("/produtos", produtoController.adicionarProduto);


router.put("/produtos/:id", produtoController.atualizarProduto);

router.delete("/produtos/:id", produtoController.removerProduto);

module.exports = router;