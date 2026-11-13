const produtoService = require("../services/produtoService");

//listas dos produtos 
function listarProdutos(req, res) {
    const produtos = produtoService.listarProdutos();

    res.status(200).json(produtos);
}

// buscador dos produtos

function buscarProdutoPorId(req, res){
    const id =Number(req.params.id);
    const produto = produtoService.buscarProdutoPorId(id);

    if(!produto){
        return res.status(404).json({mensagem:"Produto nao emcontrado"});
    }
    res.status(200).json(produto);
}

function adicionarProduto(req,res){
    const novoProduto = produtoService.adicionarProduto(req.body);
    res.status(201).json(novoProduto);
}

//atualizar produtos
function atualizarProduto(req, res) {
    const id = Number(req.params.id);
    const produto = produtoService.atualizarProduto(id, req.body);

    if(!produto){
        return res.status(404).json({mensagem:"Produto nao encontrado"});
    }

    res.status(200).json(produto);
}

// excluir produto
function removerProduto(req, res) {
    const id = Number(req.params.id);
        const removido = produtoService.removerProduto(id);

    if(!removido){
        return res.status(404).json({mensagem:"Produto nao localizado"});
    }

    res.status(200).json({mensagem:"Produto removido"});
}
module.exports ={listarProdutos, 
                    buscarProdutoPorId,
                    adicionarProduto,
                    atualizarProduto,
                    removerProduto}
