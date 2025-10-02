# 🎬 Catálogo de Filmes

![React](https://img.shields.io/badge/React-18.3.1-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF.svg)
![Supabase](https://img.shields.io/badge/Supabase-2.58.0-green.svg)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black.svg)

## 🌐 Demo Online

**🔗 [Acesse o projeto aqui](https://catalogo-filmes-o2nopw6ft-marcos-s-projects-aeab7d11.vercel.app)**

## 📋 Sobre o Projeto

Este é um **Catálogo de Filmes** desenvolvido em React que consome a API do TMDB (The Movie Database) para exibir filmes populares, permitir busca, filtros e visualização de detalhes. O projeto inclui **autenticação completa via Supabase** e atende a todos os requisitos técnicos solicitados.

## ✨ Funcionalidades

### 🎯 **Funcionalidades Principais**
- ✅ **Listagem com Paginação** - Filmes populares com navegação
- ✅ **Busca Dinâmica** - Pesquisa em tempo real por título
- ✅ **Filtros Avançados** - Por gênero e ano de lançamento
- ✅ **Página de Detalhes** - Informações completas dos filmes
- ✅ **Autenticação Completa** - Login/Registro via Supabase
- ✅ **Página de Perfil** - Edição de dados do usuário
- ✅ **Design Responsivo** - Funciona em desktop e mobile

### 🔐 **Sistema de Autenticação**
- Registro de usuários com email e senha
- Login seguro via Supabase
- Proteção de rotas (busca restrita a usuários logados)
- Página de perfil personalizada
- Logout com limpeza de sessão

### 🎨 **Interface e UX**
- Design moderno e limpo
- Feedback visual em todas as ações
- Indicadores de carregamento animados
- Tratamento de erros com mensagens amigáveis
- Navegação intuitiva

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework principal
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento
- **Supabase** - Autenticação e banco de dados
- **Axios** - Requisições HTTP
- **TMDB API** - Dados de filmes
- **CSS3** - Estilização modular

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Conta no Supabase
- Chave da API TMDB

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/marcoslima9713/Cat-logo-de-Filmes.git
cd Cat-logo-de-Filmes
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o Supabase**
   - Edite `src/lib/supabase.js`
   - Substitua pelas suas credenciais do Supabase

4. **Execute o projeto**
```bash
npm run dev
```

5. **Acesse no navegador**
```
http://localhost:5173
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── BarraBusca.jsx   # Busca de filmes
│   ├── Cabecalho.jsx    # Cabeçalho com navegação
│   ├── Carregando.jsx   # Indicador de carregamento
│   ├── CartaoFilme.jsx  # Card de filme
│   ├── ErroMensagem.jsx # Mensagens de erro
│   ├── Filtros.jsx      # Filtros dinâmicos
│   ├── Paginacao.jsx    # Sistema de paginação
│   └── ProtectedRoute.jsx # Proteção de rotas
├── contexts/            # Contextos React
│   └── AuthContext.jsx  # Contexto de autenticação
├── lib/                 # Bibliotecas externas
│   └── supabase.js      # Configuração Supabase
├── pages/               # Páginas da aplicação
│   ├── DetalhesFilme.jsx # Página de detalhes
│   ├── Inicio.jsx       # Página principal
│   ├── Login.jsx        # Página de login
│   ├── Perfil.jsx       # Página de perfil
│   └── Register.jsx     # Página de registro
├── services/            # Serviços de API
│   └── api.js           # Funções da API TMDB
└── styles/              # Estilos CSS
    ├── BarraBusca.css
    ├── Cabecalho.css
    ├── Carregando.css
    ├── CartaoFilme.css
    ├── DetalhesFilme.css
    ├── ErroMensagem.css
    ├── Filtros.css
    ├── Inicio.css
    └── Paginacao.css
```

## 🎯 Funcionalidades Detalhadas

### **Página Principal (/)**
- Lista de filmes populares
- Busca restrita a usuários logados
- Filtros por gênero e ano
- Paginação funcional
- Design responsivo

### **Página de Detalhes (/filme/:id)**
- Informações completas do filme
- Sinopse, elenco, avaliações
- Botão de voltar
- Layout otimizado

### **Sistema de Autenticação**
- **Registro**: `/register`
- **Login**: `/login`
- **Perfil**: `/perfil` (protegida)
- **Logout**: Disponível no cabeçalho

### **Busca e Filtros**
- Busca por título em tempo real
- Filtro por gênero (múltipla seleção)
- Filtro por ano de lançamento
- Combinação de filtros
- Limpeza de filtros

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📱 Responsividade

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🚀 Deploy

O projeto está deployado no **Vercel**:
- **URL**: https://catalogo-filmes-o2nopw6ft-marcos-s-projects-aeab7d11.vercel.app
- **Deploy automático** via Git
- **HTTPS** com certificado SSL
- **CDN global** para performance

## 🎨 Design

- Interface limpa e moderna
- Cores consistentes em toda aplicação
- Tipografia legível e hierárquica
- Espaçamentos harmoniosos
- Responsividade completa

## 🔒 Segurança

- Autenticação via Supabase Auth
- Rotas protegidas para usuários logados
- Sessões seguras com tokens JWT
- Validação de formulários no frontend
- Proteção contra XSS via React

## 📊 Performance

- Lazy loading de imagens
- Debounce na busca
- Cache de requisições
- Componentes otimizados
- CSS minificado

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Marcos Lima**
- GitHub: [@marcoslima9713](https://github.com/marcoslima9713)

## 🙏 Agradecimentos

- [TMDB API](https://www.themoviedb.org/documentation/api) - Dados dos filmes
- [Supabase](https://supabase.com/) - Autenticação e banco de dados
- [Vercel](https://vercel.com/) - Deploy e hospedagem

---

⭐ **Se este projeto foi útil para você, não esqueça de dar uma estrela!**
