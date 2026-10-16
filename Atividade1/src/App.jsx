import { useState } from "react";
import './App.css';


function App() {


const [produtos, setProdutos] = useState([]);
const [carregando, setCarregando] = useState(false);
const[ erro, setErro] = useState('');

  async function carregarProduto(){
    setCarregando(true);
    setErro('');
  
    try{
      const resposta = await fetch('https://dummyjson.com/products?limit=12');

      if(!resposta.ok){
        throw new Error('Produto nao emcontrado ao buscar');
      }

      const dados = await resposta.json();
      setProdutos(dados.products);


    }catch(error){
      setErro('Nao foi posivel caregar os produtos');
      console.error(error);
    }finally{
      setCarregando(false);
    }
  }

  return(

      <div className="pagina">
        <header>
          <h1>Vitrine de Produtos</h1>
          <p>Produtos caregados pela API</p>
        </header>

        <main>
          <button onClick={carregarProduto} disabled={carregando}>
            {carregando ? 'Carregando...' : 'Carregar produtos'}
          </button>

          {carregando && <p>Carregando Produto....</p>}

          {erro && <p className="erro">{erro}</p>}

          <section className="produtos">
          
            {produtos.map((produto) => (

              <div className="card" key={produto.id}>
                <img src={produto.thumbnail} alt={produto.title} />

                <h2>{produto.title}</h2>
                <p className="preco">Preço: ${produto.price.toFixed(2)}</p>
                <p>Categoria: {produto.category}</p>
              </div>
            ))}
          </section>

        </main>

      </div>
  );

}

export default App;