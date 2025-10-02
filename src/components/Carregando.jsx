import '../styles/Carregando.css';

function Carregando({ mensagem = "Carregando..." }) {
  return (
    <div className="carregando">
      <div className="carregando-spinner">
        <div className="spinner-circle"></div>
        <div className="spinner-circle"></div>
        <div className="spinner-circle"></div>
      </div>
      <p className="carregando-texto">{mensagem}</p>
      <div className="carregando-barras">
        <div className="barra"></div>
        <div className="barra"></div>
        <div className="barra"></div>
        <div className="barra"></div>
        <div className="barra"></div>
      </div>
    </div>
  );
}

export default Carregando;

