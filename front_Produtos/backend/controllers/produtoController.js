const produtoService = require("../services/produtoService");

//listade produtos
function listarProdutos(req, res){
    const produtos = produtoService.listarProdutos();
    res.status(200).json(produtos);
}
// buscar por id
function buscarProdutoPorId(req, res) {
    const id = Number(req.params.id);
    const produto = produtoService.buscarProdutoPorId(id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não localizado"
        });
    }

    res.status(200).json(produto);
}

// adicionar o produto
function adicionarProduto(req, res){
    try{
        const novoProduto = produtoService.adicionarProduto(req.body);
        res.status(201).json(novoProduto);

    }catch(erro){
        res.status(400).json({
            mensagem: erro.message
        });
    }
}

//atualizar produto
function atualizarProduto(req, res){
    try{
        const id = Number(req.params.id);
        const produto = produtoService.atualizarProduto(id, req.body);
    
        if(!produto){
            return res.status(404).json({
                mensagem: "Produto nao emcontrado"
            });

        }
        res.status(200).json(produto)
    }catch(erro){
        res.status(400).json({
            mensagem:erro.message
        });
    }
}

//remover produto
function  removerProduto(req, res) {
    const id = Number(req.params.id);
    const removido = produtoService.removerProduto(id);

    if (!removido) {
        return res.status(404).json({
            mensagem: "Produto não localizado"
        });
    }
    res.status(200).json({
        mensagem: "Produto removido"
    });

}

module.exports = {
    listarProdutos,
    buscarProdutoPorId,
    adicionarProduto,
    atualizarProduto,
    removerProduto
};