import axios from 'axios';

const API_KEY = '223ed53b4fe873478f9547253ac212ee';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'pt-BR'
  }
});

export const obterFilmesPopulares = async (pagina = 1) => {
  const resposta = await api.get('/movie/popular', {
    params: { page: pagina }
  });
  return resposta.data;
};

export const buscarFilmes = async (termo, pagina = 1) => {
  const resposta = await api.get('/search/movie', {
    params: { query: termo, page: pagina }
  });
  return resposta.data;
};

export const obterDetalhesFilme = async (id) => {
  const resposta = await api.get(`/movie/${id}`);
  return resposta.data;
};

export const obterGeneros = async () => {
  const resposta = await api.get('/genre/movie/list');
  return resposta.data.genres;
};

export const obterFilmesPorGenero = async (generoId, pagina = 1) => {
  const resposta = await api.get('/discover/movie', {
    params: { 
      with_genres: generoId,
      page: pagina,
      sort_by: 'popularity.desc'
    }
  });
  return resposta.data;
};

export const obterFilmesPorAno = async (ano, pagina = 1) => {
  const resposta = await api.get('/discover/movie', {
    params: { 
      year: ano,
      page: pagina,
      sort_by: 'popularity.desc'
    }
  });
  return resposta.data;
};

export const obterImagemURL = (caminho, tamanho = 'w500') => {
  return caminho ? `${IMAGE_BASE_URL}/${tamanho}${caminho}` : null;
};

export default api;

