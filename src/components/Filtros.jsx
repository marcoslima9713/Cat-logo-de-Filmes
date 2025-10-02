import { useState, useEffect } from 'react';
import { obterGeneros } from '../services/api';
import '../styles/Filtros.css';

function Filtros({ onFiltroChange, filtrosAtivos }) {
  const [generos, setGeneros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    carregarGeneros();
  }, []);

  const carregarGeneros = async () => {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await obterGeneros();
      setGeneros(dados);
    } catch (error) {
      setErro('Erro ao carregar gêneros');
      console.error('Erro:', error);
    } finally {
      setCarregando(false);
    }
  };

  const handleGeneroChange = (generoId) => {
    const novosFiltros = { ...filtrosAtivos };
    if (novosFiltros.generos.includes(generoId)) {
      novosFiltros.generos = novosFiltros.generos.filter(id => id !== generoId);
    } else {
      novosFiltros.generos.push(generoId);
    }
    onFiltroChange(novosFiltros);
  };

  const handleAnoChange = (ano) => {
    const novosFiltros = { ...filtrosAtivos, ano: ano || null };
    onFiltroChange(novosFiltros);
  };

  const limparFiltros = () => {
    onFiltroChange({ generos: [], ano: null });
  };

  const anos = [];
  for (let ano = new Date().getFullYear(); ano >= 1990; ano--) {
    anos.push(ano);
  }

  if (carregando) {
    return (
      <div className="filtros-container">
        <div className="filtros-carregando">Carregando filtros...</div>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="filtros-container">
        <div className="filtros-erro">{erro}</div>
      </div>
    );
  }

  return (
    <div className="filtros-container">
      <div className="filtros-header">
        <h3>Filtros</h3>
        <button onClick={limparFiltros} className="filtros-limpar">
          Limpar Filtros
        </button>
      </div>

      <div className="filtros-secao">
        <label className="filtros-label">Gêneros:</label>
        <div className="filtros-generos">
          {generos.map((genero) => (
            <label key={genero.id} className="filtro-genero">
              <input
                type="checkbox"
                checked={filtrosAtivos.generos.includes(genero.id)}
                onChange={() => handleGeneroChange(genero.id)}
              />
              <span className="filtro-genero-texto">{genero.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filtros-secao">
        <label className="filtros-label">Ano de Lançamento:</label>
        <select
          value={filtrosAtivos.ano || ''}
          onChange={(e) => handleAnoChange(e.target.value ? parseInt(e.target.value) : null)}
          className="filtros-select"
        >
          <option value="">Todos os anos</option>
          {anos.map((ano) => (
            <option key={ano} value={ano}>{ano}</option>
          ))}
        </select>
      </div>

      <div className="filtros-ativos">
        {filtrosAtivos.generos.length > 0 && (
          <div className="filtros-tags">
            <span>Gêneros: </span>
            {filtrosAtivos.generos.map((generoId) => {
              const genero = generos.find(g => g.id === generoId);
              return (
                <span key={generoId} className="filtro-tag">
                  {genero?.name}
                </span>
              );
            })}
          </div>
        )}
        {filtrosAtivos.ano && (
          <div className="filtros-tags">
            <span>Ano: </span>
            <span className="filtro-tag">{filtrosAtivos.ano}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Filtros;
