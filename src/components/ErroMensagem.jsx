import { useState } from 'react';
import '../styles/ErroMensagem.css';

function ErroMensagem({ 
  mensagem = "Ocorreu um erro inesperado.", 
  onTentarNovamente = null,
  tipo = "erro" 
}) {
  const [expandido, setExpandido] = useState(false);

  const getIcone = () => {
    switch (tipo) {
      case 'aviso':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      default:
        return '❌';
    }
  };

  const getClasse = () => {
    switch (tipo) {
      case 'aviso':
        return 'erro-mensagem aviso';
      case 'info':
        return 'erro-mensagem info';
      default:
        return 'erro-mensagem';
    }
  };

  return (
    <div className={getClasse()}>
      <div className="erro-header">
        <div className="erro-icone-texto">
          <span className="erro-icone">{getIcone()}</span>
          <div className="erro-conteudo">
            <h3 className="erro-titulo">
              {tipo === 'aviso' ? 'Atenção' : 
               tipo === 'info' ? 'Informação' : 
               'Erro'}
            </h3>
            <p className="erro-descricao">{mensagem}</p>
          </div>
        </div>
        <button 
          onClick={() => setExpandido(!expandido)}
          className="erro-expandir"
        >
          {expandido ? '−' : '+'}
        </button>
      </div>

      {expandido && (
        <div className="erro-detalhes">
          <div className="erro-sugestoes">
            <h4>Sugestões:</h4>
            <ul>
              <li>Verifique sua conexão com a internet</li>
              <li>Recarregue a página</li>
              <li>Tente novamente em alguns minutos</li>
              <li>Se o problema persistir, entre em contato com o suporte</li>
            </ul>
          </div>
          
          {onTentarNovamente && (
            <div className="erro-acoes">
              <button onClick={onTentarNovamente} className="erro-botao-tentar">
                🔄 Tentar Novamente
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ErroMensagem;
