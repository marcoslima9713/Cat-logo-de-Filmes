import { Link } from 'react-router-dom';
import { obterImagemURL } from '../services/api';
import '../styles/CartaoFilme.css';

function CartaoFilme({ 
  filme, 
  tamanho = 'padrao',
  mostrarGeneros = false,
  mostrarSinopse = false,
  className = '',
  onClick = null
}) {
  const imagemURL = obterImagemURL(filme.poster_path);
  const notaFormatada = filme.vote_average ? filme.vote_average.toFixed(1) : 'N/A';
  const ano = filme.release_date ? new Date(filme.release_date).getFullYear() : null;
  const sinopseResumida = filme.overview ? 
    filme.overview.length > 100 ? 
      filme.overview.substring(0, 100) + '...' : 
      filme.overview : 
    'Sinopse não disponível';

  const getClasseCartao = () => {
    let classes = ['cartao-filme'];
    
    if (tamanho) classes.push(`cartao-${tamanho}`);
    if (className) classes.push(className);
    
    return classes.join(' ');
  };

  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault();
      onClick(filme);
    }
  };

  const conteudoCartao = (
    <>
      <div className="cartao-imagem-container">
        {imagemURL ? (
          <img src={imagemURL} alt={filme.title} className="cartao-imagem" />
        ) : (
          <div className="cartao-sem-imagem">
            <span>🎬</span>
            <span>Sem imagem</span>
          </div>
        )}
        <div className="cartao-nota">
          <span className="estrela">⭐</span>
          <span>{notaFormatada}</span>
        </div>
        {filme.adult && (
          <div className="cartao-adulto">+18</div>
        )}
      </div>
      <div className="cartao-conteudo">
        <h3 className="cartao-titulo">{filme.title}</h3>
        {ano && <p className="cartao-ano">{ano}</p>}
        
        {mostrarGeneros && filme.genre_ids && filme.genre_ids.length > 0 && (
          <div className="cartao-generos">
            {filme.genre_ids.slice(0, 2).map((generoId) => (
              <span key={generoId} className="cartao-genero">
                {getGeneroName(generoId)}
              </span>
            ))}
          </div>
        )}
        
        {mostrarSinopse && (
          <p className="cartao-sinopse">{sinopseResumida}</p>
        )}
        
        <div className="cartao-popularidade">
          <span className="cartao-votos">
            {filme.vote_count ? `${filme.vote_count} votos` : 'Sem votos'}
          </span>
        </div>
      </div>
    </>
  );

  if (onClick) {
    return (
      <div className={getClasseCartao()} onClick={handleClick}>
        {conteudoCartao}
      </div>
    );
  }

  return (
    <Link to={`/filme/${filme.id}`} className={getClasseCartao()}>
      {conteudoCartao}
    </Link>
  );
}

// Mapeamento básico de gêneros (em um projeto real, isso viria da API)
const generos = {
  28: 'Ação',
  12: 'Aventura',
  16: 'Animação',
  35: 'Comédia',
  80: 'Crime',
  99: 'Documentário',
  18: 'Drama',
  10751: 'Família',
  14: 'Fantasia',
  36: 'História',
  27: 'Terror',
  10402: 'Música',
  9648: 'Mistério',
  10749: 'Romance',
  878: 'Ficção Científica',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'Guerra',
  37: 'Faroeste'
};

const getGeneroName = (generoId) => {
  return generos[generoId] || 'Desconhecido';
};

export default CartaoFilme;

