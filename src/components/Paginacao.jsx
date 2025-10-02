import '../styles/Paginacao.css';

function Paginacao({ paginaAtual, totalPaginas, aoMudarPagina }) {
  const paginasVisiveis = 5;
  const metade = Math.floor(paginasVisiveis / 2);
  
  let paginaInicial = Math.max(1, paginaAtual - metade);
  let paginaFinal = Math.min(totalPaginas, paginaInicial + paginasVisiveis - 1);
  
  if (paginaFinal - paginaInicial < paginasVisiveis - 1) {
    paginaInicial = Math.max(1, paginaFinal - paginasVisiveis + 1);
  }

  const paginas = [];
  for (let i = paginaInicial; i <= paginaFinal; i++) {
    paginas.push(i);
  }

  return (
    <div className="paginacao">
      <button
        onClick={() => aoMudarPagina(paginaAtual - 1)}
        disabled={paginaAtual === 1}
        className="paginacao-botao"
      >
        ← Anterior
      </button>
      
      {paginaInicial > 1 && (
        <>
          <button onClick={() => aoMudarPagina(1)} className="paginacao-numero">
            1
          </button>
          {paginaInicial > 2 && <span className="paginacao-reticencias">...</span>}
        </>
      )}
      
      {paginas.map((pagina) => (
        <button
          key={pagina}
          onClick={() => aoMudarPagina(pagina)}
          className={`paginacao-numero ${pagina === paginaAtual ? 'ativo' : ''}`}
        >
          {pagina}
        </button>
      ))}
      
      {paginaFinal < totalPaginas && (
        <>
          {paginaFinal < totalPaginas - 1 && <span className="paginacao-reticencias">...</span>}
          <button onClick={() => aoMudarPagina(totalPaginas)} className="paginacao-numero">
            {totalPaginas}
          </button>
        </>
      )}
      
      <button
        onClick={() => aoMudarPagina(paginaAtual + 1)}
        disabled={paginaAtual === totalPaginas}
        className="paginacao-botao"
      >
        Próximo →
      </button>
    </div>
  );
}

export default Paginacao;

