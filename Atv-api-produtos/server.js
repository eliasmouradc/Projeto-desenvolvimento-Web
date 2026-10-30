const express = require("express");
const app = express();
const PORTA = 3000;
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.listen(PORTA , () =>{
    console.log(`Servidor executando na porta ${PORTA}`);
})

const produtos =[
    {id: 1, nome: "Teclado", preco:120.00},
    {id: 2, nome: "Mouser",  preco:65.90},
    {id: 3, nome: "Monitor", preco:800.90},

];

app.get("/api/produtos", (req, res) => {
    res.status(200).json(produtos);
});

app.get("/api/produtos/:id", (req, res) =>{
    const id = Number(req.params.id);
    const produto = produtos.find((produto) => produto.id === id);

    if(!produto){
        return res.status(404).json({mensagem:"Produto nao localizado"});
    }
    res.status(200).json(produto);

});

app.post("/api/produtos", (req, res) =>{
    const novoProduto = {
        id: Math.max(...produtos.map((produto)=>produto.id),0)+1,
        nome:req.body.nome,
        preco:req.body.preco
    };
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});


app.put("/api/produtos/:id",(req, res) =>{
   // console.log("PUT FOI CHAMADO");
   // console.log(req.body);


    const id = Number(req.params.id);
    const produto = produtos.find((produto) => produto.id === id);

    if(!produto){
        return res.status(404).json({mensagem:"Produto nao localizado"});
    }
    produto.nome = req.body.nome;
    produto.preco = req.body.preco;

    res.status(200).json(produto);
});

app.delete("/api/produtos/:id", (req, res) =>{
    const id = Number(req.params.id);
    const indice = produtos.findIndex((produto) => produto.id === id);

    if(indice === -1){
        return res.status(404).json({mensagem:"Produto nao localizado"});
    }
    produtos.splice(indice, 1);
    res.status(200).json({mensagem:"Produto removido"});
});