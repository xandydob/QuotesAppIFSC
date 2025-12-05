import React, { useState, useEffect } from 'react';

import './QuotesApp.css';

function QuotesApp() {
  const [quote, setQuote] = useState({}); /*vai receber a citação e ke vai ser atualizado e vazio pois vai ser preenchido posteriormente, entre chaves pois vai ser um objeto*/
  const [favorites, setFavorites] = useState([]); /*vai receber os favoritos e vai ser atualizado e vazio pois vai ser preenchido posteriormente, por ser uma lista vai ser colchetes*/
  const [showFavorites, setShowFavorites] = useState(false);/*controle para mostrar a tela para o usuário dos favoritos ou das citações*/

  /*funcao responsavel por buscar informações na API*/
  const fetchNewQuote = () => {
    fetch('http://localhost:3000/quote') /* o endereco da API para buscar a citação */
      .then(response => response.json()) /* pega so o corpo e converte para json*/
      .then(data => setQuote(data))/*atribui para o objeto chamado data e esse objeto vai ser instanciado alterado usando a função setQuote na StateQuote */
      .catch(error => console.error('Erro ao buscar citação', error))
  };

  useEffect(() => {/*vai ser executado quando o componente for montado carregar a primeira citação quando usuário abrir a aplicação */
    fetchNewQuote()
  }, []);

  const addtoFavorites = () => {
    const isAlreadInFavorites = favorites.some((fave) => fave.text === quote.text && fave.author === quote.author); //verifica se a citação ja foi favoritada

    if (!isAlreadInFavorites) {//verifica se a citação nao foi favoritada
      setFavorites([...favorites, quote]);//adiciona a citação aos favoritos
    }
    fetchNewQuote();//busca nova citação

  };

  const toggleFavorites = () => {//funcao para mostrar ou não mostrar os favoritos
    setShowFavorites(!showFavorites);//altera o estado para mostrar ou nao os favoritos
  };

  return (
    <div className="container">
      <div className="quotes-app">
        <h1 className="app-heading">
          Citações.
        </h1>
        <i className='bxr  bxs-heart fav-icon' onClick={toggleFavorites}></i>
        <div className="quote">
          <i className='bx  bxs-quote-left-alt'></i>
          <p className="quote-text">{quote.text}</p>
          <p className="quote-author">{quote.author}</p>
          <i className='bx  bxs-quote-right-alt'></i>

        </div>
        <div className="circles">
          <div className="circle1"></div>
          <div className="circle2"></div>
          <div className="circle3"></div>
          <div className="circle4"></div>
        </div>
        <div className="buttons">
          <button className='btn btn-new' onClick={fetchNewQuote} >
            Nova Citação
          </button>
          <button className='btn btn-fav' onClick={addtoFavorites}>
            Favoritar
          </button>
        </div>
        {showFavorites && (//verifica se os favoritos devem ser mostrados
          <div className="favorites">
            <button className='btn-close' onClick={toggleFavorites}>
              <i class='bxr  bxs-x'></i>
            </button>

            {favorites.map((favQuote,index)=>(
              <div className="fav-quote" key={index}>
                <div className="fav-quote-delete">
                  <i className='bx  bx-trash'
                  onClick={()=>{
                    const updateFavorites =
                    favorites.filter((item,i)=> i !==index);
                    setFavorites(updateFavorites)
                  }}
                  ></i> 
                </div>
                <div className="fav-quote-content">
                  <div className="fav-quote-text">
                    {favQuote.text}
                  </div>
                  <div className="fav-quote-author">
                    {favQuote.author}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default QuotesApp;
