import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { obterDetalhesFilme, obterImagemURL } from '../services/api';
import Carregando from '../components/Carregando';
import '../styles/DetalhesFilme.css';

function DetalhesFilme() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    carregarDetalhes();
  }, [id]);

  const carregarDetalhes = async () => {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await obterDetalhesFilme(id);
      setFilme(dados);
    } catch (error) {
      setErro('Erro ao carregar detalhes do filme.');
      console.error('Erro:', error);
    } finally {
      setCarregando(false);
    }
  };

  if (carregando) return <Carregando />;
  if (erro) return <div className="erro-mensagem">{erro}</div>;
  if (!filme) return null;

  const imagemURL = obterImagemURL(filme.backdrop_path, 'original') || obterImagemURL(filme.poster_path);
  const posterURL = obterImagemURL(filme.poster_path);
  const notaFormatada = filme.vote_average ? filme.vote_average.toFixed(1) : 'N/A';
  const dataLancamento = filme.release_date ? new Date(filme.release_date).toLocaleDateString('pt-BR') : 'Data desconhecida';
  const duracao = filme.runtime ? `${Math.floor(filme.runtime / 60)}h ${filme.runtime % 60}min` : 'N/A';
  const orcamento = filme.budget ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'USD' }).format(filme.budget) : 'N/A';
  const receita = filme.revenue ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'USD' }).format(filme.revenue) : 'N/A';

  return (
    <div className="detalhes-filme">
      {imagemURL && (
        <div className="detalhes-backdrop" style={{ backgroundImage: `url(${imagemURL})` }}>
          <div className="detalhes-backdrop-overlay"></div>
        </div>
      )}
      
      <div className="detalhes-container">
        <button onClick={() => navigate(-1)} className="detalhes-voltar">
          ← Voltar
        </button>
        
        <div className="detalhes-conteudo">
          {posterURL && (
            <div className="detalhes-poster">
              <img src={posterURL} alt={filme.title} />
            </div>
          )}
          
          <div className="detalhes-info">
            <h1 className="detalhes-titulo">{filme.title}</h1>
            {filme.tagline && <p className="detalhes-tagline">"{filme.tagline}"</p>}
            
            <div className="detalhes-meta">
              <div className="meta-item">
                <span className="meta-label">Nota</span>
                <span className="meta-valor">⭐ {notaFormatada}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Lançamento</span>
                <span className="meta-valor">{dataLancamento}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Duração</span>
                <span className="meta-valor">{duracao}</span>
              </div>
            </div>
            
            {filme.genres && filme.genres.length > 0 && (
              <div className="detalhes-generos">
                {filme.genres.map((genero) => (
                  <span key={genero.id} className="genero-tag">{genero.name}</span>
                ))}
              </div>
            )}
            
            <div className="detalhes-secao">
              <h2>Sinopse</h2>
              <p>{filme.overview || 'Sinopse não disponível.'}</p>
            </div>
            
            <div className="detalhes-financeiro">
              <div className="financeiro-item">
                <h3>Orçamento</h3>
                <p>{orcamento}</p>
              </div>
              <div className="financeiro-item">
                <h3>Receita</h3>
                <p>{receita}</p>
              </div>
            </div>
            
            {filme.production_companies && filme.production_companies.length > 0 && (
              <div className="detalhes-secao">
                <h2>Produção</h2>
                <p>{filme.production_companies.map(c => c.name).join(', ')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalhesFilme;

