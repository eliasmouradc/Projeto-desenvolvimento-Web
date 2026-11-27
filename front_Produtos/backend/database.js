const Database = require("better-sqlite3");

const db = new Database("produtos.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        preco REAL NOT NULL
    )
`);

const quantidade = db.prepare(
    "SELECT COUNT(*) AS total FROM products"
).get();

if(quantidade.total === 0){
    const inserir = db.prepare(
        "INSERT INTO products (nome, preco) VALUES (?, ?)"
    );
    inserir.run("Teclado", 120.00);
    inserir.run("Mouser", 65.90);
    inserir.run("Monitor", 800.90);

}

module.exports = db;