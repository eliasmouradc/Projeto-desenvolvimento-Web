const produtos = require("../data/produtos");

// Lista de produtos 
function listarProdutos() {
    return produtos;
}
//buscar o produto
function buscarProdutoPorId(id) {
    return produtos.find((produto) => produto.id === id);
}

// adicionar o produto novo
function adicionarProduto(dados) {
    const novoProduto = {
        id: Math.max(...produtos.map((produto)=>produto.id),0)+1,
        nome: dados.nome,
        preco: dados.preco
    };

        produtos.push(novoProduto);

    return novoProduto;
}

//atualizar o produto
function atualizarProduto(id, dados) {
    const produto = produtos.find((produto) => produto.id === id);

    if(!produto){
        return null;
    }

    produto.nome = dados.nome;
    produto.preco = dados.preco;
    return produto;
}

// excluir produtos
function removerProduto(id) {
    
    const indice = produtos.findIndex((produto) => produto.id === id);

    if(indice === -1){
    
    return false;
    }

    produtos.splice(indice, 1);

    return true;
}

module.exports = {
    listarProdutos,
    buscarProdutoPorId,
    adicionarProduto,
    atualizarProduto,
    removerProduto


};
