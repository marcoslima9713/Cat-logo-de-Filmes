import { useState } from 'react';
import '../styles/BarraBusca.css';

function BarraBusca({ aoBuscar }) {
  const [termoBusca, setTermoBusca] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (termoBusca.trim()) {
      aoBuscar(termoBusca);
    }
  };

  const handleLimpar = () => {
    setTermoBusca('');
    aoBuscar('');
  };

  return (
    <div className="barra-busca">
      <form onSubmit={handleSubmit} className="barra-busca-form">
        <input
          type="text"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Buscar filmes..."
          className="barra-busca-input"
        />
        <button type="submit" className="barra-busca-botao">
          🔍 Buscar
        </button>
        {termoBusca && (
          <button type="button" onClick={handleLimpar} className="barra-busca-limpar">
            ✕ Limpar
          </button>
        )}
      </form>
    </div>
  );
}

export default BarraBusca;

