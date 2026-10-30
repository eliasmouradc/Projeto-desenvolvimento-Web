import './App.css';
import { useState, useEffect } from 'react';
import{ listarProdutos, cadastroProduto,excluirProduto} from './servise';


function App(){
  
    const [produto,setProduto]= useState([]);
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [mensagem, setMensagem] = useState('');

    useEffect(() =>{
      carregarProdutos();
    },[]);

    async function carregarProdutos(){
      try{
        const dados = await listarProdutos();
        setProduto(dados);
      }catch(error){
        setMensagem('erro ao caregar o produtos')
      }
    }

    async function cadastrar(e){     
      e.preventDefault();

      if(nome === ''||preco ===''){
        setMensagem('Preencha todos os campos');
        return;
      }
      try{
        await cadastroProduto(nome, preco);
        setMensagem('Produto cadastrado com susesso');
        setNome('');
        setPreco('');
      
          await carregarProdutos();

      } catch(error){
        setMensagem('Erro ao criar cadastro');

      }
    }

    async function excluir(id){
      try{
        await excluirProduto(id);

        setMensagem('Produto removido com suseso');
        await carregarProdutos();

      }catch(erro){
        setMensagem('Erro ao excluir o produto');
      }
    }
  

  return (

    <div className='Conteiner'>
        <h1>Cadastrar Produtos</h1>


        <h2>Novos Produtos</h2>

      
<form onSubmit={cadastrar}>

    <label>Nome do Produto</label>

    <input
        type="text"
        placeholder="Digite o nome do Produto"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
    />

    <label>Preço</label>

    <input
        type="number"
        placeholder="Digite o preço"
        step="0.01"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
    />

    <button type="submit" className='btn-cadastrar'>
        Cadastrar Produto
    </button>

</form>

      <p>{mensagem}</p>

  
  
        <h2>Lista de Produtos</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Preco</th>
              <th>Acoes</th>
            </tr>
          </thead>

          <tbody>
            {produto.map((produto) =>(
              <tr key={produto.id}>

                <td>{produto.id}</td>
                <td>{produto.nome}</td>

                <td>
                  {produto.preco.toLocaleString('pt-BR', {
                    style:'currency',
                    currency:'BRL'
                  })}
                </td>

                  <td>

                    <button className='btn-excluir' onClick={()=> excluir(produto.id)}>
                      Excluir
                    </button>

                  </td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
  );

  
}

export default App;