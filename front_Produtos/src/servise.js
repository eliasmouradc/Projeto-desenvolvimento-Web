const API_URL ='http://localhost:3000/api/produtos';

async function listarProdutos(){
    const resposta = await fetch(API_URL);

    if(!resposta.ok){
        throw new Error("Erro ao buscar produtos");
        
    }
    return await resposta.json();

}

async function cadastroProduto(nome, preco){
    const resposta = await fetch(API_URL, {

        method:'POST', headers:{'Content-Type': 'application/json'},
        body:JSON.stringify({nome:nome,preco:Number(preco)})
    });

    if(!resposta.ok){
        throw new Error('erro ao cadastrar o produto');
    }
    return await resposta.json();

}

async function excluirProduto(id){
    const resposta = await fetch(`${API_URL}/${id}`,{
        method: 'DELETE'
    })

    if(!resposta.ok){
        throw new Error('erro ao delatar o produto');
    }

    return await resposta.json();
}

export{listarProdutos, cadastroProduto, excluirProduto };
    
