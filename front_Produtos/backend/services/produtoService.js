
const produtoRepository = require("../repositories/produtoRepository");

// Validar os dados do produto
function validarProduto(dados) {

    if (!dados.nome || dados.nome.trim() === "") {
        throw new Error("O nome do produto não pode ser vazio");
    }

    if (
        dados.preco === "" ||
        dados.preco === null ||
        dados.preco === undefined ||
        typeof dados.preco === "boolean"
    ) {
        throw new Error("O preço deve ser um valor numérico válido");
    }

    const preco = Number(dados.preco);

    if (!Number.isFinite(preco)) {
        throw new Error("O preço deve ser um valor numérico válido");
    }

    if (preco < 0) {
        throw new Error("O preço não pode ser negativo");
    }

    return {
        nome: dados.nome.trim(),
        preco: preco
    };
}

// Listar produtos
function listarProdutos() {
    return produtoRepository.listarProdutos();
}

// Buscar produto por ID
function buscarProdutoPorId(id) {
    return produtoRepository.buscarProdutoPorId(id);
}

// Adicionar produto
function adicionarProduto(dados) {
    const produtoValidado = validarProduto(dados);
    return produtoRepository.adicionarProduto(produtoValidado);
}

// Atualizar produto
function atualizarProduto(id, dados) {
    const produtoValidado = validarProduto(dados);
    return produtoRepository.atualizarProduto(id, produtoValidado);
}

// Remover produto
function removerProduto(id) {
    return produtoRepository.removerProduto(id);
}

module.exports = {
    listarProdutos,
    buscarProdutoPorId,
    adicionarProduto,
    atualizarProduto,
    removerProduto
};
