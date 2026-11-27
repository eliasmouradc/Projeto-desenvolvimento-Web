
const db = require("../database");

// Listar os produtos
function listarProdutos() {
    return db.prepare("SELECT * FROM products").all();
}

// Buscar produto polo id
function buscarProdutoPorId(id) {
    return db.prepare(
        "SELECT * FROM products WHERE id = ?"
    ).get(id);
}

// Adicionar os produto
function adicionarProduto(dados) {
    const resultado = db.prepare(
        "INSERT INTO products (nome, preco) VALUES (?, ?)"
    ).run(dados.nome, dados.preco);

    return buscarProdutoPorId(resultado.lastInsertRowid);
}

// Atualizar os produto 
function atualizarProduto(id, dados) {
    const resultado = db.prepare(
        "UPDATE products SET nome = ?, preco = ? WHERE id = ?"
    ).run(dados.nome, dados.preco, id);

    if (resultado.changes === 0) {
        return null;
    }

    return buscarProdutoPorId(id);
}

// Remover os produto 
function removerProduto(id) {
    const resultado = db.prepare(
        "DELETE FROM products WHERE id = ?"
    ).run(id);

    return resultado.changes > 0;
}

module.exports = {
    listarProdutos,
    buscarProdutoPorId,
    adicionarProduto,
    atualizarProduto,
    removerProduto
};
