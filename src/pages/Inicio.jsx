import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { obterFilmesPopulares, buscarFilmes, obterFilmesPorGenero, obterFilmesPorAno } from '../services/api';
import CartaoFilme from '../components/CartaoFilme';
import BarraBusca from '../components/BarraBusca';
import Filtros from '../components/Filtros';
import Paginacao from '../components/Paginacao';
import Carregando from '../components/Carregando';
import ErroMensagem from '../components/ErroMensagem';
import '../styles/Inicio.css';

function Inicio() {
  const { user } = useAuth();
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [termoBusca, setTermoBusca] = useState('');
  const [filtros, setFiltros] = useState({ generos: [], ano: null });

  useEffect(() => {
    carregarFilmes();
  }, [paginaAtual, termoBusca, filtros]);

  const carregarFilmes = async () => {
    try {
      setCarregando(true);
      setErro(null);
      
      let dados;
      
      if (termoBusca) {
        // Busca por texto
        dados = await buscarFilmes(termoBusca, paginaAtual);
      } else if (filtros.generos.length > 0 || filtros.ano) {
        // Aplicar filtros
        if (filtros.generos.length > 0 && filtros.ano) {
          // Filtro combinado (gênero + ano)
          dados = await obterFilmesPorGenero(filtros.generos.join(','), paginaAtual);
          // Filtrar por ano localmente (API não suporta ambos)
          dados.results = dados.results.filter(filme => 
            filme.release_date && filme.release_date.startsWith(filtros.ano.toString())
          );
        } else if (filtros.generos.length > 0) {
          dados = await obterFilmesPorGenero(filtros.generos.join(','), paginaAtual);
        } else if (filtros.ano) {
          dados = await obterFilmesPorAno(filtros.ano, paginaAtual);
        }
      } else {
        // Filmes populares
        dados = await obterFilmesPopulares(paginaAtual);
      }
      
      setFilmes(dados.results || []);
      setTotalPaginas(Math.min(dados.total_pages || 0, 500));
    } catch (error) {
      setErro('Erro ao carregar filmes. Tente novamente.');
      console.error('Erro:', error);
    } finally {
      setCarregando(false);
    }
  };

  const handleBuscar = (termo) => {
    setTermoBusca(termo);
    setPaginaAtual(1);
  };

  const handleMudarPagina = (novaPagina) => {
    setPaginaAtual(novaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFiltroChange = (novosFiltros) => {
    setFiltros(novosFiltros);
    setPaginaAtual(1);
    setTermoBusca(''); // Limpar busca quando aplicar filtros
  };

  return (
    <div className="inicio">
      <div className="inicio-hero">
        <h2 className="inicio-titulo">
          {termoBusca ? `Resultados para "${termoBusca}"` : 
           filtros.generos.length > 0 || filtros.ano ? 'Filmes Filtrados' : 
           'Filmes Populares'}
        </h2>
        {user ? (
          <>
            <BarraBusca aoBuscar={handleBuscar} />
            <Filtros onFiltroChange={handleFiltroChange} filtrosAtivos={filtros} />
          </>
        ) : (
          <div className="busca-restrita">
            <p>🔒 Faça login para pesquisar e filtrar filmes</p>
            <p className="busca-restrita-subtitulo">Crie uma conta ou entre para ter acesso à busca avançada e filtros</p>
          </div>
        )}
      </div>

      {carregando ? (
        <Carregando mensagem="Carregando filmes..." />
      ) : erro ? (
        <ErroMensagem 
          mensagem={erro} 
          onTentarNovamente={carregarFilmes}
          tipo="erro"
        />
      ) : filmes.length === 0 ? (
        <div className="sem-resultados">
          <h3>Nenhum filme encontrado</h3>
          <p>Tente ajustar seus filtros ou termo de busca.</p>
        </div>
      ) : (
        <>
          <div className="filmes-grid">
            {filmes.map((filme) => (
              <CartaoFilme key={filme.id} filme={filme} />
            ))}
          </div>
          
          {totalPaginas > 1 && (
            <Paginacao
              paginaAtual={paginaAtual}
              totalPaginas={totalPaginas}
              aoMudarPagina={handleMudarPagina}
            />
          )}
        </>
      )}
    </div>
  );
}

export default Inicio;

